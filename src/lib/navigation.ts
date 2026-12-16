export const portfolioPages = [
  {
    "href": "/",
    "label": "Home",
    "description": "Lifting heavy & living intentionally. Fitness, mindset, and a life built on purpose, by Sierra Lee in San Diego."
  },
  {
    "href": "/links",
    "label": "Links",
    "description": "Find Sierra Lee around the internet."
  },
  {
    "href": "/my-story",
    "label": "My Story",
    "description": "About Sierra Lee."
  },
  {
    "href": "/dev-work",
    "label": "Dev Work",
    "description": "Sierra Lee’s work in software engineering."
  }
] as const;

export function withBase(href: string, base: string): string {
  return base.replace(/\/$/, '') + href;
}
