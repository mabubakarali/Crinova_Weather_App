export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-muted animate-spin border-t-primary" />
        <span className="absolute inset-0 flex items-center justify-center text-lg">🌤️</span>
      </div>
    </div>
  );
}
