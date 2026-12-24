/**
 * Event Loop — the big picture
 * -------------------------------------------------------------
 * The libuv event loop runs in phases, in this order, on every tick:
 *
 *   1. Timers          -> setTimeout / setInterval callbacks
 *   2. Pending         -> some I/O callbacks deferred from the last loop
 *   3. Idle, Prepare   -> internal use only
 *   4. Poll            -> retrieve new I/O events; run I/O callbacks
 *   5. Check           -> setImmediate callbacks
 *   6. Close           -> 'close' event callbacks (e.g. socket.on('close'))
 *
 * The TWO microtask queues are drained after the current operation and
 * between every phase, with nextTick having priority over Promises:
 *   process.nextTick queue   (highest priority)
 *   Promise then/catch queue
 *
 * The run below exercises all of this at once.
 *
 * Run: node Node.js/Concepts/Event-Loop/index.js
 */

const fs = require('fs');

setTimeout(() => console.log('1. setTimeout'), 0);
setImmediate(() => console.log('2. setImmediate'));

fs.readFile(__filename, () => {
  console.log('3. fs.readFile');
  setImmediate(() => console.log('4. inner setImmediate'));
  process.nextTick(() => console.log('5. inner nextTick'));
  Promise.resolve().then(() => console.log('6. inner Promise.then'));
});

process.nextTick(() => console.log('7. outer nextTick'));
Promise.resolve().then(() => console.log('8. outer Promise.then'));

/*
---------------------------------- Output -------------------------------------
7. outer nextTick          <- microtasks drain first, nextTick before Promise
8. outer Promise.then
1. setTimeout              <- Timers phase
2. setImmediate            <- Check phase (readFile not ready yet)
3. fs.readFile             <- Poll phase, once the file read completes
5. inner nextTick          <- microtasks after the readFile callback
6. inner Promise.then
4. inner setImmediate      <- next Check phase
-------------------------------------------------------------------------------
Takeaway: microtasks (nextTick, then Promises) run after the current callback
and between phases; setImmediate (Check) fires after the Poll phase.
*/
