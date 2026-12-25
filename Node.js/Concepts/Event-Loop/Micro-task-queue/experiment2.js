/**
 * Microtask Queue — nextTick vs. Promise vs. synchronous code
 * -------------------------------------------------------------
 * Synchronous (top-level) code runs to completion first. Only then are the
 * microtasks processed, and the process.nextTick queue is drained entirely
 * before the Promise queue.
 *
 * Run: node Node.js/Concepts/Event-Loop/Micro-task-queue/experiment2.js
 */

console.log('console log 1');

process.nextTick(() => console.log('process.nextTick 1'));
Promise.resolve().then(() => console.log('Promise 1'));
process.nextTick(() => console.log('process.nextTick 2'));

console.log('console log 2');

/*
---- Output ----
console log 1          <- synchronous code runs first...
console log 2
process.nextTick 1     <- ...then the whole nextTick queue...
process.nextTick 2
Promise 1              <- ...then the Promise queue
----------------
Takeaway: all nextTick callbacks run before any Promise callback, and both
run only after the current synchronous code finishes.
*/
