"use client";
import { useActionState } from "react";
import { registerEmailAction } from "@/lib/actions";

const AuthForm = () => {
  const [state, formAction] = useActionState(registerEmailAction, {
    message: "",
  });
  return (
    <div className="flex flex-col items-center">
      <p className="text-red-500">{state.message}</p>
      <form action={formAction}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Login</legend>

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

          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
      </form>
    </div>
  );
};

export default AuthForm;
