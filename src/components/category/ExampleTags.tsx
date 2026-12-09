export default function ExampleTags({
  items,
  max,
}: {
  items: string[];
  max?: number;
}) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;

  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Örnek parçalar">
      {shown.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink-600"
        >
          {item}
        </li>
      ))}
      {rest > 0 && (
        <li className="rounded-full bg-navy-soft px-2.5 py-1 text-xs font-semibold text-navy">
          +{rest} daha
        </li>
      )}
    </ul>
  );
}
