import { Search } from 'lucide-react';
import * as Tabs from '@radix-ui/react-tabs';
import type { ReactNode } from 'react';

export function Loading({ error }: { error?: string }) {
  return (
    <p role={error ? 'alert' : 'status'} className="p-6">
      {error || 'Loading…'}
    </p>
  );
}
export function SearchBox({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (s: string) => void;
  label: string;
}) {
  return (
    <label className="search">
      <Search size={16} />
      <input
        aria-label={label}
        type="search"
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
export function Panels({ items }: { items: Record<string, ReactNode> }) {
  const names = Object.keys(items);
  return (
    <Tabs.Root defaultValue={names[0]}>
      <Tabs.List className="tablist" aria-label="View">
        {names.map((name) => (
          <Tabs.Trigger key={name} value={name}>
            {name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {names.map((name) => (
        <Tabs.Content key={name} value={name}>
          {items[name]}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
export function Specification({ text }: { text: string }) {
  return (
    <div className="spec">
      {text
        .split(/^## /m)
        .slice(1)
        .map((block) => {
          const [heading, ...lines] = block.trim().split('\n');
          return (
            <details key={heading}>
              <summary>{heading}</summary>
              <p className="whitespace-pre-wrap">
                {lines
                  .join('\n')
                  .trim()
                  .replaceAll('**', '')
                  .replace(/; (\w)/g, (_, letter) => '. ' + letter.toUpperCase())}
              </p>
            </details>
          );
        })}
    </div>
  );
}
