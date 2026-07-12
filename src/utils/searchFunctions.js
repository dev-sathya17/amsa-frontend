export function filterItemsByQuery(items, query, keys = ['title', 'content']) {
  const lowerQuery = query.toLowerCase();
  return items.filter(item =>
    keys.some(key => String(item[key]).toLowerCase().includes(lowerQuery))
  );
}
