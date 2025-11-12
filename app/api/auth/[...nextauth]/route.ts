// app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  
  providers: [
    // ===== LOGIN EMAIL/PASSWORD =====
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email dan password harus diisi!");
        }

        // Cari user di database
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user || !user.password) {
          throw new Error("Email atau password salah!");
        }

        // Cek password
        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Email atau password salah!");
        }

        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      }
    }),

    // ===== LOGIN GOOGLE =====
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  // ===== HALAMAN =====
  pages: {
    signIn: "/login",
    error: "/login",
  },

  // ===== SESI =====
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 hari
  },

  // ===== CALLBACKS =====
  callbacks: {
    // Callback saat JWT dibuat
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      // Jika login dengan Google, set role default
      if (account?.provider === "google") {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email! }
        });
        
        if (dbUser) {
          token.role = dbUser.role;
          token.id = dbUser.id.toString();
        }
      }

      return token;
    },

    // Callback saat session dibuat
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },

    // Callback setelah sign in berhasil
    async signIn({ user, account, profile }) {
      // Jika login dengan Google
      if (account?.provider === "google") {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! }
        });

        // Jika user baru, set role default CALONSISWA
        if (!existingUser) {
          await prisma.user.create({
            data: {
              email: user.email!,
              name: user.name!,
              role: "CALONSISWA",
            }
          });
        }
      }

      return true;
    }
  },

  // ===== EVENTS =====
  events: {
    async signIn(message) {
      console.log("✅ User berhasil login:", message.user.email);
    },
    async signOut(message) {
      console.log("👋 User logout");
    },
  },

  // ===== DEBUG MODE (PRODUCTION: false) =====
  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };