export default function ProductSkeleton() {
  return (
    <div className="card bg-neutral/10 border border-white/5 animate-pulse">
      <div className="h-64 w-full bg-white/5 rounded-t-xl"></div>
      <div className="card-body p-4 space-y-3">
        <div className="h-6 w-3/4 bg-white/10 rounded"></div>
        <div className="h-4 w-1/2 bg-white/5 rounded"></div>
        <div className="flex justify-between mt-2">
          <div className="h-6 w-1/4 bg-sun-gold/20 rounded"></div>
          <div className="h-6 w-1/6 bg-white/5 rounded"></div>
        </div>
      </div>
    </div>
  );
}
