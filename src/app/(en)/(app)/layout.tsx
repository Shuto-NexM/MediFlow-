import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MediflowStoreProvider } from "@/features/mediflow/mediflow-store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <MediflowStoreProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </MediflowStoreProvider>
  );
}
