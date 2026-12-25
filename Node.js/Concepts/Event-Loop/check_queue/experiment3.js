/**
 * Event Loop — microtasks between Check-queue callbacks
 * -------------------------------------------------------------
 * Three setImmediate callbacks are queued. The middle one schedules a
 * nextTick and a Promise.
 *
 * Those microtasks run as soon as "set immediate 2" finishes — before
 * "set immediate 3" — showing the microtask queue is checked between
 * individual Check-phase callbacks too.
 *
 * Run: node Node.js/Concepts/Event-Loop/check_queue/experiment3.js
 */

setImmediate(() => console.log('setImmediate 1'));
setImmediate(() => {
  console.log('setImmediate 2');
  process.nextTick(() => console.log('nextTick from setImmediate 2'));
  Promise.resolve().then(() => console.log('Promise from setImmediate 2'));
});
setImmediate(() => console.log('setImmediate 3'));

/*
---- Output ----
setImmediate 1
setImmediate 2
nextTick from setImmediate 2     <- microtasks drain before setImmediate 3
Promise from setImmediate 2
setImmediate 3
----------------
Takeaway: microtasks are processed between Check-queue callbacks, just like
they are between timer callbacks.
*/
