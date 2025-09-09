import React, { useState, useEffect, useRef } from 'react';
import useNotesStore from '../store/notesStore';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import useDebounce from '../hooks/useDebounce';

const NoteEditor = ({ selectedNote, onSave }) => {
  const { createNote, updateNote } = useNotesStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const editorRef = useRef(null);
  const isInitialLoadRef = useRef(true);

  const debouncedTitle = useDebounce(title, 1000);
  const debouncedContent = useDebounce(content, 1000);
  const debouncedTags = useDebounce(tags, 1000);

  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    hasRecognitionSupport,
  } = useSpeechRecognition();

  // Effect to update state when a new note is selected
  useEffect(() => {
    isInitialLoadRef.current = true; // Flag that we are loading a new note
    if (selectedNote) {
      setTitle(selectedNote.title || '');
      setContent(selectedNote.content || '');
      setTags((selectedNote.tags || []).join(', '));
    } else {
      setTitle('New Note Title');
      setContent('');
      setTags('');
    }
  }, [selectedNote]);

  // Effect for auto-saving debounced changes
  useEffect(() => {
    if (isInitialLoadRef.current) {
      // Don't save on the initial load of a note
      isInitialLoadRef.current = false;
      return;
    }
    if (selectedNote && selectedNote.id) {
        const tagsArray = debouncedTags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
        updateNote(selectedNote.id, { 
            title: debouncedTitle, 
            content: debouncedContent, 
            tags: tagsArray 
        });
    }
  }, [debouncedTitle, debouncedContent, debouncedTags, selectedNote, updateNote]);

  // Effect to append speech transcript
  useEffect(() => {
    if (transcript) {
        setContent(prevContent => prevContent + ' ' + transcript);
    }
  }, [transcript]);

  const handleCreateNote = async () => {
    const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    await createNote(title, content, tagsArray);
    onSave(); // To reset the view
  };

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
    editorRef.current.focus();
  }

  return (
    <div className="w-2/3 p-6 bg-gray-50 dark:bg-gray-900 flex flex-col text-gray-900 dark:text-gray-100">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
            <button onClick={() => applyFormat('bold')} className="font-bold py-1 px-3 mr-2 border rounded dark:border-gray-600 dark:hover:bg-gray-700">B</button>
            <button onClick={() => applyFormat('italic')} className="italic py-1 px-3 mr-2 border rounded dark:border-gray-600 dark:hover:bg-gray-700">I</button>
            <button onClick={() => applyFormat('underline')} className="underline py-1 px-3 mr-2 border rounded dark:border-gray-600 dark:hover:bg-gray-700">U</button>
            {hasRecognitionSupport && (
                <button 
                    onClick={isListening ? stopListening : startListening}
                    className={`py-1 px-3 ml-4 border rounded dark:border-gray-600 ${isListening ? 'bg-red-500 text-white' : 'dark:hover:bg-gray-700'}`}>
                    {isListening ? 'Stop Recording' : 'Start Recording'}
                </button>
            )}
        </div>
        {!selectedNote && (
            <button 
              onClick={handleCreateNote}
              className="bg-green-500 text-white py-2 px-6 rounded hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700"
            >
              Create Note
            </button>
        )}
      </div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="text-2xl font-bold p-2 border-b-2 border-gray-200 dark:border-gray-700 focus:outline-none focus:border-blue-500 mb-4 bg-transparent"
        placeholder="Note Title"
      />
      <input
        type="text"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="text-sm p-2 border-b border-gray-200 dark:border-gray-700 focus:outline-none focus:border-blue-500 mb-4 bg-transparent"
        placeholder="Tags (comma, separated)"
      />
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => setContent(e.currentTarget.innerHTML)}
        className="flex-grow p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 overflow-y-auto dark:border-gray-700 dark:bg-gray-800"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default NoteEditor;