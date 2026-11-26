"use server";

import { redirect } from "next/navigation";
import {
  checkPassword,
  createSession,
  destroySession,
  isAdminConfigured,
} from "@/lib/auth";

export type LoginState = { error: string } | undefined;

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return {
      error:
        "Админ нууц үг тохируулаагүй байна. ADMIN_PASSWORD орчны хувьсагчийг тохируулаад дахин оролдоно уу.",
    };
  }
  const password = String(formData.get("password") ?? "");
  // Таах оролдлогыг удаашруулна.
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (!checkPassword(password)) {
    return { error: "Нууц үг буруу байна. Дахин оролдоно уу." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
