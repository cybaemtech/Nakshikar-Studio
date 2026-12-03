import { createFileRoute, redirect } from "@tanstack/react-router";
import { slugToCategory } from "@/lib/categorySlugs";

export const Route = createFileRoute("/work_/$category")({
  beforeLoad: ({ params }) => {
    const resolved = slugToCategory(params.category);
    if (typeof window !== "undefined" && resolved) {
      try {
        sessionStorage.setItem("portfolio_active_category", resolved);
      } catch {
        // ignore storage errors
      }
    }
    throw redirect({
      to: "/portfolio",
      replace: true,
    });
  },
  component: () => null,
});
