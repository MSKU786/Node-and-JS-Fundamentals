/**
 * Event Loop — microtasks fire right after an I/O callback
 * -------------------------------------------------------------
 * Inside the fs.readFile (Poll phase) callback we schedule a setImmediate,
 * a process.nextTick, and a Promise.
 *
 * When the readFile callback finishes, the microtask queues drain
 * immediately (nextTick then Promise) — BEFORE the loop advances to the
 * Check phase where the inner setImmediate runs.
 *
 * Run: node Node.js/Concepts/Event-Loop/check_queue/experiment2.js
 */

const fs = require('fs');

fs.readFile(__filename, () => {
  console.log('this is read file 1');
  setImmediate(() => console.log('inner setImmediate inside readFile'));
  process.nextTick(() => console.log('readFile nextTick'));
  Promise.resolve().then(() => console.log('readFile promise'));
});

process.nextTick(() => console.log('process.nextTick 1'));
Promise.resolve().then(() => console.log('Promise 1'));
setTimeout(() => console.log('setTimeout 1'), 0);

/*
---- Output ----
process.nextTick 1
Promise 1
setTimeout 1
this is read file 1
readFile nextTick                    <- microtasks drain after the I/O callback
readFile promise
inner setImmediate inside readFile   <- Check phase, after the microtasks
----------------
Takeaway: after an I/O callback, both microtask queues are emptied before the
event loop moves on to the Check (setImmediate) phase.
*/
