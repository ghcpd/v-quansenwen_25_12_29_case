interface EmptyStateProps {
  title: string;
  description?: string;
}

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center text-center text-slate-500 gap-1 py-10">
    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xl">∞</div>
    <p className="text-sm font-semibold text-slate-600">{title}</p>
    {description && <p className="text-xs text-slate-500 max-w-xs">{description}</p>}
  </div>
);
