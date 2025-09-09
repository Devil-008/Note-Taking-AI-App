import { create } from 'zustand';
import { supabase } from '../lib/supabaseClient';
import useAuthStore from './authStore';

/* 
  IMPORTANT: Create the 'notes' table in your Supabase project with the following schema:

  id: uuid (primary key)
  title: text
  content: text
  tags: array (of text)
  user_id: uuid (foreign key to users.id)
  created_at: timestamp
  updated_at: timestamp

  Enable RLS (Row-Level Security) for the 'notes' table.
  - For SELECT: user_id = auth.uid()
  - For INSERT: user_id = auth.uid()
  - For UPDATE: user_id = auth.uid()
  - For DELETE: user_id = auth.uid()
*/

const useNotesStore = create((set, get) => ({
  notes: [],
  loading: false,
  searchTerm: '',
  selectedTag: null,

  setSearchTerm: (term) => set({ searchTerm: term }),
  setSelectedTag: (tag) => set({ selectedTag: tag }),

  fetchNotes: async () => {
    set({ loading: true });
    const { data: notes, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching notes:', error);
      set({ loading: false });
      return;
    }

    set({ notes, loading: false });
  },

  createNote: async (title, content, tags, color) => {
    const user = useAuthStore.getState().user();
    if (!user) return;

    const { data: newNote, error } = await supabase
      .from('notes')
      .insert([{ title, content, tags, color, user_id: user.id }])
      .select();

    if (error) {
      console.error('Error creating note:', error);
      return;
    }

    set((state) => ({ notes: [newNote[0], ...state.notes] }));
  },

  updateNote: async (id, updatedFields) => {
    const { data: updatedNote, error } = await supabase
      .from('notes')
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select();

    if (error) {
      console.error('Error updating note:', error);
      return;
    }

    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id ? updatedNote[0] : note
      ),
    }));
  },

  deleteNote: async (id) => {
    const { error } = await supabase.from('notes').delete().eq('id', id);

    if (error) {
      console.error('Error deleting note:', error);
      return;
    }

    set((state) => ({ notes: state.notes.filter((note) => note.id !== id) }));
  },
}));

export default useNotesStore;
