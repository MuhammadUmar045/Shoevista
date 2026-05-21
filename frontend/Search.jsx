import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Search = () => {
  const [term, setTerm] = useState('');
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();

    const trimmed = term.trim();

    if (!trimmed) {
      return;
    }

    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={submitSearch} className="input-shell w-full min-w-[240px] md:w-[320px]">
      <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="m21 21-4.3-4.3m1.8-5.2a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" />
      </svg>
      <input
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Search shoes, brands, styles"
        className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
      />
      <button type="submit" className="btn-primary px-4 py-2 text-xs">
        Search
      </button>
    </form>
  );
};

export default Search;