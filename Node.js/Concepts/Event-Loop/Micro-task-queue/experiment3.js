/**
 * Microtask Queue — nested microtasks and drain order
 * -------------------------------------------------------------
 * nextTick callbacks all run before Promise callbacks. Microtasks added
 * WHILE the queues are draining are appended and still run in this same
 * pass — a nested nextTick scheduled inside tick 2 runs after tick 3, and
 * a nextTick scheduled inside a Promise runs after all three Promises.
 *
 * Run: node Node.js/Concepts/Event-Loop/Micro-task-queue/experiment3.js
 */

Promise.resolve().then(() => console.log('Promise 1'));
Promise.resolve().then(() => {
  console.log('Promise 2');
  process.nextTick(() => console.log('inner nextTick inside Promise'));
});
Promise.resolve().then(() => console.log('Promise 3'));

process.nextTick(() => console.log('Process tick 1'));
process.nextTick(() => {
  console.log('Process tick 2');
  process.nextTick(() => console.log('inner nextTick inside tick 2'));
});
process.nextTick(() => console.log('Process tick 3'));

/*
---- Output ----
Process tick 1
Process tick 2
Process tick 3
inner nextTick inside tick 2     <- nested nextTick, still this pass
Promise 1
Promise 2
Promise 3
inner nextTick inside Promise    <- nextTick queued from a Promise runs next
----------------
Takeaway: the nextTick queue (including nested ones) is fully drained before
the Promise queue; microtasks queued during draining still run promptly.
*/
