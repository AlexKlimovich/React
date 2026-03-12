export function saveToStorage<T>(object: T, key: string): void {
  localStorage.setItem(key, JSON.stringify(object));
}

export function loadFromStorage<T>(key: string): T {
  const object = JSON.parse(localStorage.getItem(key) || '[]');
  return object;
}
