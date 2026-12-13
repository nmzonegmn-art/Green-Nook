import { redirect } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { getLocalSession } from "@/lib/localStore";

export function requireSignedIn({ location }) {
  if (getLocalSession()) return;
  throw redirect({ to: "/", search: { returnTo: location.href } });
}

export function AuthGateError({ error }) {
  return <DefaultCatchBoundary error={error} />;
}
