import AsyncStorage from '@react-native-async-storage/async-storage';
import { PersonalNote } from '../types/recipe';

const NOTES_STORAGE_KEY = '@brewnote_notes_v1';

export async function getNotes(): Promise<PersonalNote[]> {
  try {
    const raw = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PersonalNote[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load notes:', error);
    return [];
  }
}

export async function addNote(input: Pick<PersonalNote, 'title' | 'content'>): Promise<PersonalNote> {
  const note: PersonalNote = {
    id: `note-${Date.now()}`,
    title: input.title.trim(),
    content: input.content.trim(),
    createdAt: new Date().toISOString(),
  };
  const notes = await getNotes();
  await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify([note, ...notes]));
  return note;
}

export async function deleteNote(id: string): Promise<void> {
  const notes = await getNotes();
  await AsyncStorage.setItem(
    NOTES_STORAGE_KEY,
    JSON.stringify(notes.filter((note) => note.id !== id))
  );
}
