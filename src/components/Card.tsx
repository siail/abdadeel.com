import formatDate from "@utils/formatDate";
import type { CollectionEntry } from "astro:content";

export interface Props {
  href: string;
  frontmatter: CollectionEntry<"blog">["data"];
}

export default function Card({ href, frontmatter }: Props) {
  const { title, pubDatetime, description } = frontmatter;

  return (
    <li>
      <a
        href={href}
        className="-mx-3 block rounded-lg p-3 transition-colors hover:bg-muted"
      >
        <h2 className="font-medium text-balance">{title}</h2>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
        <time
          dateTime={new Date(pubDatetime).toISOString()}
          className="mt-1 block text-sm text-muted-foreground tabular-nums"
        >
          {formatDate(pubDatetime)}
        </time>
      </a>
    </li>
  );
}
