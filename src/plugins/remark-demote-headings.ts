import type { Heading, Root, RootContent } from 'mdast';

type MdastNode = Root | RootContent;

function collectHeadings(node: MdastNode, found: Heading[]): Heading[] {
  if (node.type === 'heading') {
    found.push(node);
  }
  if ('children' in node) {
    for (const child of node.children) {
      collectHeadings(child, found);
    }
  }
  return found;
}

type RootTransformer = (tree: Root) => void;

export function remarkDemoteHeadings(): RootTransformer {
  return (tree: Root): void => {
    const headings = collectHeadings(tree, []);
    if (!headings.some((heading) => heading.depth === 1)) {
      return;
    }
    for (const heading of headings) {
      heading.depth = Math.min(heading.depth + 1, 6) as Heading['depth'];
    }
  };
}
