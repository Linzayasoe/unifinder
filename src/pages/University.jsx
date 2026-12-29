import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Search from "../Search.jsx";
import Filter from "../Filter.jsx";
import Uniresult from "../Uniresult.jsx";

function University() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [totalUni, setTotalUni] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();

  // pagination
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get("page")) || 1);
  const [totalPages, setTotalPages] = useState(1);

  // filter by country
  const [selectedCountry, setSelectedCountry] = useState("");
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://studyqa.com/api/v1/filters");
        const data = await response.json();

        console.log("Countries:", data.data?.countries);

        setCountries(data.data?.countries || []);
      } catch (error) {
        console.error("Failed to fetch countries:", error);
      }
    };

    fetchCountries();
  }, []);

  const fetch_api = async (search, page = 1, country = selectedCountry) => {
    const searchValue = search.toLowerCase().trim();

    const find_result_found = countries.find((item) => {
      return item?.name?.toLowerCase().trim() == searchValue || item?.slug?.toLowerCase().trim() == searchValue;
    });

    // uni and country fetch
    let url = "";

    if (country) {
      url = `https://studyqa.com/api/v1/universities?country=${country}&page=${page}`;
    } else if (find_result_found) {
      // search country
      url = `https://studyqa.com/api/v1/universities?country=${find_result_found.slug}&page=${page}`;
    } else if (searchValue) {
      // search university
      url = `https://studyqa.com/api/v1/universities?q=${encodeURIComponent(searchValue)}&page=${page}`;
    } else {
      // no search + "All Countries" => list all universities
      url = `https://studyqa.com/api/v1/universities?page=${page}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    //result found
    setTotalUni(data.meta.total);
    setResults(data.data || []);
    setCurrentPage(data.meta?.page || page);
    setTotalPages(data.meta?.pages || 1);
    setSearchParams({ page: String(data.meta?.page || page) });
  };

  // load all universities on first render ("All Countries" default)
  useEffect(() => {
    fetch_api("", currentPage, "");
  }, []);

  useEffect(() => {
    console.log("Updated results:", results);
  }, [results]);

  const handleClickSearch = () => {
    fetch_api(search);
  };

  return (
    <div className="w-full px-4 pt-28 md:pt-32">
      <Search
        search={search}
        setSearch={setSearch}
        handleClickSearch={() => fetch_api(search, 1, selectedCountry)}
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        countries={countries}
        handleCountryChange={(country) => {
          setSelectedCountry(country);
          fetch_api(search, 1, country);
        }}
      />

      <div className="flex w-full mt-10 gap-7">
        {/* <Filter /> */}

        <Uniresult
          results={results}
          fetch_api={fetch_api}
          search={search}
          currentPage={currentPage}
          totalPages={totalPages}
          totalUni={totalUni}
          setSearchParams={setSearchParams}
          setSelectedCountry={setSelectedCountry}
        />
      </div>
    </div>
  );
}
export default University;
