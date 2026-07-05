"use client";

import { Sidebar } from "./sidebar";

export function DashboardShell({
  children,
  username,
}: {
  children: React.ReactNode;
  username?: string;
}) {
  return (
    <div className="flex h-screen">
      <Sidebar username={username} />
      <main className="flex-1 overflow-y-auto bg-slate-50 p-8">{children}</main>
    </div>
  );
}
