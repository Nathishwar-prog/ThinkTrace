export async function mutate(path: string, data: unknown, method = "PATCH") {
  const response = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok)
    throw new Error(result.error?.message || "Unable to save. Try again.");
  return result.data;
}
