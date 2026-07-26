"use client";

import { Balance } from "../types/wallet";

export default function BalanceDisplay({
  address,
  balance,
}: {
  address: string;
  balance?: Balance;
}) {
  if (!balance) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 dark:border-gray-600 border-t-gray-600 dark:border-t-gray-400"></div>
        Loading balances...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 transition-colors">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">Ξ</div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500 dark:text-blue-300 uppercase tracking-wide">Ethereum</p>
            <p className="font-semibold text-gray-900 dark:text-white truncate">{balance.eth} ETH</p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 transition-colors">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-yellow-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">B</div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500 dark:text-yellow-300 uppercase tracking-wide">BNB Chain</p>
            <p className="font-semibold text-gray-900 dark:text-white truncate">{balance.bnb} BNB</p>
          </div>
        </div>
      </div>
    </div>
  );
}
