import type { Node, Root } from "fumadocs-core/page-tree";
import type { ReactNode } from "react";
import { spell } from "./spelling";

function spellNode<T extends ReactNode>(
  value: T,
  language: string,
): T | string {
  return typeof value === "string" ? spell(value, language) : value;
}

function localizeNode(node: Node, language: string): Node {
  if (node.type === "folder") {
    return {
      ...node,
      name: spellNode(node.name, language),
      index:
        node.index && (localizeNode(node.index, language) as typeof node.index),
      children: node.children.map((child) => localizeNode(child, language)),
    };
  }
  return { ...node, name: spellNode(node.name, language) };
}

export function localizeTree(tree: Root, language: string): Root {
  return {
    ...tree,
    name: spellNode(tree.name, language),
    children: tree.children.map((child) => localizeNode(child, language)),
  };
}
