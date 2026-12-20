# Changelog

## 0.20.1

### Patch Changes

- 60b10f6: Fix `enforce-gate-naming-convention` to report identifiers where casing matters (#187)
- d5942ce: Fix `no-unnecessary-combination` to not report runtime-affecting `merge` calls in `source` (#186)
- fb29dad: Fix `no-getState` typo in an error message (#188)

## v0.20.0

### Minor Changes

- 606ea29: Update `no-unnecessary-combination` to report useless `merge` and `combine` in `perform` operator
- dbb00b7: Add new rule `no-effect-use` to forbid `.use` on effects, enabled in `future` preset
- af42b5d: Treat nullish unit types as units in every rule (optional chaining, nullable bindings)
- 72c9126: Update `no-unnecessary-duplication` to report a `perform` call with a `source` that duplicates `clock`
- 1ad73f0: Update `no-units-spawn-in-render` to report `perform` in React components and hooks
- 6878c09: Update `keep-options-order` to check `perform` option order
- b15b066: Update `no-duplicate-clock-or-source-array-values` to check `clock` and `source` in `perform` operator
- 4f298f6: Update & require Node.js 22.13 or newer
- fe41061: Improve `no-getState` and `mandatory-scope-binding` member expression display in error messages
- a6400ea: Update `no-useless-methods` to report useless `clock`-less `perform` calls

### Patch Changes

- 262e208: Improve `strict-effect-handlers` to track optional-chained awaited calls
- f65db38: Fix `no-duplicate-clock-or-source-array-values` to properly compare units by shared member access path

## v0.19.0

### Minor Changes

- 81cbfbc: Improve `enforce-effect-naming-convention` to enforce naming in binding contexts (destructuring & function parameters) by @kireevmp
- babf94d: Improve `enforce-store-naming-convention` to enforce naming in binding contexts (destructuring & function parameters) by @kireevmp
- 5d565c3: Add new rule `enforce-exhaustive-useUnit-destructuring` by @Olovyannikov

### Patch Changes

- e80dfee: `no-units-spawn-in-render` fixed to correctly flag `factory.createModel()` of `effector-factorio` inside render by @kireevmp
- 3554284: Tighten `mandatory-scope-binding` to only flag potential unit invocations by @kireevmp

## v0.18.0

This release brings in ESLint v10 support, introduces a new rule `no-units-spawn-in-render` to catch spawning units during React render, and tightens `mandatory-scope-binding` when components are inferred from union return types.

### Minor Changes

- 498b274: New rule `no-units-spawn-in-render` by @AlexandrHoroshih
- d968622: Support ESLint v10 by @kireevmp

### Patch Changes

- 2118d70: `mandatory-scope-binding`: Improve component detection with union return type by @kireevmp

## v0.17.0

### Breaking Changes

- Minimum Node.js version is now `^20.9.0 || >=21.1.0` (matches ESLint requirements)
- Supports ESLint `^8.57.0 || ^9.0.0`
- Codebase rewritten in TypeScript; 19 of 20 existing + 1 new rule (re)implemented using modern `@typescript-eslint` APIs
- Now requires type-aware linting with `@typescript-eslint`

### Core Changes

- Native ESLint v9 flat config support via `flatConfigs` (ESLint v8 `.eslintrc` still supported)
- Public TypeScript type definitions (passes `publint` & `attw`)

### Rule Changes

- `no-forward` promoted from `future` to `recommended` preset
- `no-guard` promoted from `future` to `recommended` preset
- `no-domain-unit-creators` added to `future` preset (new rule)
- `prefer-sample-over-forward-with-mapping` removed in favor of `no-forward`
- `enforce-effect-naming-convention` now handles `combine + fn` correctly

### Internal

- Added bundling via `tsdown`
- Replaced Jest with Vitest v4; switched to `@typescript-eslint/rule-tester`
- Documentation upgraded to VitePress v2 with colocated markdown rule documentation
- Fixed `package.json` dependency declarations

## v0.16.0

- Support typescript-eslint@8 ([PR #180](https://github.com/effector/eslint-plugin/pull/170/files)) by @7rulnik

## v0.15.0

- Add new rule `require-pickup-in-persist` ([PR #163](https://github.com/effector/eslint-plugin/pull/163)) by @kireevmp
- Add support of Node.js 22

## v0.14.0

- Add new rule `no-duplicate-clock-or-source-array-values` ([PR #155](https://github.com/effector/eslint-plugin/pull/155)) by @gearonix
- Add support of Node.js 21
- Fix false-positive in `enforce-store-naming-convention` rule ([PR #159](https://github.com/effector/eslint-plugin/pull/159)) by @kireevmp

## v0.13.0

- Support new types `EventCallable` and `StoreWritable` in all rules
- Drop support of Effector 22

## v0.12.0

- Migrate to TypeScript v5 and `@typescript-eslint/*` v6 ([PR #151](https://github.com/effector/eslint-plugin/pull/151)) by @7rulnik
- Drop support of Node.js 14 and Node.js 15 since its support is dropped by Node.js itself 2 years ago and new versions of TypeScript and `@typescript-eslint/*` don't support it as well

## v0.11.0

- Add support of Node.js 19 and Node.js 20 ([PR #146](https://github.com/effector/eslint-plugin/pull/146)) by @xarety
- Fixed edge-case of rule `enforce-store-naming-convention` ([PR #140](https://github.com/effector/eslint-plugin/pull/140)) by @raidenmiro

## v0.10.5

- Fix false-positive in `no-ambiguity-target` rule

## v0.10.4

- Fix false-positive in `enforce-store-naming-convention` rule ([PR #137](https://github.com/effector/eslint-plugin/pull/137))

## v0.10.3

- Fix unhandled rejection in `enforce-store-naming-convention` rule

## v0.10.2

- Fix unhandled exception in `no-patronum-debug` rule

## v0.10.1

- Fix false-positive in `no-patronum-debug` rule ([PR #126](https://github.com/effector/eslint-plugin/pull/126)) by @raidenmiro

## v0.10.0

- Allow using package on Node.js 15 and Node.js 17 ([PR #124](https://github.com/effector/eslint-plugin/pull/124))

## v0.9.1

- Fixed factory usage with `enforce-store-naming-convention` ([PR #122](https://github.com/effector/eslint-plugin/pull/122)) by @Lonli-Lokli

## v0.9.0

- Add new rule `no-patronum-debug` ([PR #121](https://github.com/effector/eslint-plugin/pull/121) by @raidenmiro)

## v0.8.2

- Fix false-negative in `enforce-store-naming-convention` rule ([PR #119](https://github.com/effector/eslint-plugin/pull/119) by @iposokhin)

## v0.8.1

- Fix typo in `react` preset config

## v0.8.0

- Rule `mandatory-useEvent` is renamed to `mandatory-scope-binding`
- Add new rule `prefer-useUnit`

## v0.7.6

- Fix `keep-options-order` case for operators with `greedy` option

## v0.7.5

- Fix `no-guard`/`no-forward` [suggestion bugs](https://github.com/effector/eslint-plugin/issues/87) ([PR #105](https://github.com/effector/eslint-plugin/pull/105) by @Minhir)

## v0.7.4

- Fix false-positive in `mandatory-useEvent` on effect stores

## v0.7.3

- Fix false-positive in `mandatory-useEvent`

## v0.7.2

- Handle case with two arguments in `guard` of `no-guard`

## v0.7.1

- Handle case with empty fields in `no-guard`/`no-forward`

## v0.7.0

### Rules

- Add new rule `no-guard` ([PR #88](https://github.com/effector/eslint-plugin/pull/88))
- Add new rule `mandatory-useEvent` ([PR #100](https://github.com/effector/eslint-plugin/pull/100) by @AlexandrHoroshih)
- Support Node.js 18 ([PR #101](https://github.com/effector/eslint-plugin/pull/101))

### Presets

- Add `mandatory-useEvent` to `scope` preset

## v0.6.0

- Add new rule `keep-options-order` ([PR #81](https://github.com/effector/eslint-plugin/pull/81))
- Add new rule `no-forward` ([PR #82](https://github.com/effector/eslint-plugin/pull/82))
- Fix false-positive on nested object with store in `no-duplicate-on` ([PR #86](https://github.com/effector/eslint-plugin/pull/86))
- Fix possible exception on WIP code in some IDEs in `no-duplicate-on`

## v0.5.2

- Fix error of parsing empty function in `strict-effect-handlers`

## v0.5.1

- Fix possible exceptions on non-effector code

## v0.5.0

### Rules

- Add new rule `no-duplicate-on` ([PR #76](https://github.com/effector/eslint-plugin/pull/76))
- Add new rule `strict-effect-handlers` ([PR #78](https://github.com/effector/eslint-plugin/pull/78))
- Add new rule `enforce-gate-naming-convention` ([PR #80](https://github.com/effector/eslint-plugin/pull/80))

### Presets

- Add new preset `scope` ([PR #79](https://github.com/effector/eslint-plugin/pull/79))
- Add new preset `react` ([PR #80](https://github.com/effector/eslint-plugin/pull/80))

### Fixes

- Fix incorrect suggestion in IDE in rule `enforce-store-naming-convention`

## v0.4.2

- Fix false-positive in `no-useless-methods` rule ([PR #77](https://github.com/effector/eslint-plugin/pull/77))

## v0.4.1

- Specify ESLint version in peerDependencies
- Fix false-positive in `no-unnecessary-combination` rule ([PR #64](https://github.com/effector/eslint-plugin/pull/64))

## v0.4.0

- Add new rule: `no-watch` ([PR #51](https://github.com/effector/eslint-plugin/pull/51) by @binjospookie)
- Add new rule: `no-unnecessary-combination` ([PR #43](https://github.com/effector/eslint-plugin/pull/43))
- Decrease package size in `node_modules` 42.4 kB -> 39.3 kB ([PR #54](https://github.com/effector/eslint-plugin/pull/54))
- Add links to rule docs to IDE prompts ([PR #55](https://github.com/effector/eslint-plugin/pull/55))
- Support ESLint 8 ([PR #58](https://github.com/effector/eslint-plugin/pull/58))

## v0.3.1

- Fixed false-positive in `no-ambiguity-target` with factories ([PR #50](https://github.com/effector/eslint-plugin/pull/50))

## v0.3.0

- Add new rule: `no-useless-methods` ([PR #41](https://github.com/effector/eslint-plugin/pull/41))
- Add new rule: `no-ambiguity-target` ([PR #42](https://github.com/effector/eslint-plugin/pull/42))
- Add possibility to configure store's naming convention — suffix of prefix ([PR #37](https://github.com/effector/eslint-plugin/pull/37) by @ilyaryabchinski)

## v0.2.0

- Add tests against Effector 22
- Specify supported Node.JS versions
- Add new rule: `prefer-sample-over-forward-with-mapping` ([PR #34](https://github.com/igorkamyshev/eslint-plugin-effector/pull/34))

## v0.1.4

- Exclude test-coverage report from npm-package
- Fixed SyntaxError in `no-unnecessary-duplication` suggestions ([PR #28](https://github.com/igorkamyshev/eslint-plugin-effector/pull/28))

## v0.1.3

- Fixed false-positive in `no-unnecessary-duplication` with composite `clock`/`source` ([PR #22](https://github.com/igorkamyshev/eslint-plugin-effector/pull/22))
- Fixed TypeError in `enforce-store-naming-convention` ([PR #25](https://github.com/igorkamyshev/eslint-plugin-effector/pull/25))
- Fixed false-positive in `enforce-effect-naming-convention` with `combine` ([PR #26](https://github.com/igorkamyshev/eslint-plugin-effector/pull/26))
