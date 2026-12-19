// import { auth } from "@/lib/auth";

const RegsterPage = () => {
  const registerEmailAction = async (formData: FormData) => {};
  return (
    <main>
      <h1>Register Page</h1>
      <div className="flex flex-col items-center">
        <form action="">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend">Login</legend>

            <label className="label">Email</label>
            <input type="email" className="input" placeholder="Email" />

            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" />

            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </form>
      </div>
    </main>
  );
};

export default RegsterPage;
