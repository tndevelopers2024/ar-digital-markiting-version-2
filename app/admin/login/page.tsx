import { redirect } from "next/navigation";
import { Login } from "@/components/admin/Login";
import { isEditor } from "@/lib/cms/auth";
export default async function LoginPage() {
  if (await isEditor()) redirect("/admin");
  return <Login />;
}
