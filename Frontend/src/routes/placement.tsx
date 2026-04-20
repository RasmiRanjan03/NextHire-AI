import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { AIMentor } from "@/components/AIMentor";

export const Route = createFileRoute("/placement")({
  component: PlacementLayout,
});

function PlacementLayout() {
  return (
    <DashboardShell>
      <Outlet />
      <AIMentor />
    </DashboardShell>
  );
}
