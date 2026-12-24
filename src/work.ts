export interface WorkArea {
  title: string;
  summary: string;
  detail: string;
  stack: string[];
}

export interface Project {
  name: string;
  href: string;
  summary: string;
  stack: string[];
}

export const WORK_AREAS: WorkArea[] = [
  {
    title: "Interfaces for live operators",
    summary:
      "The browser app operators use to fill in a graphic and take it on and off air during a show.",
    detail:
      "I work on the playlist, the form builder and the component library they share. People use this under time pressure, so everything has to work from the keyboard, a wrong click has to be undoable, and an error has to say which graphic it belongs to.",
    stack: ["TypeScript", "React"],
  },
  {
    title: "An HTML graphics server and renderer",
    summary:
      "A server that takes playout commands and a renderer that runs graphics built to the EBU's open OGraf specification.",
    detail:
      "Each layer has its own command queue, so a fast series of clicks ends in the state the operator asked for. When a renderer reloads, the server puts back what was on air without playing the entrance animation again.",
    stack: ["Rust", "TypeScript", "WebSockets"],
  },
  {
    title: "Services that read other people's APIs",
    summary:
      "A backend that polls HTTP sources and feeds the results into graphics.",
    detail:
      "Most of the work is in what happens when a source is slow, rate limited or down. Polling backs off, one failing source doesn't hold up the others, and the user is told which one it is.",
    stack: ["Rust", "Tokio"],
  },
  {
    title: "Tests and build pipelines",
    summary:
      "End-to-end tests that follow what a user does, and the CI they run on.",
    detail:
      "I moved build and test jobs from Windows machines to Linux containers, and wrote end-to-end suites that click through the product the way an operator would.",
    stack: ["Playwright", "Cypress", "Vitest", "CircleCI"],
  },
];

export const PROJECTS: Project[] = [
  {
    name: "slane",
    href: "https://github.com/siail/slane",
    summary:
      "One folder per feature, with a git worktree for every repo it touches. A CLI and a VS Code extension.",
    stack: ["TypeScript", "Bun"],
  },
  {
    name: "textcon",
    href: "https://github.com/siail/textcon",
    summary:
      "State management on top of React context, with selectors so components re-render only for what they read.",
    stack: ["TypeScript", "React"],
  },
  {
    name: "next-auth-http-adapter",
    href: "https://github.com/siail/next-auth-http-adapter",
    summary:
      "Lets next-auth use any HTTP API as its database, so your own backend stays the source of truth.",
    stack: ["TypeScript", "Next.js"],
  },
  {
    name: "safe-dispatcher",
    href: "https://github.com/siail/safe-dispatcher",
    summary: "A small, fully typed event emitter with no dependencies.",
    stack: ["TypeScript"],
  },
  {
    name: "fast-vote",
    href: "https://github.com/siail/fast-vote",
    summary: "A real-time voting app.",
    stack: ["FastAPI", "TypeScript"],
  },
  {
    name: "fcc-fastapi-jwt",
    href: "https://github.com/siail/fcc-fastapi-jwt",
    summary:
      "The code behind my freeCodeCamp article on JWT authentication in FastAPI.",
    stack: ["Python", "FastAPI"],
  },
];
