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

  const subscriptions = await auth.api.listActiveSubscriptions({
    headers: await headers(),
  });

  const subscription = subscriptions.find((sub) => {
    return sub;
  });
  console.log(subscription);

  const subscribeAction = async () => {
    "use server";

    const result = await auth.api.upgradeSubscription({
      headers: await headers(),
      body: {
        plan: "pro",
        // successUrl: `http://localhost:3000/dashboard/success`,
      },
    });
    // console.log(result);
    redirect(result.url as string);
  };

  const cancelAction = async () => {
    "use server";

    const result = await auth.api.cancelSubscription({
      headers: await headers(),
      body: {
        returnUrl: "/dashboard",
      },
    });

    redirect(result.url);
  };

  return (
    <div className="flex flex-col items-center">
      <h1>Dashboard</h1>
      <p>Hello {session.user.name}</p>
      {/* {subscription?.cancelAt !== null ? (
        <form action={subscribeAction}>
          <button className="btn">Renew Subscription</button>
        </form>
      ) : subscription ? (
        <form action={cancelAction}>
          <button className="btn">Cancel Subscription</button>
        </form>
      ) : (
        <form action={subscribeAction}>
          <button className="btn">Subscribe to Pro</button>
        </form>
      )} */}
      {subscription ? (
        subscription?.cancelAt !== null ? (
          <form action={subscribeAction}>
            <button className="btn">Renew Subscription</button>
          </form>
        ) : (
          <form action={cancelAction}>
            <button className="btn">Cancel Subscription</button>
          </form>
        )
      ) : (
        <form action={subscribeAction}>
          <button className="btn">Subscribe to Pro</button>
        </form>
      )}
    </div>
  );
};

export default DashboardPage;
