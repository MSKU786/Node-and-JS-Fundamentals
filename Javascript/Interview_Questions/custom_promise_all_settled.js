/**
 * Implement Promise.allSettled from scratch
 * -------------------------------------------------------------
 * Unlike Promise.all, this NEVER rejects. It waits for every promise to
 * settle and reports each outcome, in input order, using the same shape
 * the native method produces:
 *
 *   fulfilled -> { status: 'fulfilled', value: <resolved value> }
 *   rejected  -> { status: 'rejected',  reason: <rejection reason> }
 *
 * (The earlier version used non-standard keys like `status: 'reject'` and
 *  `res`/`err`; fixed here to match the real API.)
 *
 * Run: node Javascript/Interview_Questions/custom_promise_all_settled.js
 */

function promiseAllSettled(tasks) {
  if (!Array.isArray(tasks)) {
    throw new TypeError('tasks should be an array');
  }

  return new Promise((resolve) => {
    const results = new Array(tasks.length);
    let completed = 0;

    if (tasks.length === 0) return resolve(results);

    tasks.forEach((task, index) => {
      Promise.resolve(task)
        .then((value) => {
          results[index] = { status: 'fulfilled', value };
        })
        .catch((reason) => {
          results[index] = { status: 'rejected', reason };
        })
        .finally(() => {
          completed++;
          if (completed === tasks.length) resolve(results);
        });
    });
  });
}

// ---- Demo ----------------------------------------------------
const delayed = (value, ms) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
const failAfter = (reason, ms) =>
  new Promise((_, reject) => setTimeout(() => reject(reason), ms));

const tasks = [
  delayed('A', 200),
  failAfter('B failed', 100),
  delayed('C', 300),
];

promiseAllSettled(tasks).then((results) => console.log(results));
// [
//   { status: 'fulfilled', value: 'A' },
//   { status: 'rejected',  reason: 'B failed' },
//   { status: 'fulfilled', value: 'C' }
// ]
