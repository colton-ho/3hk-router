import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBanner />
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1 p-6 md:p-8 overflow-auto">{children}</div>
      </div>
    </>
  );
}
