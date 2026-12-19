"use server";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export const registerEmailAction = async (
  prevState: { message: string },
  formData: FormData,
) => {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });
  } catch (error) {
    const err = error as Error;
    return { message: err.message };
  }

  redirect("/dashboard");
};

export const loginEmailAction = async (
  prevState: { message: string },
  formData: FormData,
) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
      },
    });
  } catch (error) {
    const err = error as Error;
    return { message: err.message };
  }

  redirect("/dashboard");
};

export const loginGoogleAction = async () => {
  // "use server";
  // await connectDb();

  const response = await auth.api.signInSocial({
    body: {
      provider: "google",
    },
  });

  redirect(response.url!);
};
