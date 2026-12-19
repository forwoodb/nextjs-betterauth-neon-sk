import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }
  console.log(session);

  return (
    <div className="flex flex-col items-center">
      <h1>Dashboard</h1>
      <form action="">
        <button className="btn">Subscribe to Pro</button>
      </form>
    </div>
  );
};

export default DashboardPage;
