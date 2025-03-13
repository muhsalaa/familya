export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-primary text-primary-foreground py-4 px-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
