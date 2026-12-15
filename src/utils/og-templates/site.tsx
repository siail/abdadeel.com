import { SITE } from "@config";

export default () => {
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <p
            style={{
              fontSize: 72,
              fontWeight: "bold",
              margin: 0,
              color: "#eaf0fb",
            }}
          >
            {SITE.title}
          </p>
          <p
            style={{
              fontSize: 32,
              margin: 0,
              color: "#9aa6c7",
              lineHeight: 1.4,
            }}
          >
            {SITE.desc}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 26,
            color: "#8c9eff",
            borderTop: "1px solid #27304f",
            paddingTop: "24px",
          }}
        >
          <span>{SITE.author}</span>
          <span style={{ fontWeight: "bold" }}>
            {new URL(SITE.website).hostname}
          </span>
        </div>
      </div>
    </div>
  );
};
