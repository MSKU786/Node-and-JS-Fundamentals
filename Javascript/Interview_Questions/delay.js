/**
 * Blocking vs. non-blocking delay
 * -------------------------------------------------------------
 * Two ways to "wait", and why one is almost always wrong:
 *
 *   delaySync(ms) — a busy-wait loop. It freezes the ENTIRE thread: no
 *                   other callbacks, timers, or I/O can run until it ends.
 *                   Shown here only to illustrate what NOT to do.
 *
 *   delay(ms)     — returns a promise that resolves via setTimeout. The
 *                   thread stays free; you `await` it inside async code.
 *
 * Run: node Javascript/Interview_Questions/delay.js
 */

// Blocking: busy-waits and starves everything else. Avoid in real code.
function delaySync(ms) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    // spin — wastes CPU and blocks the event loop
  }
}

// Non-blocking: the idiomatic async delay.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ---- Demo ----------------------------------------------------
async function run() {
  console.log('Start');

  console.log('blocking for ~200ms...');
  delaySync(200); // freezes here
  console.log('...done blocking');

  await delay(500); // yields to the event loop for ~500ms
  console.log('End (after non-blocking delay)');
}

run();
