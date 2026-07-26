"use client";

import { useState } from "react";
import { useAppDispatch } from "../store/hooks";
import { addWallet } from "../store/walletSlice";

export default function WalletCreator() {
  const dispatch = useAppDispatch();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateWallet = () => {
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setIsCreating(true);
    setError("");
    dispatch(addWallet(password));
    setPassword("");
    setIsCreating(false);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 transition-colors animate-fade-in-up">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
        Create New Wallet
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Encryption Password
          </label>
          <input
            type="password"
            placeholder="Enter a strong password (min 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
            onKeyDown={(e) => e.key === "Enter" && handleCreateWallet()}
            disabled={isCreating}
          />
        </div>

        {error && (
          <div className="text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          onClick={handleCreateWallet}
          disabled={isCreating || password.length === 0}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 active:scale-[0.98]"
        >
          {isCreating ? "Creating..." : "Create Wallet"}
        </button>
      </div>
    </div>
  );
}
