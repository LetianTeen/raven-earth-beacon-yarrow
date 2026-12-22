import { createFileRoute } from "@tanstack/react-router";
import { VoltaPage } from "@/components/volta/page";

export const Route = createFileRoute("/")({
  component: VoltaPage,
});
