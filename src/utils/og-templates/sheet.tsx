import { MARK_PATH } from "@assets/mark";

interface Props {
  title: string;
  titleSize: number;
  line: string;
  /** Data URI of a 2:3 picture for the right edge. */
  picture?: string;
}

export default function Sheet({ title, titleSize, line, picture }: Props) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          color: "#0a0a0a",
          boxSizing: "border-box",
          width: picture ? 780 : 1200,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="15" fill="#0a0a0a" />
            <path
              transform="translate(5.6 7) scale(.825)"
              fill="#ffffff"
              d={MARK_PATH}
            />
          </svg>
          <div
            style={{
              display: "flex",
              marginLeft: 24,
              fontSize: 32,
              fontWeight: 500,
              color: "#666666",
            }}
          >
            {line}
          </div>
        </div>
      </div>
      {picture && <img src={picture} width={420} height={630} />}
    </div>
  );
}
