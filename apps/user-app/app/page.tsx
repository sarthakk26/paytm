"use client";
import { useBalance } from "@repo/store";

export default function Page() {
  const balance = useBalance();

  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome to Jotai Store Example 💰</h1>
      <p>Current balance: {balance}</p>
    </div>
  );
}
