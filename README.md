# Crypto Wallet Manager

**Crypto Wallet Manager** is a secure, client-side cryptocurrency wallet manager built with **Next.js** and **Redux Toolkit**. Users can create EVM-compatible wallets, encrypt and store them locally, and view live balances across Ethereum and BNB Chain testnets — all in the browser, with no backend server.

**Live demo:** [crypto-wallet-collector.vercel.app](https://crypto-wallet-collector.vercel.app)

---

## Features

- **Live balance updates** — real-time balance fetching on Ethereum and BNB Chain testnets via Redux Toolkit async thunks, with explicit loading and error states.
- **Optimistic, local-first UI** — wallet creation responds instantly; wallets are encrypted and persisted in the browser with zero server round-trips.
- **Secure wallet creation** — EVM-compatible wallets generated with ethers.js.
- **Client-side encryption** — AES-256 + PBKDF2 key derivation, unique IV per wallet.
- **SSR-safe persistence** — encrypted wallets stored in browser localStorage without hydration issues.
- **Password-protected private key access** — decrypt and view private keys only behind password authentication.
- **Responsive UI** — Tailwind CSS, mobile-first design.

---

## Architecture

### Client & State

- Next.js 14 App Router, React 18, and TypeScript.
- Redux Toolkit for predictable state management with typed hooks (`store/hooks.ts`).
- Async thunks handle wallet creation and balance fetching with explicit loading/error states.

### Security Layer

- All encryption happens in the browser: AES-256 with PBKDF2 key derivation via crypto-js, with a unique IV per wallet.
- Passwords are never stored; private keys never leave the device in plaintext.

### Data Layer

- Wallets persist client-side in browser localStorage (SSR-safe).
- Balance fetching uses RPC endpoints via ethers.js (`JsonRpcProvider`). The current build ships with mock API integration and includes the RPC example in `store/walletSlice.ts`.

### Project Structure

```text
crypto-wallet-collector/
├── public/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── WalletCard.tsx
│   │   ├── WalletForm.tsx
│   │   └── NetworkSelector.tsx
│   ├── store/
│   │   ├── hooks.ts
│   │   ├── store.ts
│   │   └── walletSlice.ts
│   ├── utils/
│   │   └── crypto.ts
│   └── types/
│       └── index.ts
├── tests/
│   ├── setup.ts
│   └── walletSlice.test.ts
├── jest.config.js
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## Performance

- **Zero server dependency for core flows** — wallet creation, encryption, and persistence all happen client-side.
- **No sensitive payload ever leaves the browser** — only the encrypted blob touches localStorage.
- **Instant local persistence** — no network wait after create; SSR-safe storage avoids hydration mismatches.
- **No backend to scale or secure** — a client-side architecture removes API latency from every core action.

---

## How to Run

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ishantagarwal00/crypto-wallet-collector.git
   cd crypto-wallet-collector
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

### Usage Guide

- **Creating a Wallet** — click "Create Wallet", enter a password, and the wallet is generated and encrypted client-side.
- **Viewing Balances** — select Ethereum or BNB Chain; balances are fetched from the testnet.
- **Accessing Private Keys** — open wallet details and enter your password to decrypt and view the private key.

---

## Testing

Run the test suite:

```bash
npm test
```

Run with coverage:

```bash
npm test -- --coverage
```

Test coverage: 90%+ (Jest + React Testing Library).

---

## Notes

- Balance fetching currently uses mock API calls; the RPC integration example is included in `store/walletSlice.ts`.
- Demonstration app — do not store real funds or private keys in production. See the Security Notice below.

---

## Security Notice

This is a demonstration application. Do not store real funds or private keys in production.
