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
    return <div className="sidebar"><div className="sidebar-header">Loading notes...</div></div>;
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="btn-gradient" onClick={() => onSelectNote(null)}>New Note</button>
        <SearchBar />
        <TagFilter />
      </div>
      <div className="sidebar-body">
        <ul className="note-list">
          {filteredNotes.map((note) => (
            <li
              key={note.id}
              className="note-item sticky-note"
              style={{ background: note.color || '#ffffff' }}
              onClick={() => onSelectNote(note)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="swatch" style={{ width: 14, height: 14, borderRadius: 4, backgroundColor: note.color || '#ffffff' }} title="Note color" />
                <h3 className="note-title" style={{ margin: 0 }}>{note.title || 'Untitled Note'}</h3>
              </div>
              <p className="note-snippet" title={(note.content ? new DOMParser().parseFromString(note.content, 'text/html').body.textContent : 'No content')}>{note.content ? new DOMParser().parseFromString(note.content, 'text/html').body.textContent : 'No content'}</p>
              <div className="note-meta">
                <div className="tag-row" style={{ overflow: 'hidden' }}>
                  {(note.tags || []).map(tag => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Are you sure you want to delete this note?')) {
                      deleteNote(note.id);
                    }
                  }}
                  className="danger-link"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NoteList;
