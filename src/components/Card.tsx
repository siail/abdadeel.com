import { slugifyStr } from "@utils/slugify";
import Datetime from "./Datetime";
import type { CollectionEntry } from "astro:content";

export interface Props {
  href?: string;
  frontmatter: CollectionEntry<"blog">["data"];
  secHeading?: boolean;
}

export default function Card({ href, frontmatter, secHeading = true }: Props) {
  const { title, pubDatetime, modDatetime, description, tags } = frontmatter;

  const headingProps = {
    style: { viewTransitionName: slugifyStr(title) },
    className:
      "font-display text-xl font-semibold leading-snug tracking-tight text-skin-base transition-colors duration-150 group-hover:text-skin-accent sm:text-[1.35rem]",
  };

  return (
    <li className="border-b border-skin-line py-6 first:pt-2 last:border-b-0">
      <article className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:items-baseline sm:gap-8">
        <Datetime
          pubDatetime={pubDatetime}
          modDatetime={modDatetime}
          className="pt-0.5"
        />

        <div className="min-w-0">
          <a href={href} className="group inline-block">
            {secHeading ? (
              <h2 {...headingProps}>{title}</h2>
            ) : (
              <h3 {...headingProps}>{title}</h3>
            )}
          </a>

          <p className="mt-2 max-w-[65ch] text-[0.96875rem] leading-relaxed text-skin-muted">
            {description}
          </p>

          {tags && tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.slice(0, 4).map(tag => (
                <a
                  key={tag}
                  href={`/tags/${slugifyStr(tag)}`}
                  className="rounded-md bg-skin-surface px-2 py-0.5 text-xs font-medium text-skin-muted transition-colors duration-150 hover:text-skin-accent"
                >
                  {slugifyStr(tag)}
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </li>
  );
}
