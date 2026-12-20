import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import AppShell from "@/components/santa/AppShell";
import { useDemoState } from "@/lib/demo/useDemo";

export const Route = createFileRoute("/_app")({
  ssr: false,
  component: AppLayout,
});

function AppLayout() {
  const state = useDemoState();

  if (!state.sessionUserId) {
    return <Navigate to="/login" search={{ next: "/dashboard" }} replace />;
  }

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}