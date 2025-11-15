// // app/api/auth/[...nextauth]/route.ts
// import NextAuth, { NextAuthOptions } from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import GoogleProvider from "next-auth/providers/google";
// import { PrismaAdapter } from "@next-auth/prisma-adapter";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();
// import bcrypt from "bcryptjs";

// export const authOptions: NextAuthOptions = {
//   adapter: PrismaAdapter(prisma),
  
//   providers: [
//     // ===== LOGIN EMAIL/PASSWORD =====
//     CredentialsProvider({
//       name: "credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" }
//       },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) {
//           throw new Error("Email dan password harus diisi!");
//         }

//         // Cari user di database
//         const user = await prisma.user.findUnique({
//           where: { email: credentials.email }
//         });

//         if (!user || !user.password) {
//           throw new Error("Email atau password salah!");
//         }

//         // Cek password
//         const isPasswordValid = await bcrypt.compare(
//           credentials.password,
//           user.password
//         );

//         if (!isPasswordValid) {
//           throw new Error("Email atau password salah!");
//         }

//         return {
//           id: user.id.toString(),
//           email: user.email,
//           name: user.name,
//           role: user.role,
//         };
//       }
//     }),

//     // ===== LOGIN GOOGLE =====
//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),
//   ],

//   // ===== HALAMAN =====
//   pages: {
//     signIn: "/login",
//     error: "/login",
//   },

//   // ===== SESI =====
//   session: {
//     strategy: "jwt",
//     maxAge: 30 * 24 * 60 * 60, // 30 hari
//   },

//   // ===== CALLBACKS =====
//   callbacks: {
//     // Callback saat JWT dibuat
//     async jwt({ token, user, account }) {
//       if (user) {
//         token.id = user.id;
//         token.role = user.role;
//       }

//       // Jika login dengan Google, set role default
//       if (account?.provider === "google") {
//         const dbUser = await prisma.user.findUnique({
//           where: { email: token.email! }
//         });
        
//         if (dbUser) {
//           token.role = dbUser.role;
//           token.id = dbUser.id.toString();
//         }
//       }

//       return token;
//     },

//     // Callback saat session dibuat
//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as string;
//       }
//       return session;
//     },

//     // Callback setelah sign in berhasil
//     async signIn({ user, account, profile }) {
//       // Jika login dengan Google
//       if (account?.provider === "google") {
//         const existingUser = await prisma.user.findUnique({
//           where: { email: user.email! }
//         });

//         // Jika user baru, set role default CALONSISWA
//         if (!existingUser) {
//           await prisma.user.create({
//             data: {
//               email: user.email!,
//               name: user.name!,
//               role: "CALONSISWA",
//             }
//           });
//         }
//       }

//       return true;
//     }
//   },

//   // ===== EVENTS =====
//   events: {
//     async signIn(message) {
//       console.log("✅ User berhasil login:", message.user.email);
//     },
//     async signOut(message) {
//       console.log("👋 User logout");
//     },
//   },

//   // ===== DEBUG MODE (PRODUCTION: false) =====
//   debug: process.env.NODE_ENV === "development",
// };

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

// app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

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

        // ✅ Return dengan id sebagai number (sesuai Prisma)
        return {
          id: user.id,              // ← Keep as number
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
        // ✅ Simpan sebagai number
        token.id = typeof user.id === 'string' ? parseInt(user.id) : user.id;
        token.role = user.role || 'CALONSISWA';
      }

      // Jika login dengan Google, set role dari database
      if (account?.provider === "google" && token.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email }
        });
        
        if (dbUser) {
          token.role = dbUser.role;
          token.id = dbUser.id;  // ✅ Simpan sebagai number
        }
      }

      return token;
    },

    // Callback saat session dibuat
    async session({ session, token }) {
      if (session.user) {
        // ✅ Cast ke number
        session.user.id = token.id as number;
        session.user.role = token.role as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      return session;
    },

    // Callback setelah sign in berhasil
    async signIn({ user, account }) {
      // Jika login dengan Google
      if (account?.provider === "google" && user.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email }
        });

        // Jika user baru, buat dengan role default CALONSISWA
        if (!existingUser) {
          const newUser = await prisma.user.create({
            data: {
              email: user.email,
              name: user.name || 'User',
              role: "CALONSISWA",
              emailVerified: new Date(), // Mark as verified for Google users
            }
          });
          
          // Update user object dengan data baru
          user.id = newUser.id.toString(); // PrismaAdapter expects string
          user.role = newUser.role;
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
    async signOut() {
      console.log("👋 User logout");
    },
  },

  // ===== DEBUG MODE (PRODUCTION: false) =====
  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };