import { useState, useEffect } from "react";
import ConfirmationModal from "./components/ConfirmationModal";
import { validateAccount, transferMoney } from "./services/api";
import { useDebounce } from "./hooks/useDebounce";
import SuccessScreen from "./components/SuccessScreen";

function App() {
  const [accountNumber, setAccountNumber] = useState("");
  const [bankCode] = useState("FBN");
  const [accountName, setAccountName] = useState("");
  const [amount, setAmount] = useState("");
  const [narration, setNarration] = useState("");
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [reference, setReference] = useState("");

  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const debouncedAccount = useDebounce(accountNumber, 500);

  useEffect(() => {
    const validate = async () => {
      if (debouncedAccount.length !== 10) {
        setIsValidated(false);
        setAccountName("");
        return;
      }

      try {
        setIsValidating(true);
        setError("");
        const res = await validateAccount({
          accountNumber: debouncedAccount,
          bankCode,
        });

        setAccountName(res.accountName);
        setIsValidated(true);
      } catch {
        setError("Account validation failed");
        setIsValidated(false);
        setAccountName("");
      } finally {
        setIsValidating(false);
      }
    };

    validate();
  }, [debouncedAccount, bankCode]);

  const handleTransfer = async () => {
    setIsSubmitting(true);
    setError("");
    try {
      const res = await transferMoney({
        recipientAccount: accountNumber,
        bankCode,
        amount: Number(amount),
        narration,
      });

      setReference(res.reference);
      setShowConfirm(false);
    } catch {
      setError("Transfer failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    accountNumber.length === 10 &&
    isValidated &&
    Number(amount) > 0;

  if (reference) {
    return <SuccessScreen reference={reference} />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
        <h1 className="text-center text-2xl font-bold text-slate-900">Bank Transfer</h1>
        <p className="mt-1 text-center text-sm text-slate-500">
          Send money securely
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Account Number
            </label>
            <input
              type="tel"
              inputMode="numeric"
              placeholder="account number"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
              maxLength={10}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none ring-blue-500 transition focus:ring-2"
            />
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            {isValidating && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
                Validating account...
              </div>
            )}

            {!isValidating && accountName && (
              <p className="text-sm font-semibold text-emerald-700">{accountName}</p>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="50"
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none ring-blue-500 transition focus:ring-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Narration (optional)
            </label>
            <input
              value={narration}
              onChange={(e) => setNarration(e.target.value.slice(0, 50))}
              placeholder="Lunch"
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none ring-blue-500 transition focus:ring-2"
            />
            <p className="mt-1 text-right text-xs text-slate-500">{narration.length}/50</p>
          </div>

          <button
            disabled={!isFormValid || isSubmitting}
            onClick={() => setShowConfirm(true)}
            className={`flex w-full items-center justify-center gap-2 rounded-lg p-3 font-semibold text-white transition ${
              !isFormValid || isSubmitting
                ? "cursor-not-allowed bg-slate-400"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-100 border-t-white" />
            )}
            {isSubmitting ? "Processing..." : "Transfer"}
          </button>
        </div>
      </div>

      {showConfirm && (
        <ConfirmationModal
          accountName={accountName}
          accountNumber={accountNumber}
          amount={amount}
          narration={narration}
          onConfirm={handleTransfer}
          onCancel={() => setShowConfirm(false)}
          isSubmitting={isSubmitting}
        />
      )}
    </main>
  );
}

export default App;
