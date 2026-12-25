import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const AdminLink = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user.role !== "admin") return null;

  return (
    <li>
      <Link href={"/admin"}>Admin</Link>
    </li>
  );
};

export default AdminLink;
