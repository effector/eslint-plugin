import { type TSESTree as Node, AST_NODE_TYPES as NodeType, type TSESLint } from "@typescript-eslint/utils"

import { createRule } from "@/shared/create"
import { PACKAGE_NAME } from "@/shared/package"

type Operator = "sample" | "perform"

export default createRule({
  name: "keep-options-order",
  meta: {
    type: "problem",
    docs: {
      description: "Enforce options order for Effector methods",
    },
    messages: {
      invalidOrder: `Order of options should be \`{{ correctOrder }}\`, but found \`{{ currentOrder }}\`.`,
      changeOrder: "Sort options to follow the recommended order.",
    },
    schema: [],
    hasSuggestions: true,
  },
  defaultOptions: [],
  create: (context) => {
    const source = context.sourceCode
    const imports = new Map<string, Operator>()

    const importSelector = `ImportDeclaration[source.value=${PACKAGE_NAME.core}]`

    type MethodCall = Node.CallExpression & { callee: Node.Identifier; arguments: [Node.ObjectExpression] }

    return {
      [`${importSelector} > ${selector.method.sample}`]: (node: Node.ImportSpecifier) =>
        imports.set(node.local.name, "sample"),
      [`${importSelector} > ${selector.method.perform}`]: (node: Node.ImportSpecifier) =>
        imports.set(node.local.name, "perform"),

      [`CallExpression${selector.call}:has(${selector.argument})`]: (node: MethodCall) => {
        const operator = imports.get(node.callee.name)
        if (!operator) return

        const expected = ORDER[operator]
        const [config] = node.arguments

        const hasWeirdProperty =
          config.properties.some((prop) => prop.type === NodeType.SpreadElement) ||
          config.properties.some((prop) => "key" in prop && prop.key.type !== NodeType.Identifier)

        if (hasWeirdProperty) return

        const properties = config.properties as (Node.Property & { key: Node.Identifier })[]
        const current = properties.map((prop) => prop.key.name)

        if (isCorrectOrder(current, expected)) return

        const parts = {
          known: expected.filter((item) => current.includes(item)),
          other: current.filter((item) => !expected.includes(item)),
        }

        const order = [...parts.known, ...parts.other]

        const snippets = properties
          .toSorted((a, b) => order.indexOf(a.key.name) - order.indexOf(b.key.name))
          .map((prop) => source.getText(prop))

        const suggestion = {
          messageId: "changeOrder" as const,
          fix: (fixer: TSESLint.RuleFixer) => [fixer.replaceText(config, `{ ${snippets.join(", ")} }`)],
        }

        const data = { correctOrder: parts.known.join(" -> "), currentOrder: current.join(" -> ") }
        context.report({ node: config, messageId: "invalidOrder", data, suggest: [suggestion] })
      },
    }
  },
})

const ORDER = {
  sample: ["clock", "source", "filter", "fn", "target", "greedy", "batch", "name"],
  perform: ["clock", "source", "target", "action", "batch", "name"],
}

const selector = {
  method: {
    sample: `ImportSpecifier[imported.name=/(sample|guard)/]`,
    perform: `ImportSpecifier[imported.name="perform"]`,
  },
  call: `[callee.type="Identifier"][arguments.length=1]`,
  argument: `ObjectExpression.arguments`,
}

const isCorrectOrder = (current: string[], order: string[]) => {
  let seen = -1

  for (const item of current) {
    const index = order.indexOf(item)
    const placement = index === -1 ? Infinity : index
    if (placement <= seen) return false
    seen = placement
  }

  return true
}
