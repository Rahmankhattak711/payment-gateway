"use client";
import { convertToSubcurrecy } from "@/lib/convertToSubcurrecy";
import CheckoutPage from "@/components/CheckoutPage";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
  throw new Error("NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined");
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

export default function Home() {
  const amount = 99.99;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-8 md:p-12 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-white/20 text-white text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-6">
              Secure Checkout
            </span>
            <p className="text-indigo-200 text-sm font-medium">Payment Requested</p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2">
              ${amount.toFixed(2)}
            </h1>
          </div>

          <div className="mt-12 md:mt-0 border-t border-white/20 pt-6">
            <div className="flex items-center gap-3 text-sm text-indigo-100">
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Guaranteed safe & secure checkout via Stripe.</span>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800">Payment Details</h2>
            <p className="text-sm text-gray-500 mt-1">Complete your transaction below.</p>
          </div>

          <Elements
            stripe={stripePromise}
            options={{
              mode: "payment",
              amount: convertToSubcurrecy(amount),
              currency: "usd",
            }}
          >
            <CheckoutPage amount={amount} />
          </Elements>
        </div>

      </div>
    </main>
  );
}
