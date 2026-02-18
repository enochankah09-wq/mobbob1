interface Props {
  reference: string;
}

export default function SuccessScreen({ reference }: Props) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-emerald-200 bg-white p-6 text-center shadow-sm">
  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
    <span className="text-xl text-emerald-700">✓</span>
  </div>

  <h2 className="text-2xl font-semibold text-slate-900">Transfer Successful</h2>
  <p className="mt-2 text-sm text-slate-600">
    Reference: <span className="font-medium text-slate-800">{reference}</span>
  </p>

  <button
    onClick={() => window.location.reload()}
    className="mt-6 w-full rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700"
  >
    Done
  </button>
</div>

  );
}
