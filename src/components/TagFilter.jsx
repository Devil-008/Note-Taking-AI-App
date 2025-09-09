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
    <div className="mb-4">
        <h4 className="font-bold mb-2 text-gray-700 dark:text-gray-300">Filter by Tag:</h4>
        <div className="flex flex-wrap gap-2">
        {uniqueTags.map(tag => (
            <button
            key={tag}
            onClick={() => setSelectedTag(tag === 'All' ? null : tag)}
            className={`px-3 py-1 rounded-full text-sm ${ 
                selectedTag === tag || (tag === 'All' && !selectedTag)
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
            }`}>
            {tag}
            </button>
        ))}
        </div>
    </div>
  );
};

export default TagFilter;
