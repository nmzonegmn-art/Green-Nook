import { createFileRoute } from "@tanstack/react-router";
import { LocalAuthNotice } from "@/components/auth/LocalAuthNotice";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  component: LocalAuthNotice,
});