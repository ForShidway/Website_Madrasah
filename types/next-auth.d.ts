// types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  /**
   * Extend Session supaya bisa akses session.user.id & session.user.role
   */
  interface Session {
    user: {
      id: string;        // ← Selalu string (best practice NextAuth)
      role: string;
      email: string;
      name?: string | null;
    } & DefaultSession["user"];
  }

  /**
   * Extend User yang dikembalikan dari adapter / authorize
   */
  interface User {
    id: string;        // ← Wajib string (PrismaAdapter return string)
    role?: string;     // ← Optional, baru Google user belum punya
  }
}

declare module "next-auth/jwt" {
  /**
   * Extend JWT token
   */
  interface JWT {
    id: string;        // ← Selalu string
    role?: string;     // ← Bisa undefined saat pertama login Google
  }
}