import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

// Reads the session from the current request's cookies.
// Call it at the top of every admin page AND every admin server action:
// server actions are separate POST endpoints, so a check in the page
// that renders the form does not protect the action.
export async function requireAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");
  if (session.user.role !== "admin") redirect("/dashboard");

  return session;
}
