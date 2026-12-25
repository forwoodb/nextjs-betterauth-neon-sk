import { requireAdmin } from "@/lib/auth-guards";
import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

async function EditUserForm({ params }: { params: Promise<{ id: string }> }) {
  // Check auth before touching the database, so a non-admin can't tell
  // whether a user ID exists (404 vs. redirect).
  await requireAdmin();

  const { id } = await params;
  const { rows } = await pool.query(
    `SELECT id, name, email, role FROM "user" WHERE id = $1`,
    [id],
  );
  const user = rows[0];
  if (!user) notFound();

  const updateUserAction = async (formData: FormData) => {
    "use server";
    await requireAdmin();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const role = formData.get("role") as string;

    // The <select> only offers these two, but a direct POST can send anything.
    if (role !== "user" && role !== "admin") {
      throw new Error("Invalid role");
    }

    await pool.query(
      `UPDATE "user" SET name = $1, email = $2, role = $3, "updatedAt" = NOW() WHERE id = $4`,
      [name, email, role, id],
    );

    revalidatePath("/admin");
    redirect("/admin");
  };

  return (
    <form action={updateUserAction} className="flex flex-col gap-4">
      <label className="floating-label">
        <span>Name</span>
        <input
          type="text"
          name="name"
          defaultValue={user.name}
          placeholder="Name"
          className="input input-md"
          required
        />
      </label>
      <label className="floating-label">
        <span>Email</span>
        <input
          type="email"
          name="email"
          defaultValue={user.email}
          placeholder="mail@site.com"
          className="input input-md"
          required
        />
      </label>
      <label className="floating-label">
        <span>Role</span>
        <select
          name="role"
          defaultValue={user.role ?? "user"}
          className="select select-md"
        >
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
      </label>
      <button type="submit" className="btn btn-primary">
        Save
      </button>
    </form>
  );
}

const EditUserPage = ({ params }: PageProps<"/admin/edit/[id]">) => {
  return (
    <main>
      <div className="flex flex-col items-center">
        <h1>Edit User</h1>
        <Suspense fallback={<p>Loading user...</p>}>
          <EditUserForm params={params} />
        </Suspense>
      </div>
    </main>
  );
};

export default EditUserPage;
