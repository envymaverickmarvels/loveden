import type { Metadata } from "next";

export const authMetadata: Metadata = {
  title: "Todo App - Auth",
  description: "Authentication pages for Todo App",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-full flex flex-col bg-gray-50 dark:bg-gray-900">
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 sm:px-6 lg:px-8">
        <div className="w-full space-y-8 sm:max-w-md lg:max-w-xl">{children}</div>
      </main>
    </div>
  );
}