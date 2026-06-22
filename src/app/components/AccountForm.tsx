// app/components/ProductForm.tsx
"use client";

import { useActionState } from "react";
import { createAccountAction } from "../accounts/actions";

export default function AccountForm() {
  // state will mirror what your server action returns
  const [state, formAction, isPending] = useActionState(
    createAccountAction,
    null,
  );

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-5">
        Create New Product
      </h2>

      <form action={formAction} className="space-y-4">
        {/* Slug Field */}
        <div>
          <label
            htmlFor="slug"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Product Slug
          </label>
          <input
            type="text"
            id="slug"
            name="slug"
            required
            placeholder="e.g., awesome-gadget"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-slate-900"
          />
        </div>

        {/* Description Field */}
        <div>
          <label
            htmlFor="desc"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Description
          </label>
          <textarea
            id="desc"
            name="desc"
            rows={4}
            placeholder="Describe your product (optional)..."
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-slate-900"
          />
        </div>

        {/* Feedback Messages based on your action's response structure */}
        {state?.success && (
          <p className="text-sm text-green-600 font-medium">
            Product created successfully! (ID: {state.data?.id || "Success"})
          </p>
        )}

        {state?.success === false && (
          <p className="text-sm text-red-600 font-medium">
            {state.error || "An error occurred."}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
