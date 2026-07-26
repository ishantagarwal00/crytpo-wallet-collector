import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { JsonRpcProvider } from "ethers";
import { createWallet } from "../utils/wallet";
import { encryptPrivateKey } from "../utils/crypto";
import { loadWallets } from "../utils/storage";
import { EncryptedWallet, Balance } from "../types/wallet";

const getProviders = () => ({
  eth: new JsonRpcProvider("https://ethereum-rpc.publicnode.com"),
  bnb: new JsonRpcProvider("https://bsc-rpc.publicnode.com"),
});

export interface WalletState {
  wallets: EncryptedWallet[];
  balances: Record<string, Balance>;
  loading: boolean;
  fetching: boolean;
  error: string | null;
}

const initialState: WalletState = {
  wallets: [],
  balances: {},
  loading: false,
  fetching: false,
  error: null,
};

export const loadWalletsFromStorage = createAsyncThunk(
  "wallet/loadFromStorage",
  async () => loadWallets()
);

export const fetchBalances = createAsyncThunk(
  "wallet/fetchBalances",
  async (addresses: string[]) => {
    const results: Record<string, Balance> = {};
    const { eth: ethProv, bnb: bnbProv } = getProviders();
    const batch = addresses.map(async (address) => {
      try {
        const [eth, bnb] = await Promise.all([
          ethProv.getBalance(address),
          bnbProv.getBalance(address),
        ]);
        results[address] = {
          eth: parseFloat(eth.toString()) / 1e18 < 0.0001 ? "<0.0001" : parseFloat(eth.toString()).toFixed(4),
          bnb: parseFloat(bnb.toString()) / 1e18 < 0.0001 ? "<0.0001" : parseFloat(bnb.toString()).toFixed(4),
        };
      } catch {
        results[address] = { eth: "Error", bnb: "Error" };
      }
    });
    await Promise.all(batch);
    return results;
  }
);

const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    addWallet: {
      reducer: (state, action: PayloadAction<EncryptedWallet>) => {
        state.wallets.push(action.payload);
      },
      prepare: (password: string) => {
        const { address, privateKey } = createWallet();
        const { encryptedKey, iv } = encryptPrivateKey(privateKey, password);
        return { payload: { address, encryptedKey, iv } };
      },
    },
    deleteWallet: (state, action: PayloadAction<string>) => {
      state.wallets = state.wallets.filter((w) => w.address !== action.payload);
      delete state.balances[action.payload];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadWalletsFromStorage.fulfilled, (state, action) => {
        state.wallets = action.payload;
        state.loading = false;
      })
      .addCase(loadWalletsFromStorage.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadWalletsFromStorage.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchBalances.pending, (state) => {
        state.fetching = true;
      })
      .addCase(fetchBalances.fulfilled, (state, action) => {
        state.fetching = false;
        Object.assign(state.balances, action.payload);
      })
      .addCase(fetchBalances.rejected, (state, action) => {
        state.fetching = false;
        state.error = action.error.message || "Failed to fetch balances";
      });
  },
});

export const { addWallet, deleteWallet, clearError } = walletSlice.actions;
export default walletSlice.reducer;
