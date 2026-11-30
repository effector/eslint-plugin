---
description: Forbid useless calls of sample, perform and guard
---

# effector/no-useless-methods

Effector operators like `sample` or `perform` only have a runtime effect when something can trigger them and their result can be received and read. A call that can never be triggered, or whose result can never be seen, is useless and can be omitted.

`sample` without `target` computes a result that nothing receives, so either add `target` or store the result in a variable for later use

```ts
// 👎 can never read the result
sample({ clock: send, filter: Boolean })

// 👍 result is received into a new event target
const submitted = sample({ clock: send, filter: Boolean })

// 👍 result is received into an existing target
sample({ clock: send, filter: Boolean, target: submitted })
```

`perform` without `clock` returns the only event that can run `action`, so either add `clock` or store that event in a variable for later use

```ts
// 👎 can't execute `action`, ever
perform({ target, action })

// 👍 can execute the action via the variable
const run = perform({ target, action })

// 👍 will run the action on `trigger`
perform({ clock: trigger, target, action })
```
