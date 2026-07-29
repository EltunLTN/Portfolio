import { redirect } from "next/navigation";
import { chatGPTSignInPath } from "@/app/chatgpt-auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getOwnerAuthorization } from "@/lib/auth/owner";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authorization = await getOwnerAuthorization();
  if (!authorization.ok) {
    if (authorization.status === 401) {
      redirect(chatGPTSignInPath("/admin"));
    }
    redirect("/admin/login");
  }

  return (
    <main id="main-content" className="admin-shell">
      <AdminSidebar email={authorization.user.email} />
      <div className="admin-main">{children}</div>
    </main>
  );
}
