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

  const subscriptions = await auth.api.listActiveSubscriptions({
    headers: await headers(),
  });

  const subscribeAction = async () => {
    "use server";

    try {
      const result = await auth.api.upgradeSubscription({
        headers: await headers(),
        body: {
          plan: "pro",
          successUrl: `http://localhost:3000/dashboard/success`,
        },
      });
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h1>Dashboard</h1>
      {subscriptions ? (
        <p>Cancel</p>
      ) : (
        <form action={subscribeAction}>
          <button className="btn">Subscribe to Pro</button>
        </form>
      )}
    </div>
  );
};

export default DashboardPage;
