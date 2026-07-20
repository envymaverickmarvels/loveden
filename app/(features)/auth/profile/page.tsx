'use client';

import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user, isAuthenticated, logout, isLoading } = useAuthStore();
  const router = useRouter();

  if (!isAuthenticated) {
    router.push("/auth/login");
    return null; // Redirect handled above
  }

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/auth/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-center text-2xl font-bold">User Profile</h2>

      {!user ? (
        <p className="text-center text-gray-500">Loading user data...</p>
      ) : (
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="h-12 w-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              {user.name?.charAt(0)?.toUpperCase() ?? "U"}
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
              <p className="text-xs text-gray-400">Role: {user.role}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <button
              onClick={handleLogout}
              className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign out
            </button>
          </div>
        </div>
      )}

      {isLoading && (
        <p className="text-center text-gray-500">Loading...</p>
      )}
    </div>
  );
}