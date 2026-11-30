import { TSESTree as Node, AST_NODE_TYPES as NodeType } from "@typescript-eslint/utils"
import esquery from "esquery"
import type { Node as ESNode } from "estree"

import { createRule } from "@/shared/create"
import { locate } from "@/shared/locate"
import { PACKAGE_NAME } from "@/shared/package"

type Operator = "sample" | "perform"

export default createRule({
  name: "no-useless-methods",
  meta: {
    type: "problem",
    docs: {
      description: "Forbid useless calls of `sample`, `perform` and `guard`.",
    },
    messages: {
      uselessMethod:
        "Method `{{ method }}` does nothing in this case. You should assign the result to variable or pass `{{ option }}` to it.",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => {
    const imports = new Map<string, Operator>()

    const source = context.sourceCode
    const visitorKeys = source.visitorKeys

    const importSelector = `ImportDeclaration[source.value=${PACKAGE_NAME.core}]`

    const usageStack: boolean[] = []

    type MethodCall = Node.CallExpression & { callee: Node.Identifier }

    return {
      "ReturnStatement": () => usageStack.push(true),
      "ReturnStatement:exit": () => usageStack.pop(),

      "VariableDeclarator": () => usageStack.push(true),
      "VariableDeclarator:exit": () => usageStack.pop(),

      "ObjectExpression": () => usageStack.push(true),
      "ObjectExpression:exit": () => usageStack.pop(),

      "BlockStatement": () => usageStack.push(false),
      "BlockStatement:exit": () => usageStack.pop(),

      [`${importSelector} > ${selector.method.sample}`]: (node: Node.ImportSpecifier) =>
        imports.set(node.local.name, "sample"),
      [`${importSelector} > ${selector.method.perform}`]: (node: Node.ImportSpecifier) =>
        imports.set(node.local.name, "perform"),

      [`CallExpression[callee.type="Identifier"]`]: (node: MethodCall) => {
        const operator = imports.get(node.callee.name)
        if (!operator) return

        const isUsed = usageStack.at(-1) ?? false
        if (isUsed) return

        if (node.parent.type === NodeType.CallExpression /* used as argument */) return

        const [config] = node.arguments
        const option = NEED_OPTION[operator]

        if (config?.type === NodeType.ObjectExpression) {
          const value = locate.property(option, config)?.value
          if (value) return
        }

        if (TARGET_LIKE[operator]) {
          // a CallExpression is never a direct child of Program, so the grandparent always exists
          const grandparent = node.parent.parent!

          const ancestry = source.getAncestors(grandparent) as ESNode[]
          const consumed = esquery.matches(grandparent as ESNode, query.watch, ancestry, { visitorKeys })

          if (consumed) return
        }

        const method = node.callee.name
        context.report({ node, messageId: "uselessMethod", data: { method, option } })
      },
    }
  },
})

const NEED_OPTION = { sample: "target", perform: "clock" }
const TARGET_LIKE = { sample: true, perform: false }

const selector = {
  method: {
    sample: `ImportSpecifier[imported.name=/(sample|guard)/]`,
    perform: `ImportSpecifier[imported.name="perform"]`,
  },
}

const query = {
  // https://github.com/estools/esquery/pull/146
  watch: esquery.parse(
    "CallExpression:has(> MemberExpression.callee[property.name=watch]:has(> CallExpression.object))",
  ),
}
