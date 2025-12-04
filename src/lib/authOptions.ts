// src/lib/authOptions.ts   (atau src/config/authOptions.ts)
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/src/lib/prisma";
import bcrypt from "bcryptjs";
import { getPpdbStatus } from "./ppdb-status";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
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

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user || !user.password) {
          throw new Error("Email atau password salah!");
        }

        // Check if user is CALONSISWA and PPDB is closed
        if (user.role === 'CALONSISWA') {
          const ppdbStatus = await getPpdbStatus();
          if (ppdbStatus === 'DITUTUP') {
            throw new Error("Pendaftaran PPDB telah ditutup. Anda tidak dapat login saat ini.");
          }
        }
        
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
  ],
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id.toString();
        token.role = user.role || "CALONSISWA";
      }
      if (account?.provider === "google" && token.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email }
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.id = dbUser.id.toString();
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        
      }
      return session;
    },
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email }
        });
        if (!existingUser) {
          const newUser = await prisma.user.create({
            data: {
              email: user.email,
              name: user.name || 'User',
              role: "CALONSISWA",
              emailVerified: new Date(),
            }
          });
          user.id = newUser.id.toString();
          user.role = newUser.role;
        }
      }
      return true;
    }
  },
  events: {
    async signIn(message) {
      console.log("User login:", message.user.email);
    },
    async signOut() {
      console.log("User logout");
    },
  },
  debug: process.env.NODE_ENV === "development",
};

// Ekspor handler untuk route.ts
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };