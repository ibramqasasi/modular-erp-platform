
import ApiStatus from "./api-status";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-8 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
        Modular ERP Platform
      </h1>

      <p className="text-zinc-600 dark:text-zinc-400">
        Development Environment
      </p>

      <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
          System Status
        </h2>

        <ApiStatus />
      </div>
    </main>
  );
}