import type { CollectionEntry } from "astro:content";
import { SITE, SOCIALS } from "@config";

const absolute = (path: string) => new URL(path, SITE.website).href;

const PERSON_ID = absolute("/#person");
const WEBSITE_ID = absolute("/#website");

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.author,
  alternateName: SITE.title,
  url: absolute("/"),
  jobTitle: "Software Engineer",
  sameAs: SOCIALS.filter(({ active }) => active).map(({ href }) => href),
};

const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const homeSchema = () =>
  graph(
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absolute("/"),
      name: SITE.author,
      alternateName: SITE.title,
      description: SITE.desc,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    person
  );

export const aboutSchema = () =>
  graph({
    "@type": "ProfilePage",
    url: absolute("/about/"),
    mainEntity: person,
  });

export const postSchema = (
  { id, data }: CollectionEntry<"blog">,
  image: string
) => {
  const url = absolute(`/posts/${id}/`);

  return graph(
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      headline: data.title,
      description: data.description,
      image,
      datePublished: data.pubDatetime.toISOString(),
      dateModified: (data.modDatetime ?? data.pubDatetime).toISOString(),
      keywords: data.tags,
      inLanguage: "en",
      author: person,
      publisher: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Writing",
          item: absolute("/posts/"),
        },
        { "@type": "ListItem", position: 2, name: data.title },
      ],
    }
  );
};
