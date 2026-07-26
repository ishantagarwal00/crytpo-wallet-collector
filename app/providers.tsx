"use client";

import { Provider } from "react-redux";
import { store } from "../store";
import { Analytics } from "@vercel/analytics/next";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <Analytics />
    </Provider>
  );
}
