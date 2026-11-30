---
description: Enforce options order for Effector methods
---

# effector/keep-options-order

Some of Effector operators like `sample` or `perform` accept configuration in object form. A standard, semantic order of these options allows to understand the data flow between units better.

`sample`: when `clock` is triggered, take data from `source`, pass it through `filter`/`fn`, and send the result to `target`

```ts
// 👍 great
sample({
  clock: formSubmit,
  source: $formData,
  filter: (form) => form.isValid,
  fn: prepareData,
  target: sendFormToServerFx,
})

// 👎 weird
sample({
  fn: prepareData,
  target: sendFormToServerFx,
  clock: formSubmit,
  source: $formData,
  filter: (form) => form.isValid,
})
```

`perform`: when `clock` is triggered, take data from `source`, and run `action` over `target`

```ts
// 👍 great
perform({
  clock: formSubmit,
  source: { $formData, $isValid },
  target: { sendFormToServerFx, $error },
  action: (target, { formData, isValid }) => {
    if (isValid) target.sendFormToServerFx(formData)
    else target.$error("Fill in the form")
  },
})
```
