interface IncludedListProps {
  items: string[];
  max?: number;
}

export default function IncludedList({ items, max }: IncludedListProps) {
  const displayed = max ? items.slice(0, max) : items;
  return (
    <ul className="space-y-1">
      {displayed.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
          <span className="text-[#2ECC71] mt-0.5 flex-shrink-0">✅</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
