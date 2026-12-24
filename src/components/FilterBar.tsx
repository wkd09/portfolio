"use client";

export function FilterBar({ label, options, active, select }: {
  label: string;
  options: { value: string; label: string }[];
  active: string;
  select: (value: string) => void;
}) {
  return (
    <div className="filter-bar" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={active === option.value}
          onClick={() => select(option.value)}>{option.label}</button>
      ))}
    </div>
  );
}
