// src/libs/rehypeTableScroll.ts
type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

/**
 * 表を<div class="table-scroll">で包む。
 * 画面に収まらない表を、ページ全体ではなく表の中だけで横スクロールさせるため。
 * tabIndexは、キーボードでもスクロールできるようにするために付ける。
 */
export const rehypeTableScroll = () => {
  const visit = (node: HastNode) => {
    node.children = node.children?.map((child) => {
      if (child.type === "element" && child.tagName === "table") {
        return {
          type: "element",
          tagName: "div",
          properties: { className: ["table-scroll"], tabIndex: 0, role: "region", ariaLabel: "表" },
          children: [child],
        };
      }
      visit(child);
      return child;
    });
  };

  return visit;
};
