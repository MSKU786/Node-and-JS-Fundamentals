# JavaScript Fundamentals

A collection of small, self-contained JavaScript examples covering core
language concepts and common interview questions. Every file is **runnable
on its own** and ends with a `// ---- Demo ----` section that prints labeled,
expected output.

## Running the examples

Each file can be executed directly with Node:

```bash
node Javascript/closure/encapsulation.js
```

Every file also lists its exact `Run:` command in the top comment.

> **Note on Promises/** — that folder is an ES module package (`"type": "module"`
> in its `package.json`). Two files there make real network calls and need
> dependencies installed first:
>
> ```bash
> cd Javascript/Promises && npm install
> node promise.js
> ```

## Folder structure

| Folder | Topic |
| --- | --- |
| [`closure/`](closure/) | Closures: data privacy and currying |
| [`apply_bind_call/`](apply_bind_call/) | Controlling `this`: call, apply, bind |
| [`Prototype_Inheritance/`](Prototype_Inheritance/) | Prototype chain and inheritance |
| [`map_filter_reduce/`](map_filter_reduce/) | Core array transformations |
| [`Promises/`](Promises/) | Promises, chaining, concurrency, async/await |
| [`Interview_Questions/`](Interview_Questions/) | Classic JS interview problems |

### closure/
| File | What it shows |
| --- | --- |
| [encapsulation.js](closure/encapsulation.js) | Private state via closures; each instance is independent |
| [infinite_currying.js](closure/infinite_currying.js) | `curry(1)(2)(3)()` — accumulate until called with no argument |

### apply_bind_call/
| File | What it shows |
| --- | --- |
| [call_apply.js](apply_bind_call/call_apply.js) | Invoke now with an explicit `this`; args listed vs. as an array |
| [bind.js](apply_bind_call/bind.js) | Return a new function with fixed `this`; partial application |

### Prototype_Inheritance/
| File | What it shows |
| --- | --- |
| [example1.js](Prototype_Inheritance/example1.js) | `Object.create` and how the prototype lookup chain resolves |
| [example2.js](Prototype_Inheritance/example2.js) | Constructor functions vs. ES6 `class` (same mechanism) |

### map_filter_reduce/
| File | What it shows |
| --- | --- |
| [sum_positive_element.js](map_filter_reduce/sum_positive_element.js) | map / filter / reduce, and why `reduce` needs an initial value |

### Promises/
| File | What it shows |
| --- | --- |
| [math_promise.js](Promises/math_promise.js) | Promise chaining; each `.then` feeds the next |
| [fifty_fifty_promise.js](Promises/fifty_fifty_promise.js) | Building a promise that resolves or rejects |
| [sleep_synchoronous.js](Promises/sleep_synchoronous.js) | A non-blocking `sleep` with async/await |
| [fetch_data_parallel.js](Promises/fetch_data_parallel.js) | `Promise.all` — run work in parallel, keep input order |
| [fastest_response_wins.js](Promises/fastest_response_wins.js) | `Promise.race` — first to settle wins |
| [async_queue.js](Promises/async_queue.js) | Task queue with a concurrency limit |
| [promise_time_limit.js](Promises/promise_time_limit.js) | Wrap an async fn with a timeout (LeetCode 2637) |
| [promise.js](Promises/promise.js) | Real `fetch` flow: status check + `.json()` *(network)* |
| [promise_all.js](Promises/promise_all.js) | `Promise.all` with real parallel HTTP requests *(network)* |

### Interview_Questions/
| File | What it shows |
| --- | --- |
| [custom_map.js](Interview_Questions/custom_map.js) | Implement `Array.prototype.map` from scratch |
| [custom_promise_all.js](Interview_Questions/custom_promise_all.js) | Implement `Promise.all` (fail-fast, ordered results) |
| [custom_promise_all_settled.js](Interview_Questions/custom_promise_all_settled.js) | Implement `Promise.allSettled` (never rejects) |
| [get_by_path.js](Interview_Questions/get_by_path.js) | `get(obj, path, default)` — safe nested access (like `_.get`) |
| [flatten_array_n.js](Interview_Questions/flatten_array_n.js) | Flatten a nested array to depth `n` (3 approaches) |
| [compact_object.js](Interview_Questions/compact_object.js) | Recursively remove falsy values from objects/arrays |
| [LRU_Cache.js](Interview_Questions/LRU_Cache.js) | O(1) LRU cache (Map + doubly linked list) |
| [delay.js](Interview_Questions/delay.js) | Blocking busy-wait vs. non-blocking promise delay |
| [prototype_inheritance.js](Interview_Questions/prototype_inheritance.js) | Classical inheritance with constructor functions |

---

## Concept notes

### Closures

A **closure** is a function that **remembers the variables from its lexical
scope**, even when it is executed **outside that scope**. Common uses:

1. **Data privacy / encapsulation** — keep state unreachable from outside
   (see [encapsulation.js](closure/encapsulation.js)).
2. **Function factories** — build specialized functions on demand.
3. **Currying** — accumulate arguments across calls
   (see [infinite_currying.js](closure/infinite_currying.js)).

### `this` binding: call, apply, bind

These three methods control the `this` context of a function:

| Method | Invokes now? | Arguments | Returns |
| --- | --- | --- | --- |
| `call`  | yes | listed individually: `fn.call(thisArg, a, b)` | the result |
| `apply` | yes | as an array: `fn.apply(thisArg, [a, b])` | the result |
| `bind`  | no  | pre-filled (partial application) | a new bound function |

- Use **call/apply** to borrow a method and run it against another object.
- Use **bind** to lock `this` for a callback, or to pre-fill leading
  arguments (partial application).

### Prototype inheritance

Every object has an internal link to another object — its **prototype**. When
you access a property, JavaScript walks up the **prototype chain** until it
finds the property or reaches `null` (returning `undefined`).

Methods defined on a prototype are **shared** by all instances rather than
copied onto each one, which is memory efficient. ES6 `class` syntax is sugar
over this exact mechanism — class methods still live on `Constructor.prototype`.

Use prototype inheritance when creating many similar objects that should share
behavior.

### Arrays in JavaScript

JavaScript arrays are **heterogeneous** — a single array can hold numbers,
strings, objects, functions, and other arrays:

```js
let arr = [1, 'hello', true, { name: 'Manish' }, [2, 3], () => 'hi'];
```

Internally they are not fixed-type/fixed-size like C/C++/Java arrays; they are
objects with numeric keys. When you put an object into an array, the array
stores a **reference** (a pointer) to that object, not a copy — so object size
does not affect the array's own slot size (a reference is a fixed 4 or 8 bytes
depending on the engine/architecture).

- **`map`** builds a new array by transforming every element.
- **`filter`** builds a new array keeping elements that pass a test.
- **`reduce`** folds an array to a single value — always pass an initial value.

### Promises & async

- **Chaining** — each `.then` returns a new promise; its callback's return
  value (even another promise) feeds the next `.then`.
- **`Promise.all`** — wait for all; results in input order; rejects fast if any
  one rejects.
- **`Promise.allSettled`** — wait for all; never rejects; reports each outcome.
- **`Promise.race`** — settles as soon as the first promise settles.
- **async/await** — syntactic sugar over promises; `await` pauses an async
  function without blocking the event loop.
