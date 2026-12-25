interface Node {
  type: string;
  depth?: number;
  value?: string;
  children?: Node[];
}

/**
 * The post title is the page's h1, but some posts also use "#" for sections.
 * Moves every heading in such a post down one level.
 */
export default function remarkDemoteHeadings() {
  return (tree: Node) => {
    const headings = (tree.children ?? []).filter(
      ({ type }) => type === "heading"
    );
    if (!headings.some(({ depth }) => depth === 1)) return;

    for (const heading of headings) {
      const isContents = heading.children?.[0]?.value === "Table of contents";
      if (!isContents) heading.depth = Math.min(6, (heading.depth ?? 1) + 1);
    }
  };
}
