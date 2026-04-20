import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { AIMentor } from "@/components/AIMentor";

export const Route = createFileRoute("/practice")({
  component: PracticeLayout,
});

function PracticeLayout() {
  return (
    <DashboardShell>
      <Outlet />
      <AIMentor />
    </DashboardShell>
  );
}
