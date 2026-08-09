import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/PortalShell";

export const Route = createFileRoute("/portal")({
  component: PortalLayout,
});

function PortalLayout() {
  return (
    <PortalShell>
      <Outlet />
    </PortalShell>
  );
}
