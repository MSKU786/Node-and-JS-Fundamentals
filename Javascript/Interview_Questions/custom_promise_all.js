/**
 * Implement Promise.all from scratch
 * -------------------------------------------------------------
 * Takes an array of promises and returns a single promise that:
 *   - resolves with an array of results, in INPUT order, once all resolve;
 *   - rejects immediately if any one of them rejects (fail-fast).
 *
 * Key detail: results must be stored at their original index (not pushed
 * in completion order), because promises can finish out of order.
 *
 * Run: node Javascript/Interview_Questions/custom_promise_all.js
 */

function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = new Array(promises.length);
    let completed = 0;

    // An empty input resolves to [] right away (matches native behavior).
    if (promises.length === 0) return resolve(results);

    promises.forEach((promise, index) => {
      // Promise.resolve handles non-promise values too.
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value; // keep input order
          completed++;
          if (completed === promises.length) resolve(results);
        })
        .catch(reject); // first rejection wins
    });
  });
}

// ---- Demo ----------------------------------------------------
const delayed = (value, ms) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

// All resolve -> results in input order despite different delays.
const allResolve = [
  delayed(1, 300),
  delayed(2, 100),
  delayed(3, 500),
  delayed(4, 200),
];

// One rejects -> the whole thing rejects with that reason.
const oneRejects = [
  delayed(1, 100),
  new Promise((_, reject) => setTimeout(() => reject('boom (index 1)'), 200)),
  delayed(3, 300),
];

promiseAll(allResolve).then((r) => console.log('resolved:', r)); // [1, 2, 3, 4]
promiseAll(oneRejects)
  .then((r) => console.log('resolved:', r))
  .catch((e) => console.log('rejected:', e)); // rejected: boom (index 1)
