'use client';

import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  return (
    <main className="page-wrap">
      <h1 className="page-title">Not taking orders right now</h1>
      <div className="page-sub">[ the shop is closed for now ]</div>
      <button className="cart-empty-btn" onClick={() => router.push('/')}>Back to home →</button>
    </main>
  );
}
