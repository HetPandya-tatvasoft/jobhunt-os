import { redirect } from "next/navigation";
import { getSession } from "../lib/session";
import LogoutButton from "../_components/auth/logout-button";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <p>User: {session.sub}</p>

      <LogoutButton />
    </main>
  );
}
