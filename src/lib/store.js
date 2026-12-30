"use client";
import { useSyncExternalStore } from "react";

/**
 * A tiny observable value. With a key it is kept in localStorage and
 * synced across tabs. This is the app's whole "database".
 */
export function createStore(initial, key) {
  let value = initial;
  let loaded = !key;
  const listeners = new Set();
  const emit = () => listeners.forEach((l) => l());

  const read = () => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  };

  const store = {
    get() {
      if (!loaded && typeof window !== "undefined") {
        loaded = true;
        value = read();
      }
      return value;
    },
    set(next) {
      value = typeof next === "function" ? next(store.get()) : next;
      if (key) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch {
          // Private mode or full storage: carry on in memory.
        }
      }
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e) => {
        if (e.key !== key) return;
        value = read();
        listener();
      };
      if (key) window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    initial,
  };
  return store;
}

export const useStore = (store) => useSyncExternalStore(store.subscribe, store.get, () => store.initial);

const never = () => () => {};
/** False on the server and during hydration, true afterwards. */
export const useMounted = () => useSyncExternalStore(never, () => true, () => false);

const clock = { now: 0, listeners: new Set(), timer: null };
/** The current time, ticking once a second. 0 until mounted. */
export const useNow = () =>
  useSyncExternalStore(
    (l) => {
      clock.listeners.add(l);
      clock.timer ??= setInterval(() => {
        clock.now = Date.now();
        clock.listeners.forEach((fn) => fn());
      }, 1000);
      return () => {
        clock.listeners.delete(l);
        if (!clock.listeners.size) {
          clearInterval(clock.timer);
          clock.timer = null;
        }
      };
    },
    () => (clock.now ||= Date.now()),
    () => 0,
  );

const today = () => {
  const d = new Date();
  return Math.floor((d - d.getTimezoneOffset() * 60000) / 86400000);
};
/** A number for the local day. 0 until mounted. */
export const useDay = () => useSyncExternalStore(never, today, () => 0);

export function useMedia(query) {
  return useSyncExternalStore(
    (l) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", l);
      return () => m.removeEventListener("change", l);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
