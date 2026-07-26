"use client";

import { useState, useEffect, useCallback } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { fetchBalances, loadWalletsFromStorage, deleteWallet } from "../store/walletSlice";
import PrivateKeyModal from "./PrivateKeyModal";
import BalanceDisplay from "./BalanceDisplay";
import { EncryptedWallet } from "../types/wallet";

function Skeleton() {
  return (
    <div className="space-y-4">
      {[1, 2].map((i) => (
        <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-4" />
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg mb-3" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WalletList() {
  const wallets = useAppSelector((state) => state.wallet.wallets);
  const balances = useAppSelector((state) => state.wallet.balances);
  const loading = useAppSelector((state) => state.wallet.loading);
  const dispatch = useAppDispatch();
  const [selectedWallet, setSelectedWallet] = useState<EncryptedWallet | null>(null);

  useEffect(() => {
    dispatch(loadWalletsFromStorage());
  }, [dispatch]);

  useEffect(() => {
    if (wallets.length > 0) {
      const addresses = wallets.map((w) => w.address);
      dispatch(fetchBalances(addresses));
    }
  }, [wallets.length, dispatch]);

  const handleDelete = useCallback((address: string) => {
    if (window.confirm("Delete this wallet? This cannot be undone.")) {
      dispatch(deleteWallet(address));
    }
  }, [dispatch]);

  if (loading) return <Skeleton />;

  if (wallets.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 text-center animate-fade-in-up">
        <div className="text-gray-300 dark:text-gray-600 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-200 mb-2">No wallets yet</h3>
        <p className="text-gray-500 dark:text-gray-400">Create your first wallet to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Your Wallets</h2>

      {wallets.map((wallet, index) => (
        <div
          key={wallet.address}
          className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 hover:shadow-md transition-all duration-200 animate-fade-in-up"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Wallet #{index + 1}</span>
            <button
              onClick={() => handleDelete(wallet.address)}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              title="Delete wallet"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-3">
            <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-3 border border-gray-100 dark:border-gray-700">
              <p className="font-mono text-sm break-all text-gray-700 dark:text-gray-300">{wallet.address}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={() => setSelectedWallet(wallet)}
                className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 text-sm active:scale-[0.98]"
              >
                Private Key
              </button>
            </div>
          </div>

          <BalanceDisplay address={wallet.address} balance={balances[wallet.address]} />
        </div>
      ))}

      {selectedWallet && (
        <PrivateKeyModal wallet={selectedWallet} onClose={() => setSelectedWallet(null)} />
      )}
    </div>
  );
}
