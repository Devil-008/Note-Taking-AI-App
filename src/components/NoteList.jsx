import React, { useEffect, useMemo } from 'react';
import useNotesStore from '../store/notesStore';
import SearchBar from './SearchBar';
import TagFilter from './TagFilter';

const NoteList = ({ onSelectNote }) => {
  const { notes, loading, fetchNotes, deleteNote, searchTerm, selectedTag } = useNotesStore();

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const filteredNotes = useMemo(() => {
    return notes
      .filter(note => {
        if (!selectedTag) return true;
        return (note.tags || []).includes(selectedTag);
      })
      .filter(note => {
        const title = note.title || '';
        const content = note.content || '';
        return title.toLowerCase().includes(searchTerm.toLowerCase()) || 
               content.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [notes, searchTerm, selectedTag]);

  if (loading) {
    return <div className="p-4 text-gray-500 dark:text-gray-400">Loading notes...</div>;
  }

  return (
    <div className="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <button 
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 mb-4"
          onClick={() => onSelectNote(null)} // null indicates a new note
        >
          New Note
        </button>
        <SearchBar />
        <TagFilter />
      </div>
      <ul className="overflow-y-auto flex-grow">
        {filteredNotes.map((note) => (
          <li
            key={note.id}
            className="p-4 border-b border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
            onClick={() => onSelectNote(note)}
          >
            <h3 className="font-bold text-lg truncate text-gray-800 dark:text-gray-200">{note.title || 'Untitled Note'}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{note.content ? new DOMParser().parseFromString(note.content, 'text/html').body.textContent : 'No content'}</p>
            <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2 overflow-hidden">
                    {(note.tags || []).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-full text-xs whitespace-nowrap">
                            {tag}
                        </span>
                    ))}
                </div>
                <button 
                    onClick={(e) => { 
                        e.stopPropagation(); 
                        if(window.confirm('Are you sure you want to delete this note?')){
                            deleteNote(note.id); 
                        }
                    }}
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500 text-xs ml-2"
                >
                    Delete
                </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
