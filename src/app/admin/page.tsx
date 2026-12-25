import { connection } from "next/server";
import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

// A simpler fix is the admin plugin's API
// (auth.api.removeUser, auth.api.setRole,
// auth.api.adminUpdateUser),
// which does the permission check for you.
// It also stops you from going around Better Auth with raw SQL.

export const instant = false;

export default async function Admin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/dashboard");
  }

  await connection();
  const { rows: users } = await pool.query(`SELECT * FROM "user"`);

  const deleteUserAction = async (id: string) => {
    "use server";
    if (!session) {
      redirect("/login");
    }

    if (session.user.role !== "admin") {
      redirect("/dashboard");
    }
    await pool.query(`DELETE FROM "user" WHERE id=$1`, [id]);

    revalidatePath(`/admin`);
  };

  return (
    <main>
      <h2 className="flex flex-col items-center">Users</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <Link href={`/admin/edit/${user.id}`} className="btn">
                    Edit
                  </Link>
                </td>
                <td>
                  <form action={deleteUserAction.bind(null, user.id)}>
                    <button className="btn">Delete</button>
                  </form>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}
