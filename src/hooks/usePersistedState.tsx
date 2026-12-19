import { isServer } from "@/helpers";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useMemo,
  useState,
} from "react";

type Storage = "localStorage" | "sessionStorage";
type Config = { name: string; storage?: Storage; version?: number };
type PersistedState<T> = { state: T; version: number };

export default function usePersistedState<T>(initialValue: T, config: Config) {
  const name = useMemo(() => config.name, [config.name]);
  const storage = useMemo(
    () => config.storage ?? "localStorage",
    [config.storage],
  );
  const version = useMemo(() => config.version ?? 1, [config.version]);

  const setItem = useCallback(
    (state: T) => {
      try {
        const data = JSON.stringify({ state, version });
        window[storage].setItem(name, data);
      } catch (error) {
        console.error(error);
      }
    },
    [name, storage, version],
  );

  const getItem = useCallback(() => {
    if (isServer()) return initialValue;
    try {
      const item = window[storage].getItem(name);
      if (!item) return initialValue;
      const parsed = JSON.parse(item) as PersistedState<T>;
      if (parsed.version !== version) return initialValue;
      if ("state" in parsed) return parsed.state;
      return initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  }, [name, storage, version, initialValue]);

  const [state, setState] = useState(getItem);

  const setPersistedState: Dispatch<SetStateAction<T>> = useCallback(
    (value) => {
      setState((prev) => {
        const isFunction = typeof value === "function";
        const newValue = isFunction ? (value as (prev: T) => T)(prev) : value;
        setItem(newValue);
        return newValue;
      });
    },
    [setItem],
  );

  const clearState = useCallback(() => {
    window[storage].removeItem(name);
    setState(initialValue);
  }, [storage, name, initialValue]);

  return [state, setPersistedState, clearState] as const;
}
