import { useState } from 'react';

/**
 * Render Props component that manages search/filter state
 * and delegates rendering to the caller via `render(...)`.
 */
export default function DataFilterProvider({ items, filterKey, render }) {
  const [query, setQuery] = useState('');

  const filteredItems = items.filter((item) =>
    String(item[filterKey] || '')
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return render({
    query,
    setQuery,
    filteredItems,
    totalCount: items.length,
  });
}
