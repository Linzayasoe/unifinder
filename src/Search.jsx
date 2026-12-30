import React from "react";
import SearchIcon from "./assets/search.png";

function Search({
  search,
  setSearch,
  handleClickSearch,
  countries,
  selectedCountry,
  handleCountryChange,
}) {
  return (
    <div>
      <div className="bg-gray-100 flex flex-col gap-4 md:flex-row md:items-center md:justify-center md:gap-8 md:px-10 md:py-6 px-10 rounded-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleClickSearch();
          }}
          className="flex w-full items-center gap-3 md:max-w-2xl lg:max-w-4xl"
        >
          <input
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            className="min-w-0 flex-1 h-12 px-3 font-sans rounded-lg shadow-2xl bg-white outline-none"
            type="text"
            placeholder="Search university..."
            aria-label="Search universities"
          />
          <button
            type="submit"
            className="flex items-center justify-center bg-primary sm:w-20 h-12 w-12 shrink-0 rounded-lg cursor-pointer hover:bg-primary-dark transition-all duration-300"
            aria-label="Search"
          >
            <img className="w-6 h-6" src={SearchIcon} alt="search" />
          </button>
        </form>
      </div>

      {/* Filter By Country*/}
      <div className="mt-7 flex flex-col items-stretch justify-center gap-4 px-4 sm:flex-row sm:items-center sm:px-0">
        <div className="w-full py-1 px-4 bg-gray-200 rounded-full flex gap-3 items-center justify-center shadow-xl md:w-auto md:justify-start md:gap-4">
          <label htmlFor="country" className="whitespace-nowrap">
            Filter By Country:
          </label>
          <select
            id="country"
            value={selectedCountry}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="min-w-0 flex-1 px-2 py-2 rounded-lg outline-none bg-transparent md:flex-none font-semibold"
          >
            <option value="">All Countries</option>

            {(countries || []).map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
export default Search;
