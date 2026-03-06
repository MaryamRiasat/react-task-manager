import React from 'react';
import { CiSearch } from "react-icons/ci";
import { filters } from "../TaskData";


const SearchBar = ({ activeFilter, setActiveFilter, searchQuery, setSearchQuery }) => {
  return (
    <section className="search-filter-section">
      <div className="search-box-card">
        <div className="search-input-wrapper">
          <CiSearch className="search-icon-react" />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="search-field"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} 
          />
        </div>
        <div className="filter-tabs-container">
          {filters.map((filter) => (
            <button 
              key={filter} 
           
              className={`filter-tab ${activeFilter === filter ? "active-tab" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SearchBar;