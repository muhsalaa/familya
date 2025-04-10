import { Link } from 'react-router';

import { paths } from '@/config/paths';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-primary text-primary-foreground py-4 px-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </header>
      <Link to={paths.app.assets.getHref()}>Assets</Link>
      <Link to={paths.app.root.getHref()}>Home</Link>
      <main className="flex-1">{children}</main>
    </div>
  );
}
