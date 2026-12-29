import React from "react";
import Heart from "./assets/heart.png";
import Tuition from "./assets/tuition.png";
import Ranking from "./assets/quality.png";
import Location from "./assets/location.png";
import Whiteheart from "./assets/whiteheart.png";

function Uniresult({
  results,
  fetch_api,
  search,
  currentPage,
  totalPages,
  totalUni,
  SearchParams,
  selectedCountry,
}) {
  // capitalize
  const capitalize = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <div className="w-full px-5 py-14 rounded-2xl">
      {totalUni ? (
        <h3 className="text-lg font-semibold text-soft-blue">
          {totalUni} {totalUni === 1 ? "University" : "Universities"} Found
        </h3>
      ) : (
        <h3 className="text-lg font-semibold text-soft-blue">0 University Found</h3>
      )}

      {results.map((item) => {
        return (
          <div
            key={item.id}
            className="w-full min-h-[200px] flex md:flex-row md:items-center gap-5 md:gap-8 bg-soft-blue text-white p-5 sm:p-7 mt-4 rounded-2xl shadow-2xl hover:bg-soft-blue-dark transition-all duration-200 cursor-pointer"
          >
            <div className="flex justify-between items-end w-full">
              <div className="space-y-7">
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl lg:text-2xl break-words font-bold tracking-wider">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <img className="w-4 h-4 mt-1 shrink-0 brightness-0 invert" src={Location} />
                    <p className="text-white font-sans">
                      {item.city} {item.country.name}{" "}
                      {capitalize(item.country.region)}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-white font-sans font-semibold">
                    {item.name}
                  </p>
                  <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-7">
                    <div className="hidden md:flex items-center gap-3">
                      <p className="text-white font-sans font-semibold">
                        Founded - {item.founded}
                      </p>
                    </div>

                    {item.world_rank ? (
                      <div className="flex items-center gap-3">
                        <img className="w-5 h-5 brightness-0 invert" src={Ranking} />
                        <p className="text-white font-sans font-semibold">
                          World Ranking - #{item.world_rank?.place} in{" "}
                          {item.world_rank?.year}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <img className="w-5 h-5 brightness-0 invert" src={Ranking} />
                        <p className="text-white font-sans font-semibold">
                          World Ranking - #NA
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div>
                <a
                  href={item.official_site || item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex px-7 py-2 bg-white text-soft-blue font-semibold rounded-full shadow-lg cursor-pointer duration-300 transition-all hover:scale-105"
                >
                  Explore
                </a>
              </div>
            </div>
          </div>
        );
      })}

      <div className="flex justify-center items-center gap-5 mt-10">
        <button
          disabled={currentPage === 1}
          onClick={() => fetch_api(search, currentPage - 1)}
          className="px-5 py-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-300 cursor-pointer"
        >
          Previous
        </button>

        <p className="font-semibold">
          Page {currentPage} of {totalPages}
        </p>

        <button
          disabled={currentPage === totalPages}
          onClick={() => fetch_api(search, currentPage + 1, selectedCountry)}
          className="px-5 py-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-300 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Uniresult;
