import { signOut } from '@/lib/auth';

export default function DashboardRoute() {
  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p>Welcome to the dashboard!</p>
      <button onClick={() => signOut()}>sign out</button>
    </div>
  );
}
