import React from 'react';

const SearchBox = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Buscar productos..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-box__input"
      />
      <button className="search-box__button">🔍</button>
    </div>
  );
};
export default SearchBox;