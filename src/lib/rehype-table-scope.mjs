// rehype 플러그인:
// 1) thead 안 th에 scope="col" 부여 (스크린 리더 접근성)
// 2) table을 <div class="table-wrap" tabindex="0">로 감싸 모바일 가로 스크롤 지원
// 3) 쿠팡 제휴 URL에 rel="sponsored nofollow noopener noreferrer" target="_blank" 자동 부여
export default function rehypeTableScope() {
  const walk = (node, inThead = false) => {
    const nextInThead = inThead || node.tagName === "thead";
    if (nextInThead && node.tagName === "th") {
      node.properties ||= {};
      node.properties.scope ||= "col";
    }
    if (node.tagName === "a" && node.properties?.href) {
      const href = String(node.properties.href);
      if (href.includes("coupang.com")) {
        node.properties.rel = "sponsored nofollow noopener noreferrer";
        node.properties.target = "_blank";
      }
    }
    if (Array.isArray(node.children)) {
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        walk(child, nextInThead);
        if (child.tagName === "table") {
          node.children[i] = {
            type: "element",
            tagName: "div",
            properties: { className: ["table-wrap"], tabIndex: 0 },
            children: [child],
          };
        }
      }
    }
  };
  return (tree) => walk(tree);
}
