import { createFileRoute } from "@tanstack/react-router";
import { LocalAuthNotice } from "@/components/auth/LocalAuthNotice";

export const Route = createFileRoute("/mfa")({
  ssr: false,
  component: LocalAuthNotice,
});