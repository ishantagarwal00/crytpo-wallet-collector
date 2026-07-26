"use client";

import { useEffect, useState } from "react";
import WalletCreator from "../components/WalletCreator";
import WalletList from "../components/WalletList";
import ThemeToggle from "./theme-toggle";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") document.documentElement.classList.add("dark");
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto max-w-2xl px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Crypto Wallet Manager
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Create and manage encrypted wallets
            </p>
          </div>
          {mounted && <ThemeToggle />}
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-8">
        <div className="space-y-6">
          <WalletCreator />
          <WalletList />
        </div>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-6 text-center text-sm text-gray-400 dark:text-gray-600">
        Crypto Wallet Manager — Wallets are stored locally and never leave your device.
      </footer>
    </div>
  );
}
