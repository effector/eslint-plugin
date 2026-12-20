import path from "path"

import { ts } from "@/shared/tag"
import { createRuleTester } from "@/testing/rule-tester"

import rule from "./enforce-gate-naming-convention"

const ruleTester = createRuleTester()

const fixture = (file: string) => path.resolve(__dirname, "fixtures", file)

ruleTester.run("enforce-gate-naming-convention", rule, {
  valid: [
    {
      name: "classic",
      code: ts`
        import { createGate } from "effector-react"

        const SomeGate = createGate()
      `,
    },
    {
      name: "from factory",
      code: ts`
        import { createGate } from "effector-react"

        const createCustomGate = () => createGate()

        const CustomGate = createCustomGate()
      `,
    },
    {
      name: "from import",
      code: ts`
        import { MyGate } from "${fixture("gate")}"

        const RenamedGate = MyGate
      `,
    },
    {
      name: "leading symbol",
      code: ts`
        import { createGate } from "effector-react"

        const $PageGate = createGate()
        const _gate = createGate()
      `,
    },
    {
      name: "non-ASCII capital letter",
      code: ts`
        import { createGate } from "effector-react"

        const ÉditeurGate = createGate()
      `,
    },
    {
      name: "uncased letter",
      code: ts`
        import { createGate } from "effector-react"

        const つGate = createGate()
      `,
    },
    {
      name: "unrelated type",
      code: ts`
        class Gate {}

        const value = 42
        const gate = value > 10 ? new Gate() : null
      `,
    },
  ],
  invalid: [
    {
      name: "classic",
      code: ts`
        import { createGate } from "effector-react"

        const someGate = createGate()
      `,
      errors: [
        {
          messageId: "invalid",
          line: 3,
          suggestions: [
            {
              messageId: "rename",
              data: { current: "someGate", fixed: "SomeGate" },
              output: ts`
                import { createGate } from "effector-react"

                const SomeGate = createGate()
              `,
            },
          ],
        },
      ],
    },
    {
      name: "non-ASCII lowercase letter",
      code: ts`
        import { createGate } from "effector-react"

        const éditeurGate = createGate()
      `,
      errors: [
        {
          messageId: "invalid",
          line: 3,
          suggestions: [
            {
              messageId: "rename",
              data: { current: "éditeurGate", fixed: "ÉditeurGate" },
              output: ts`
                import { createGate } from "effector-react"

                const ÉditeurGate = createGate()
              `,
            },
          ],
        },
      ],
    },
    {
      name: "astral lowercase letter",
      code: ts`
        import { createGate } from "effector-react"

        const 𐐨Gate = createGate()
      `,
      errors: [
        {
          messageId: "invalid",
          line: 3,
          suggestions: [
            {
              messageId: "rename",
              data: { current: "𐐨Gate", fixed: "𐐀Gate" },
              output: ts`
                import { createGate } from "effector-react"

                const 𐐀Gate = createGate()
              `,
            },
          ],
        },
      ],
    },
    {
      name: "nullable gate",
      code: ts`
        import { createGate } from "effector-react"

        const value = 42
        const someGate = value > 10 ? createGate() : null
      `,
      errors: [
        {
          messageId: "invalid",
          line: 4,
          suggestions: [
            {
              messageId: "rename",
              data: { current: "someGate", fixed: "SomeGate" },
              output: ts`
                import { createGate } from "effector-react"

                const value = 42
                const SomeGate = value > 10 ? createGate() : null
              `,
            },
          ],
        },
      ],
    },
    {
      name: "from factory",
      code: ts`
        import { createGate } from "effector-react"

        const createCustomGate = () => createGate()

        const customGate = createCustomGate()
      `,
      errors: [
        {
          messageId: "invalid",
          line: 5,
          suggestions: [
            {
              messageId: "rename",
              data: { current: "customGate", fixed: "CustomGate" },
              output: ts`
                import { createGate } from "effector-react"

                const createCustomGate = () => createGate()

                const CustomGate = createCustomGate()
              `,
            },
          ],
        },
      ],
    },
    {
      name: "from import",
      code: ts`
        import { MyGate } from "${fixture("gate")}"

        const renamedGate = MyGate
      `,
      errors: [
        {
          messageId: "invalid",
          line: 3,
          suggestions: [
            {
              messageId: "rename",
              data: { current: "renamedGate", fixed: "RenamedGate" },
              output: ts`
                import { MyGate } from "${fixture("gate")}"

                const RenamedGate = MyGate
              `,
            },
          ],
        },
      ],
    },
  ],
})
