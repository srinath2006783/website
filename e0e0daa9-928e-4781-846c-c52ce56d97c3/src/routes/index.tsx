import { createFileRoute } from "@tanstack/react-router";

import { RehasHome } from "@/components/rehas-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Rehas Technologies | www.rehastech.com",
      },
      {
        name: "description",
        content:
          "Practitioner-led enterprise training in AI, cloud, engineering, and more—designed for teams across India.",
      },
      {
        property: "og:title",
        content: "Rehas Technologies | www.rehastech.com",
      },
      {
        property: "og:description",
        content:
          "Practitioner-led enterprise training in AI, cloud, engineering, and more—designed for teams across India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.rehastech.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.rehastech.com/" }],
  }),
  component: RehasHome,
});
