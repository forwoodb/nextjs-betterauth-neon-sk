import { Suspense } from "react";
import { connection } from "next/server";
import { pool } from "@/lib/db";

// async function DbVersion() {
//   await connection();
//   const client = await pool.connect();
//   try {
//     const { rows } = await client.query("SELECT version()");
//     return <p>PostgreSQL Version: {rows[0].version}</p>;
//   } finally {
//     client.release();
//   }
// }

async function UsersTable() {
  await connection();
  const client = await pool.connect();
  const { rows: users } = await client.query(`SELECT * FROM "user"`);

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => {
          return (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button>Edit</button>
              </td>
              <td>
                <button>Delete</button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default async function Admin() {
  return (
    <main>
      <h2 className="flex flex-col items-center">Users</h2>
      <Suspense fallback={<p>Loading users...</p>}>
        <UsersTable />
      </Suspense>
      {/* <Suspense fallback={<p>Loading...</p>}>
        <DbVersion />
      </Suspense> */}
    </main>
  );
}
