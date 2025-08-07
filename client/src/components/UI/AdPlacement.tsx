interface AdPlacementProps {
  size: '300x100' | '728x90' | '300x250';
  className?: string;
}

export default function AdPlacement({ size, className = '' }: AdPlacementProps) {
  const dimensions = {
    '300x100': 'h-24',
    '728x90': 'h-32',
    '300x250': 'h-64'
  };

  return (
    <div className={`bg-slate-100 rounded-lg p-4 border-2 border-dashed border-slate-300 text-center ${className}`}>
      <div className="text-slate-500 text-sm mb-2">Advertisement</div>
      <div className={`bg-slate-200 ${dimensions[size]} rounded flex items-center justify-center`}>
        <span className="text-slate-400 text-xs">Ad Space {size}</span>
      </div>
    </div>
  );
}
