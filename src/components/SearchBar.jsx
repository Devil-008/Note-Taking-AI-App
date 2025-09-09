import React from 'react';
import useNotesStore from '../store/notesStore';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useNotesStore();

  return (
    <div className="input-group has-icon">
      <MagnifyingGlassIcon className="input-icon" aria-hidden="true" />
      <input
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input"
      />
    </div>
  );
};

export default SearchBar;
