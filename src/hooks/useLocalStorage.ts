import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, value: T) {
  const [storedData, setStoredData] = useState<T>(() => {
    try {
      const savedStorage = localStorage.getItem(key);
      return savedStorage ? (JSON.parse(savedStorage) as T) : value;
    } catch {
      return value;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedData));
    } catch (e) {
      console.log(e);
    }
  }, [key, storedData]);

  return [storedData, setStoredData] as const;
}