import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { AIMentor } from "@/components/AIMentor";

export const Route = createFileRoute("/preparation")({
  component: PreparationLayout,
});

function PreparationLayout() {
  return (
    <DashboardShell>
      <Outlet />
      <AIMentor />
    </DashboardShell>
  );
}
