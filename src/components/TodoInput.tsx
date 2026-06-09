import { useState } from 'react';
import { Plus } from 'lucide-react';

type TodoInputProps = {
  onAdd: (title: string) => void;
};

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-slate-800 placeholder:text-slate-400"
      />
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-brand text-white font-medium shadow-sm hover:bg-brand-dark transition-colors disabled:opacity-50"
        disabled={!value.trim()}
      >
        <Plus className="w-4 h-4" />
        Add
      </button>
    </form>
  );
}
