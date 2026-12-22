import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-mist/45 px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-line bg-canvas p-8 shadow-sm sm:p-10">
        <p className="text-sm font-medium text-deep">Kodumbu Weavers Cooperative Society</p>
        <h1 className="font-display mt-3 text-3xl font-semibold">Staff sign in</h1>
        <p className="mt-2 text-sm text-muted">
          Sign in to edit the website content, collections, news, and contact details.
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
