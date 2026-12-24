import Fuse from "fuse.js";
import { useEffect, useRef, useState, useMemo } from "react";
import Card from "@components/Card";
import type { CollectionEntry } from "astro:content";

export type SearchItem = {
  title: string;
  description: string;
  data: CollectionEntry<"blog">["data"];
  slug: string;
};

interface Props {
  searchList: SearchItem[];
}

interface SearchResult {
  item: SearchItem;
  refIndex: number;
}

const SUGGESTED_QUERIES = [
  "python",
  "typescript",
  "react",
  "golang",
  "django",
  "elixir",
];

export default function SearchBar({ searchList }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputVal, setInputVal] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[] | null>(
    null
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputVal(e.currentTarget.value);
  };

  const fuse = useMemo(
    () =>
      new Fuse(searchList, {
        keys: ["title", "description", "data.tags"],
        includeMatches: true,
        minMatchCharLength: 2,
        threshold: 0.45,
      }),
    [searchList]
  );

  useEffect(() => {
    const searchUrl = new URLSearchParams(window.location.search);
    const searchStr = searchUrl.get("q");
    if (searchStr) setInputVal(searchStr);

    setTimeout(function () {
      if (inputRef.current) {
        inputRef.current.selectionStart = inputRef.current.selectionEnd =
          searchStr?.length || 0;
      }
    }, 50);
  }, []);

  useEffect(() => {
    const trimmed = inputVal.trim();
    const inputResult = trimmed.length > 1 ? fuse.search(trimmed) : [];
    setSearchResults(inputResult);

    if (trimmed.length > 0) {
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.set("q", inputVal);
      const newRelativePathQuery =
        window.location.pathname + "?" + searchParams.toString();
      history.replaceState(history.state, "", newRelativePathQuery);
    } else {
      history.replaceState(history.state, "", window.location.pathname);
    }
  }, [inputVal, fuse]);

  const query = inputVal.trim();
  const hasQuery = query.length > 1;
  const resultCount = searchResults?.length ?? 0;

  return (
    <div>
      <div className="relative">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 text-muted-foreground"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          className="block h-11 w-full rounded-lg border border-input bg-background pr-16 pl-10 text-base placeholder:text-muted-foreground focus-visible:rounded-lg focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          placeholder="Title, topic or technology"
          aria-label="Search articles"
          type="search"
          name="search"
          value={inputVal}
          onChange={handleChange}
          autoComplete="off"
          autoFocus
          ref={inputRef}
        />
        {inputVal.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setInputVal("");
              inputRef.current?.focus();
            }}
            className="absolute inset-y-0 right-0 px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Clear
          </button>
        )}
      </div>

      {!hasQuery && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Suggestions">
          {SUGGESTED_QUERIES.map(term => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setInputVal(term);
                inputRef.current?.focus();
              }}
              className="button-outline"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      <p
        role="status"
        className="mt-6 text-sm text-muted-foreground empty:hidden"
      >
        {hasQuery &&
          (resultCount === 0
            ? `No articles match "${query}". Try a broader term like JavaScript, Django or Go.`
            : `${resultCount} ${resultCount === 1 ? "article matches" : "articles match"} "${query}"`)}
      </p>

      {hasQuery && resultCount > 0 && (
        <ul className="mt-3 space-y-1">
          {searchResults?.map(({ item, refIndex }) => (
            <Card
              href={`/posts/${item.slug}/`}
              frontmatter={item.data}
              key={`${refIndex}-${item.slug}`}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
