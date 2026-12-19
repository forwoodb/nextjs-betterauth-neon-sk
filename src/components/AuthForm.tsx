"use client";
import { useActionState } from "react";
import { registerEmailAction, loginEmailAction } from "@/lib/actions";
import Link from "next/link";

const AuthForm = ({ mode }: { mode: "login" | "register" }) => {
  const action = mode === "login" ? loginEmailAction : registerEmailAction;
  const [state, formAction] = useActionState(action, {
    message: "",
  });
  return (
    <div className="flex flex-col items-center">
      <p className="text-red-500">{state.message}</p>
      <form action={formAction}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">
            {mode === "login" ? "Login" : "Register"}
          </legend>

          {mode === "register" && (
            <>
              <label htmlFor="name" className="label">
                Name
              </label>
              <input
                type="name"
                name="name"
                id="name"
                className="input"
                placeholder="Name"
              />
            </>
          )}

          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="input"
            placeholder="Email"
          />

          <label htmlFor="password" className="label">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            className="input"
            placeholder="Password"
          />

          <button className="btn btn-neutral mt-4">
            {mode === "login" ? "Login" : "Register"}
          </button>
        </fieldset>
      </form>
      {mode === "login" ? (
        <p>
          Don&apos;t have an account?{" "}
          <Link href={"/auth/register"}>Register</Link>
        </p>
      ) : (
        <p>
          Already have an account? <Link href={"/auth/login"}>Log In</Link>
        </p>
      )}
    </div>
  );
};

export default AuthForm;
