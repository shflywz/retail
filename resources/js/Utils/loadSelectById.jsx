export async function loadSelectById({
  id,
  endpoint,
  signal,
  map = d => d
}) {
  if (!id) return null;

  try {
    const res = await fetch(`${endpoint}?id=${id}`, { signal });
    if (!res.ok) return null;

    const json = await res.json();
    const item = json?.[0];
    if (!item) return null;

    return map(item);
  } catch (err) {
    if (err.name !== "AbortError") console.error(err);
    return null;
  }
}