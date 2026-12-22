import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export async function requireAdmin() {
  const admin = await getSession();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}
