import { splitWords } from "./spelling";

interface Node {
  type: string;
  value?: string;
  children?: Node[];
  [key: string]: unknown;
}

function spellingElement(gb: string, us: string, ca: string): Node {
  return {
    type: "mdxJsxTextElement",
    name: "Spelling",
    attributes: [
      { type: "mdxJsxAttribute", name: "gb", value: gb },
      { type: "mdxJsxAttribute", name: "us", value: us },
      { type: "mdxJsxAttribute", name: "ca", value: ca },
    ],
    children: [{ type: "text", value: gb }],
  };
}

const SOURCE = "@/components/spelling";

const importNode: Node = {
  type: "mdxjsEsm",
  value: `import { Spelling } from "${SOURCE}";`,
  data: {
    estree: {
      type: "Program",
      sourceType: "module",
      body: [
        {
          type: "ImportDeclaration",
          specifiers: [
            {
              type: "ImportSpecifier",
              imported: { type: "Identifier", name: "Spelling" },
              local: { type: "Identifier", name: "Spelling" },
            },
          ],
          source: {
            type: "Literal",
            value: SOURCE,
            raw: JSON.stringify(SOURCE),
          },
          attributes: [],
        },
      ],
    },
  },
};

function transform(node: Node): boolean {
  if (!node.children) return false;
  let changed = false;
  const next: Node[] = [];
  for (const child of node.children) {
    if (child.type !== "text" || typeof child.value !== "string") {
      if (transform(child)) changed = true;
      next.push(child);
      continue;
    }
    const parts = splitWords(child.value);
    if (parts.some((part) => typeof part !== "string")) changed = true;
    for (const part of parts) {
      next.push(
        typeof part === "string"
          ? { type: "text", value: part }
          : spellingElement(part.gb, part.us, part.ca),
      );
    }
  }
  node.children = next;
  return changed;
}

export function remarkSpelling() {
  return (tree: Node) => {
    if (transform(tree)) tree.children?.unshift(importNode);
  };
}
