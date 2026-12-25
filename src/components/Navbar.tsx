import Link from "next/link";
import AuthButton from "./AuthButton";
import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const Navbar = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link href={"/"}>Home</Link>
            </li>
            <li>
              <Link href={"/dashboard"}>Dashboard</Link>
            </li>
            {/* Uncomment this once admin user(s) is created */}
            {user?.role === "admin" && (
              <li>
                <Link href={"/admin"}>Admin</Link>
              </li>
            )}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">AuthStarter</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/dashboard"}>Dashboard</Link>
          </li>
          {/* Uncomment this once admin user(s) is created */}
          {user?.role === "admin" && (
            <li>
              <Link href={"/admin"}>Admin</Link>
            </li>
          )}
        </ul>
      </div>
      <div className="navbar-end">
        <Suspense>
          <AuthButton />
        </Suspense>
      </div>
    </div>
  );
};

export default Navbar;
