// src/lib/auth.ts
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ===== GET CURRENT USER (SERVER SIDE) =====
export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user;
}

// ===== CHECK IF USER IS ADMIN =====
export async function isAdmin() {
  const user = await getCurrentUser();
  return user?.role === "ADMIN" || user?.role === "PANITIAPPDB";
}

// ===== CHECK IF USER IS CALONSISWA =====
export async function isCalonSiswa() {
  const user = await getCurrentUser();
  return user?.role === "CALONSISWA";
}