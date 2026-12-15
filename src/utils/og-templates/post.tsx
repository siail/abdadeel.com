import { SITE } from "@config";
import type { CollectionEntry } from "astro:content";

export default (post: CollectionEntry<"blog">) => {
  return (
    <div
      style={{
        background: "#111524",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px",
      }}
    >
      <div
        style={{
          border: "2px solid #27304f",
          borderTop: "6px solid #8c9eff",
          background: "#181e33",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          width: "100%",
          height: "100%",
          color: "#eaf0fb",
        }}
      >
        <p
          style={{
            fontSize: 64,
            fontWeight: "bold",
            maxHeight: "78%",
            overflow: "hidden",
            margin: 0,
            lineHeight: 1.15,
            color: "#eaf0fb",
          }}
        >
          {post.data.title}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 26,
            color: "#9aa6c7",
            borderTop: "1px solid #27304f",
            paddingTop: "24px",
          }}
        >
          <span>{post.data.author}</span>
          <span style={{ fontWeight: "bold", color: "#8c9eff" }}>
            {SITE.title}
          </span>
        </div>
      </div>
    </div>
  );
};
