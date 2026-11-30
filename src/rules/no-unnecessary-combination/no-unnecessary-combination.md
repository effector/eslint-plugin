---
description: Forbid unnecessary combinations in clock and source
---

# effector/no-unnecessary-combination

Effector operators like `sample` or `perform` already merge the units listed in `clock` and combine the stores listed in `source`. Wrapping them in `merge` or `combine` there is redundant and can be omitted.

`clock` will automatically merge the list of triggers, so supply them directly as an array

```ts
// 👎 can be simplified
sample({ clock: merge([submitted, retried]), target: saveFx })

// 👍 cleaner
sample({ clock: [submitted, retried], target: saveFx })
```

`source` will automatically combine provided stores, so in absence of a mapping function supply them directly

```ts
// 👎 can be simplified
sample({ clock: submitted, source: combine({ user: $user, form: $form }), target: saveFx })
perform({ clock: submitted, source: combine({ user: $user, form: $form }), target, action })

// 👍 cleaner
sample({ clock: submitted, source: { user: $user, form: $form }, target: saveFx })
perform({ clock: submitted, source: { user: $user, form: $form }, target, action })
```
