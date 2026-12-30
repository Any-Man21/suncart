import { useId } from "react";

export default function Field({ label, error, className = "", ...input }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <input id={id} className="field" aria-invalid={!!error} aria-describedby={`${id}-e`} {...input} />
      <p id={`${id}-e`} role="alert" className="mt-1 text-sm font-semibold text-coral">{error?.message}</p>
    </div>
  );
}
