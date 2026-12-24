import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_STORAGE_KEY = '@brewnote_history_v1';

export interface HistoryEntry {
  recipeId: string;
  viewedAt: string;
}

export async function getHistory(): Promise<HistoryEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load history:', error);
    return [];
  }
}

export async function addHistory(recipeId: string): Promise<void> {
  const history = await getHistory();
  const next: HistoryEntry[] = [
    { recipeId, viewedAt: new Date().toISOString() },
    ...history.filter((entry) => entry.recipeId !== recipeId),
  ].slice(0, 50);
  await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
}
