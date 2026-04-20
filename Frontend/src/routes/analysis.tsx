import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { AIMentor } from "@/components/AIMentor";

export const Route = createFileRoute("/analysis")({
  component: AnalysisLayout,
});

function AnalysisLayout() {
  return (
    <DashboardShell>
      <Outlet />
      <AIMentor />
    </DashboardShell>
  );
}
