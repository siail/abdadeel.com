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
  "javascript",
  "react",
  "golang",
  "django",
  "elixir",
  "shell",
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
      <label className="relative block max-w-2xl">
        <span className="sr-only">Search articles</span>
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-skin-muted">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </span>
        <input
          className="block w-full rounded-xl border border-skin-line-strong bg-skin-elevated py-3.5 pr-16 pl-11 text-base text-skin-base placeholder:text-skin-muted focus:border-skin-accent focus:outline-none"
          placeholder="Search by title, topic, or technology"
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
            className="absolute inset-y-0 right-0 flex items-center px-4 text-sm font-medium text-skin-muted hover:text-skin-base"
          >
            Clear
          </button>
        )}
      </label>

      {!hasQuery && (
        <div className="mt-6">
          <p className="text-sm text-skin-muted">Try searching for a topic:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SUGGESTED_QUERIES.map(term => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setInputVal(term);
                  inputRef.current?.focus();
                }}
                className="rounded-md border border-skin-line bg-skin-surface px-3 py-1.5 text-sm font-medium text-skin-base transition-colors duration-150 hover:border-skin-accent hover:text-skin-accent"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {hasQuery && (
        <div className="mt-8">
          <p className="text-sm text-skin-muted">
            {resultCount === 0
              ? `No articles match "${query}". Try a broader term like JavaScript, Django, or Go.`
              : `${resultCount} ${resultCount === 1 ? "article matches" : "articles match"} "${query}".`}
          </p>

          {resultCount > 0 && (
            <ul className="mt-4 border-t border-skin-line">
              {searchResults?.map(({ item, refIndex }) => (
                <Card
                  href={`/posts/${item.slug}`}
                  frontmatter={item.data}
                  key={`${refIndex}-${item.slug}`}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
