// src/components/ConfirmationModal.tsx
interface Props {
  accountName: string;
  accountNumber: string;
  amount: string;
  narration: string;
  onConfirm: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export default function ConfirmationModal({
  accountName,
  accountNumber,
  amount,
  narration,
  onConfirm,
  onCancel,
  isSubmitting,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-slate-900">Confirm Transfer</h2>
        <p className="mt-1 text-sm text-slate-500">
          Review details before sending money.
        </p>

        <div className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Account Name</span>
            <span className="font-medium text-slate-800">{accountName}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Account Number</span>
            <span className="font-medium text-slate-800">{accountNumber}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Amount</span>
            <span className="font-semibold text-slate-900">₵{amount}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Narration</span>
            <span className="font-medium text-slate-800">
              {narration || "Not provided"}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            disabled={isSubmitting}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-red-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isSubmitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-100 border-t-white" />
            )}
            {isSubmitting ? "Processing..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
