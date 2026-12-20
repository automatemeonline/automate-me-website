import { createFileRoute, redirect } from "@tanstack/react-router";

/** The Nexus program page moved to /nexus — keep the old URL working. */
export const Route = createFileRoute("/technology")({
  beforeLoad: () => {
    throw redirect({ to: "/nexus", statusCode: 301 });
  },
});
