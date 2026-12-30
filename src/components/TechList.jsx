export const TechList = ({ items }) => (
  <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-pink">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
