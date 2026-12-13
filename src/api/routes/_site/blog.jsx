import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_site/blog")({
  beforeLoad: () => {
    throw redirect({ to: "/account" });
  },
});
