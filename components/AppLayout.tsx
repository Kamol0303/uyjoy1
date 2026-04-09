import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useAuthStore, getRoleLabel } from "@/store/authStore";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export function AppLayout({ children }: { children: ReactNode }) {
  const { user } = useAuthStore();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b bg-card px-4 shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <div className="h-6 w-px bg-border" />
              <span className="text-sm text-muted-foreground">
                {user ? user.ism : ""}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <LanguageSwitch />
              <div className="flex items-center gap-2">
                {user?.role === "hokim" ? (
                  <img 
                    src="/assets/hokim-avatar.png" 
                    alt={user?.ism || "User"}
                    className="w-10 h-12 rounded-full object-cover border-2 border-primary/20"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                    {user?.ism.charAt(0)}
                  </div>
                )}
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
