import { LOCALE } from "@config";

interface DatetimesProps {
  pubDatetime: string | Date;
  modDatetime?: string | Date | undefined;
}

interface Props extends DatetimesProps {
  size?: "sm" | "lg";
  className?: string;
  showUpdated?: boolean;
}

function formatDate(value: string | Date) {
  const dateObj = new Date(value);
  return {
    iso: dateObj.toISOString(),
    label: dateObj.toLocaleDateString(LOCALE.langTag, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
  };
}

export default function Datetime({
  pubDatetime,
  modDatetime,
  size = "sm",
  className = "",
  showUpdated = false,
}: Props) {
  const published = formatDate(pubDatetime);
  const modified = modDatetime ? formatDate(modDatetime) : null;
  const hasDistinctUpdate =
    showUpdated && modified && modified.label !== published.label;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-skin-muted tabular-nums ${
        size === "lg" ? "text-sm" : "text-sm"
      } ${className}`}
    >
      <time dateTime={published.iso}>
        {showUpdated ? `Published ${published.label}` : published.label}
      </time>
      {hasDistinctUpdate && (
        <time dateTime={modified.iso} className="text-skin-muted/85">
          Updated {modified.label}
        </time>
      )}
    </div>
  );
}
