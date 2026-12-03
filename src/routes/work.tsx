import { createFileRoute, redirect } from "@tanstack/react-router";
import { slugToCategory } from "@/lib/categorySlugs";

export const Route = createFileRoute("/work")({
  beforeLoad: ({ location }) => {
    if (location.searchStr) {
      const params = new URLSearchParams(location.searchStr);
      const cat = params.get("category");
      if (cat) {
        const matched = slugToCategory(cat);
        if (typeof window !== "undefined" && matched) {
          try {
            sessionStorage.setItem("portfolio_active_category", matched);
          } catch {
            // ignore storage errors
          }
        }
      }
    }
    throw redirect({
      to: "/portfolio",
      replace: true,
    });
  },
  component: () => null,
});
