"use client";
import { useActionState } from "react";
import {
  registerEmailAction,
  loginEmailAction,
  loginGoogleAction,
} from "@/lib/actions";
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
      <p>Or</p>
      <div className="oauth-wrapper p-4">
        <form action={loginGoogleAction}>
          <button className="btn bg-white text-black border-[#e5e5e5]">
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            {mode === "login" ? "Log In" : "Register"} with Google
          </button>
        </form>
      </div>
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
