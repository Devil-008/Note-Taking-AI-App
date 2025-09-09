import React, { useMemo } from 'react';
import useNotesStore from '../store/notesStore';

const TagFilter = () => {
  const { notes, selectedTag, setSelectedTag } = useNotesStore();

  const uniqueTags = useMemo(() => {
    const allTags = notes.flatMap(note => note.tags || []);
    return ['All', ...new Set(allTags)];
  }, [notes]);

  if (uniqueTags.length <= 1) {
    return null; // Don't show filter if there are no tags
  }

  return (
    <div className="tag-filter">
      <h4 className="tag-filter-title">Filter by Tag:</h4>
      <div className="tag-row">
        {uniqueTags.map(tag => {
          const active = selectedTag === tag || (tag === 'All' && !selectedTag);
          return (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === 'All' ? null : tag)}
              className={`tag ${active ? 'active' : ''}`}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TagFilter;
