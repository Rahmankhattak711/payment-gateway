"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const amount = searchParams.get("amount");

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10 text-center border border-gray-100">
      <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
        <svg className="h-8 w-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
        Payment Successful!
      </h1>

      <p className="text-gray-500 text-sm mt-2">
        Thank you for your purchase. Your transaction was processed securely.
      </p>

      {amount && (
        <div className="my-6 p-4 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center text-sm">
          <span className="text-gray-500 font-medium">Amount Paid</span>
          <span className="text-gray-900 font-bold text-base">
            ${parseFloat(amount).toFixed(2)}
          </span>
        </div>
      )}

      <div className="space-y-3">
        <Link
          href="/"
          className="block w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3 px-4 rounded-xl transition duration-200 shadow-sm"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Suspense fallback={
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center animate-pulse">
          <div className="mx-auto h-16 w-16 rounded-full bg-gray-200 mb-6"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </main>
  );
}
