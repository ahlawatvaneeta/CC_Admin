import { redirect } from "next/navigation";

export default function AdminIndex() {
  // Visiting "/admin" directly should land on the login first
  redirect("/admin/login");
}
