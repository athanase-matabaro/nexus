'use client';

import { useSyncExternalStore } from 'react';
import { createSeedState } from './seed';
import type { DemoState } from './types';

/**
 * Simulated back end: the whole prototype state lives in the browser (localStorage), so a
 * request submitted by the demo client appears in the staff inbox, and a status change by staff
 * shows in the client's history. Nothing leaves the browser.
 *
 * The server and the first client render see `null` (no state yet): pages show a loading
 * placeholder, then the real state. That keeps server HTML and hydration identical.
 */

const KEY = 'lkcni-prototype-v1';

let cache: DemoState | null = null;
const listeners = new Set<() => void>();

function load(): DemoState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (parsed?.version === 1) return parsed;
    }
  } catch {
    // Unreadable or blocked storage: fall through to a fresh demo state.
  }
  const fresh = createSeedState();
  persist(fresh);
  return fresh;
}

function persist(state: DemoState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the prototype keeps working in memory for this page load.
  }
}

function getSnapshot(): DemoState {
  if (!cache) cache = load();
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      cache = null; // another tab changed it
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

/** Replaces the state and notifies every subscribed component. */
export function setDemoState(next: DemoState) {
  cache = next;
  persist(next);
  listeners.forEach((listener) => listener());
}

/** Reads the current state outside React (event handlers). */
export function getDemoState(): DemoState {
  return getSnapshot();
}

/** Applies a pure update function to the current state. */
export function updateDemoState(update: (state: DemoState) => DemoState) {
  setDemoState(update(getSnapshot()));
}

/** Back to the seeded demo data; the visitor is signed out. */
export function resetDemoState() {
  setDemoState(createSeedState());
}

const getServerSnapshot = (): DemoState | null => null;

/** The state, or `null` on the server and during hydration. */
export function useDemoState(): DemoState | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
