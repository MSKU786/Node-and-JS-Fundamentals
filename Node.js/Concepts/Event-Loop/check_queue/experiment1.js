/**
 * Event Loop — the Check queue (setImmediate)
 * -------------------------------------------------------------
 * setImmediate callbacks run in the Check phase, which comes right after
 * the Poll phase (where I/O callbacks run).
 *
 * The outer setImmediate is queued from the main script, so it runs on an
 * early loop iteration — before the fs.readFile callback, whose read has
 * not completed yet. The inner setImmediate (scheduled from inside the
 * readFile callback) runs on the Check phase that follows.
 *
 * Run: node Node.js/Concepts/Event-Loop/check_queue/experiment1.js
 */

const fs = require('fs');

fs.readFile(__filename, () => {
  console.log('this is read file 1');
  setImmediate(() => console.log('inner setImmediate inside readFile'));
});

setImmediate(() => console.log('outer setImmediate'));

process.nextTick(() => console.log('process.nextTick 1'));
Promise.resolve().then(() => console.log('Promise 1'));
setTimeout(() => console.log('setTimeout 1'), 0);

/*
---- Output ----
process.nextTick 1                   <- microtasks first
Promise 1
setTimeout 1                         <- Timers phase
outer setImmediate                   <- Check phase (readFile not ready yet)
this is read file 1                  <- Poll phase, once the read completes
inner setImmediate inside readFile   <- next Check phase
----------------
Takeaway: microtasks run first; then the loop walks Timers -> Check -> Poll,
so a setImmediate queued up front can fire before a pending I/O callback.
*/
