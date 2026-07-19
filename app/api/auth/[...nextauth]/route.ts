import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "@/lib/db/connect";
import { User } from "@/lib/db/models";

// For demo purposes, we'll use a mock user database
// In a real app, you would query your actual user database

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Add logic here to look up the user from the credentials
        // For demo, we'll mock a user if credentials match
        const { email, password } = credentials as {
          email: string;
          password: string;
        };

        // Mock user check - replace with actual database lookup
        if (email === "user@example.com" && password === "password") {
          return {
            id: "1",
            name: "Test User",
            email: "user@example.com",
            role: "user"
          };
        }

        // If we had a real database, we would do:
        // const user = await User.findByEmail(email);
        // if (user && await bcrypt.compare(password, user.password)) {
        //   return { id: user.id, name: user.name, email: user.email, role: user.role };
        // }

        return null; // Return null if user credentials are invalid
      }
    })
  ],
  pages: {
    signIn: '/auth/login',
    signOut: '/auth/login',
    error: '/auth/login', // Error code passed in query string as ?error=
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
        session.user.role = token.role as string;
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET, // Make sure to set this in .env
  session: {
    strategy: "jwt"
  }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };