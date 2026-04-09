// app/dashboard/layout.tsx
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth();

  // If there is no active session, redirect to the login page
  if (!session?.user) {
    redirect("/api/auth/signin");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-16 items-center border-b px-6">
        <h2 className="text-lg font-semibold">FeedbackBoard Dashboard</h2>
        {/* Add user menu or logout button here */}
      </header>
      <main className="flex-1 p-6 bg-muted/20">
        {children}
      </main>
    </div>
  );
}