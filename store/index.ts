import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import walletReducer, { addWallet, deleteWallet } from "./walletSlice";
import { saveWallets } from "../utils/storage";

const listener = createListenerMiddleware();
listener.startListening({
  actionCreator: addWallet,
  effect: (_, api) => {
    const state = api.getState() as RootState;
    saveWallets(state.wallet.wallets);
  },
});
listener.startListening({
  actionCreator: deleteWallet,
  effect: (_, api) => {
    const state = api.getState() as RootState;
    saveWallets(state.wallet.wallets);
  },
});

export const store = configureStore({
  reducer: { wallet: walletReducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listener.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
