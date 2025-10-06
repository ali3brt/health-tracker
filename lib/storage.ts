import AsyncStorage from '@react-native-async-storage/async-storage';
import { AnyEntry } from './types';

const KEY = 'health-tracker.entries.v1';

export async function saveEntries(entries: AnyEntry[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(entries));
}

export async function loadEntries(): Promise<AnyEntry[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {}
  return [];
}

export async function clearEntries() {
  await AsyncStorage.removeItem(KEY);
}
