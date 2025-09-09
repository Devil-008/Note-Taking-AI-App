import React, { useState, useEffect, useRef } from 'react';
import useNotesStore from '../store/notesStore';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import useDebounce from '../hooks/useDebounce';

const NoteEditor = ({ selectedNote, onSave }) => {
  const { createNote, updateNote } = useNotesStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [noteColor, setNoteColor] = useState('#ffffff');
  const [mirrorMode, setMirrorMode] = useState(false);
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
      setNoteColor(selectedNote.color || '#ffffff');
    } else {
      setTitle('New Note Title');
      setContent('');
      setTags('');
      setNoteColor('#ffffff');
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
      tags: tagsArray,
      color: noteColor,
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
    await createNote(title, content, tagsArray, noteColor);
    onSave(); // To reset the view
  };

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
    editorRef.current.focus();
  }

  useEffect(() => {
    try { document.execCommand('styleWithCSS', false, true); } catch (e) { /* ignore */ }
  }, []);

  const applyTextColor = (color) => {
    editorRef.current && editorRef.current.focus();
    document.execCommand('foreColor', false, color);
  };

  const applyHighlight = (color) => {
    editorRef.current && editorRef.current.focus();
    // Try hiliteColor first; fallback to backColor
    const ok = document.execCommand('hiliteColor', false, color);
    if (!ok) document.execCommand('backColor', false, color);
  };

  const applyFontSize = (size) => {
    editorRef.current && editorRef.current.focus();
    document.execCommand('fontSize', false, String(size)); // 1-7
  };

  // Mirror typing helpers
  const setCaretToStart = (el) => {
    if (!el) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    // Find first text node
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const firstText = walker.nextNode();
    if (firstText) {
      range.setStart(firstText, 0);
    } else {
      range.setStart(el, 0);
    }
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const deleteFirstChar = (el) => {
    if (!el) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeValue && node.nodeValue.length > 0) {
        node.nodeValue = node.nodeValue.substring(1);
        break;
      }
      node = walker.nextNode();
    }
    // Sync state with DOM
    setContent(el.innerHTML);
    // Keep caret pinned at start
    setCaretToStart(el);
  };

  const setCaretToEnd = (el) => {
    if (!el) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    // Find last text node
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    let lastText = null;
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue !== null) lastText = node;
    }
    if (lastText) {
      range.setStart(lastText, lastText.nodeValue.length);
    } else {
      range.selectNodeContents(el);
    }
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  useEffect(() => {
    // When mirror mode is turned off, ensure caret goes to the end and typing flows rightwards
    if (!mirrorMode && editorRef.current) {
      requestAnimationFrame(() => setCaretToEnd(editorRef.current));
    }
  }, [mirrorMode]);

  return (
    <div className="editor" style={{ background: noteColor }}>
      <div className="toolbar">
        <div className="tool-group">
          <button onClick={() => applyFormat('bold')} className="tool-btn"><strong>B</strong></button>
          <button onClick={() => applyFormat('italic')} className="tool-btn"><em>I</em></button>
          <button onClick={() => applyFormat('underline')} className="tool-btn"><u>U</u></button>

          <button onClick={() => setMirrorMode(v => !v)} className={`tool-btn ${mirrorMode ? 'active' : ''}`} title="Mirror typing">
            Mirror
          </button>

          <select className="tool-select" defaultValue="3" onChange={(e) => applyFontSize(e.target.value)} aria-label="Font size">
            <option value="2">Small</option>
            <option value="3">Normal</option>
            <option value="4">Large</option>
            <option value="5">Title</option>
            <option value="6">Display</option>
          </select>

          <div className="swatches" aria-label="Text color">
            {['#111827','#334155','#ef4444','#22c55e','#3b82f6','#a855f7','#f59e0b'].map(c => (
              <button key={c} className="swatch" style={{ backgroundColor: c }} title={`Text ${c}`} onClick={() => applyTextColor(c)} />
            ))}
          </div>
          <div className="swatches" aria-label="Highlight color">
            {['#fff59d','#bbf7d0','#bfdbfe','#fde68a','#fecaca','#e9d5ff'].map(c => (
              <button key={c} className="swatch" style={{ backgroundColor: c }} title={`Highlight ${c}`} onClick={() => applyHighlight(c)} />
            ))}
          </div>

          <div className="swatches" aria-label="Note background">
            {['#ffffff','#fafaf9','#f1f5f9','#fef9c3','#ecfccb','#e0f2fe','#fae8ff'].map(c => (
              <button
                key={c}
                className="swatch"
                style={{ backgroundColor: c }}
                title={`Note color ${c}`}
                onClick={() => setNoteColor(c)}
              />
            ))}
          </div>

          {hasRecognitionSupport && (
            <button
              onClick={isListening ? stopListening : startListening}
              className={`tool-btn record-btn ${isListening ? 'is-recording' : ''}`}
            >
              {isListening ? 'Stop Recording' : 'Start Recording'}
            </button>
          )}
        </div>
        {!selectedNote && (
          <button onClick={handleCreateNote} className="btn-gradient">Create Note</button>
        )}
      </div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="editor-title"
        placeholder="Note Title"
      />
      <input
        type="text"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="editor-tags"
        placeholder="Tags (comma, separated)"
      />
      <div
        ref={editorRef}
        contentEditable
        dir="ltr"
        suppressContentEditableWarning
        onBeforeInput={(e) => { if (mirrorMode) requestAnimationFrame(() => setCaretToStart(editorRef.current)); }}
        onKeyDown={(e) => {
          if (!mirrorMode) return;
          if (e.key === 'Backspace') {
            e.preventDefault();
            deleteFirstChar(editorRef.current);
          }
        }}
        onInput={(e) => {
          if (mirrorMode) {
            // Ensure caret remains at start after input
            requestAnimationFrame(() => setCaretToStart(editorRef.current));
          }
          setContent(e.currentTarget.innerHTML);
        }}
        className="editor-content"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default NoteEditor;