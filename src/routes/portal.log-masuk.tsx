import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/portal/log-masuk")({
  component: LogMasukLayout,
});

/** Layout ringkas — halaman anak (index / awam / mahkamah) urus UI sendiri. */
function LogMasukLayout() {
  return (
    <div className="relative min-h-0">
      <Outlet />
    </div>
  );
}
