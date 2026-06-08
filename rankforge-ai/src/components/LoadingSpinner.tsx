export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#625fff] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#94a3b8] text-sm">Loading...</p>
      </div>
    </div>
  );
}
