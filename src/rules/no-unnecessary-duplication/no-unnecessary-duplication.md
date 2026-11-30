---
description: Forbid duplicate source and clock in sample and perform
---

# effector/no-unnecessary-duplication

Effector operators like `sample` or `perform` read the exact same value from `source` and `clock` when both are the same unit, so one of them is unnecessary.

`sample` is triggered by `clock`, or by `source` when there is no `clock`, and either can be removed

```ts
const $data = createStore(null)

// 👎 duplicate `$data`, can be simplified
const incorrect = sample({ source: $data, clock: $data, fn: (data) => data.length })

// 👍 better
const best = sample({ clock: $data, fn: (data) => data.length })

// 👍 also works fine
const good = sample({ source: $data, fn: (data) => data.length })
```

`perform` is triggered only by `clock`, so remove `source`

```ts
// 👎 duplicate `$data`, can be simplified
perform({ clock: $data, source: $data, target: $length, action: (target, data) => target(data.length) })

// 👍 better
perform({ clock: $data, target: $length, action: (target, data) => target(data.length) })
```
