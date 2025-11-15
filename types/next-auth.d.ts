// // types/next-auth.d.ts
// import { DefaultSession, DefaultUser } from "next-auth";
// import { JWT, DefaultJWT } from "next-auth/jwt";

// declare module "next-auth" {
//   interface Session {
//     user: {
//       id: string;
//       role: string;
//     } & DefaultSession["user"];
//   }

//   interface User extends DefaultUser {
//     role: string;
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT extends DefaultJWT {
//     id: string;
//     role: string;
//   }
// }

//types/next-auth.d.ts (atau src/types/next-auth.d.ts)

import { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: number;        // ✅ Ubah dari string ke number
      role: string;
      email: string;
      name: string;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: number | string;  // ✅ Support both (karena PrismaAdapter return string)
    role?: string;        // ✅ Optional karena Google user baru belum punya
    email: string;
    name: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: number;          // ✅ Ubah dari string ke number
    role: string;
  }
}