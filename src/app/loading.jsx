export default function Loading() {
  return (
    <div className="wrap grid min-h-[70vh] place-items-center" role="status">
      <div className="relative h-24 w-40 overflow-hidden">
        <div className="bob absolute left-1/2 top-3 -ml-8 h-16 w-16 rounded-full bg-sun" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-sea" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
