// import { useEffect, useState } from "react";
// import "../../styles/job-search.css";

// function JobSearch({
//   keyword,
//   setKeyword,
//   selectedLocations = [],
//   setSelectedLocations,
//   suggestions,
//   isSuggestionsLoading,
//   onFetchSuggestions,
//   onSearch,
//   onClear,
// }) {
//   const [locationInput, setLocationInput] = useState("");
//   const [showTitleSuggestions, setShowTitleSuggestions] = useState(false);
//   const [showLocationSuggestions, setShowLocationSuggestions] =
//     useState(false);

//   const titles = suggestions?.titles || [];
//   const locations = suggestions?.locations || [];

//   // Debounce job-title suggestions.
//   useEffect(() => {
//     const query = keyword.trim();

//     if (query.length < 2) return undefined;

//     const timer = setTimeout(() => {
//       onFetchSuggestions(query);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [keyword, onFetchSuggestions]);

//   // Debounce location suggestions.
//   useEffect(() => {
//     const query = locationInput.trim();

//     if (query.length < 2) return undefined;

//     const timer = setTimeout(() => {
//       onFetchSuggestions(query);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [locationInput, onFetchSuggestions]);

//   const availableLocations = locations.filter(
//     (location) =>
//       !selectedLocations.some(
//         (selected) =>
//           selected.toLowerCase() === location.toLowerCase()
//       )
//   );

//   const handleAddLocation = (value) => {
//     const location = value.trim();

//     if (!location) return;

//     const alreadySelected = selectedLocations.some(
//       (item) => item.toLowerCase() === location.toLowerCase()
//     );

//     if (!alreadySelected) {
//       setSelectedLocations((previous) => [...previous, location]);
//     }

//     setLocationInput("");
//     setShowLocationSuggestions(false);
//   };

//   const handleRemoveLocation = (locationToRemove) => {
//     setSelectedLocations((previous) =>
//       previous.filter(
//         (location) =>
//           location.toLowerCase() !== locationToRemove.toLowerCase()
//       )
//     );
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     setShowTitleSuggestions(false);
//     setShowLocationSuggestions(false);

//     onSearch({
//       search: keyword.trim(),
//       locations: selectedLocations,
//     });
//   };

//   const handleClear = () => {
//     setKeyword("");
//     setLocationInput("");
//     setSelectedLocations([]);
//     setShowTitleSuggestions(false);
//     setShowLocationSuggestions(false);

//     onClear();
//   };

//   return (
//     <div className="job-search-card bg-white border rounded-4 shadow-sm p-3 p-md-4 mb-5">
//       <form onSubmit={handleSubmit}>
//         {/* Search inputs and actions */}
//         <div className="job-search-fields">
//           {/* Job title */}
//           <div className="job-search-control">
//             <label
//               htmlFor="jobSearch"
//               className="form-label fw-semibold"
//             >
//               Job title or keyword
//             </label>

//             <div className="job-search-field position-relative">
//               <div className="input-group">
//                 <span className="input-group-text bg-white">
//                   <i className="bi bi-search text-secondary" />
//                 </span>

//                 <input
//                   id="jobSearch"
//                   type="text"
//                   className="form-control"
//                   placeholder="e.g. React Developer"
//                   value={keyword}
//                   autoComplete="off"
//                   onFocus={() => setShowTitleSuggestions(true)}
//                   onChange={(event) => {
//                     setKeyword(event.target.value);
//                     setShowTitleSuggestions(true);
//                   }}
//                   onBlur={() => {
//                     setTimeout(
//                       () => setShowTitleSuggestions(false),
//                       150
//                     );
//                   }}
//                 />
//               </div>

//               {showTitleSuggestions &&
//                 keyword.trim().length >= 2 &&
//                 (titles.length > 0 || isSuggestionsLoading) && (
//                   <div className="job-search-suggestions">
//                     {isSuggestionsLoading && (
//                       <div className="job-search-suggestion-status">
//                         <span className="spinner-border spinner-border-sm me-2" />
//                         Finding suggestions...
//                       </div>
//                     )}

//                     {titles.map((title) => (
//                       <button
//                         key={title}
//                         type="button"
//                         className="job-search-suggestion"
//                         onMouseDown={(event) => event.preventDefault()}
//                         onClick={() => {
//                           setKeyword(title);
//                           setShowTitleSuggestions(false);
//                         }}
//                       >
//                         <i className="bi bi-briefcase me-2 text-secondary" />
//                         <span>{title}</span>
//                       </button>
//                     ))}
//                   </div>
//                 )}
//             </div>
//           </div>

//           {/* Location input */}
//           <div className="job-search-control">
//             <label
//               htmlFor="jobLocation"
//               className="form-label fw-semibold"
//             >
//               Location
//             </label>

//             <div className="job-search-field position-relative">
//               <div className="input-group">
//                 <span className="input-group-text bg-white">
//                   <i className="bi bi-geo-alt text-secondary" />
//                 </span>

//                 <input
//                   id="jobLocation"
//                   type="text"
//                   className="form-control"
//                   placeholder="Search locations"
//                   value={locationInput}
//                   autoComplete="off"
//                   onFocus={() => setShowLocationSuggestions(true)}
//                   onChange={(event) => {
//                     setLocationInput(event.target.value);
//                     setShowLocationSuggestions(true);
//                   }}
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter" && locationInput.trim()) {
//                       event.preventDefault();

//                       // Add exactly what the user typed.
//                       handleAddLocation(locationInput);
//                     }
//                   }}
//                   onBlur={() => {
//                     setTimeout(
//                       () => setShowLocationSuggestions(false),
//                       150
//                     );
//                   }}
//                 />
//               </div>

//               {showLocationSuggestions &&
//                 locationInput.trim().length >= 2 &&
//                 (availableLocations.length > 0 ||
//                   isSuggestionsLoading) && (
//                   <div className="job-search-suggestions">
//                     {isSuggestionsLoading && (
//                       <div className="job-search-suggestion-status">
//                         <span className="spinner-border spinner-border-sm me-2" />
//                         Finding locations...
//                       </div>
//                     )}

//                     {availableLocations.map((location) => (
//                       <button
//                         key={location}
//                         type="button"
//                         className="job-search-suggestion"
//                         onMouseDown={(event) => event.preventDefault()}
//                         onClick={() => handleAddLocation(location)}
//                       >
//                         <i className="bi bi-geo-alt me-2 text-secondary" />
//                         <span>{location}</span>
//                         <i className="bi bi-plus ms-auto text-primary" />
//                       </button>
//                     ))}
//                   </div>
//                 )}
//             </div>
//           </div>

//           {/* Search actions */}
//           <div className="job-search-actions">
//             <button
//               type="submit"
//               className="btn btn-primary fw-semibold"
//             >
//               <i className="bi bi-search me-2" />
//               Search
//             </button>

//             <button
//               type="button"
//               className="btn btn-light border"
//               onClick={handleClear}
//               title="Clear search"
//               aria-label="Clear search"
//             >
//               <i className="bi bi-x-lg" />
//             </button>
//           </div>
//         </div>

//         {/* Selected locations: separate from the input row */}
//         {selectedLocations.length > 0 && (
//           <div className="job-search-selected-section">
//             <span className="job-search-selected-label">
//               Selected locations
//             </span>

//             <div className="job-search-selected-locations">
//               {selectedLocations.map((location) => (
//                 <span className="job-location-chip" key={location}>
//                   <span className="job-location-chip-text">
//                     {location}
//                   </span>

//                   <button
//                     type="button"
//                     title={`Remove ${location}`}
//                     aria-label={`Remove ${location}`}
//                     onClick={() => handleRemoveLocation(location)}
//                   >
//                     <i className="bi bi-x" />
//                   </button>
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// }

// export default JobSearch;
// -------------------------------------------------------------------------


import { useEffect, useState } from "react";
import "../../styles/job-search.css";

function JobSearch({
  keyword,
  setKeyword,
  selectedLocations = [],
  setSelectedLocations,
  suggestions,
  isSuggestionsLoading,
  onFetchSuggestions,
  onSearch,
  onClear,
}) {
  const [locationInput, setLocationInput] = useState("");
  const [showTitleSuggestions, setShowTitleSuggestions] = useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] =
    useState(false);

  const titles = suggestions?.titles || [];
  const locations = suggestions?.locations || [];

  // Debounce job-title suggestions.
  useEffect(() => {
    const query = keyword.trim();

    if (query.length < 2) return undefined;

    const timer = setTimeout(() => {
      onFetchSuggestions(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword, onFetchSuggestions]);

  // Debounce location suggestions.
  useEffect(() => {
    const query = locationInput.trim();

    if (query.length < 2) return undefined;

    const timer = setTimeout(() => {
      onFetchSuggestions(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [locationInput, onFetchSuggestions]);

  const availableLocations = locations.filter(
    (location) =>
      !selectedLocations.some(
        (selected) =>
          selected.toLowerCase() === location.toLowerCase()
      )
  );

  const handleAddLocation = (value) => {
    const location = value.trim();

    if (!location) return;

    const alreadySelected = selectedLocations.some(
      (item) => item.toLowerCase() === location.toLowerCase()
    );

    if (!alreadySelected) {
      setSelectedLocations((previous) => [...previous, location]);
    }

    setLocationInput("");
    setShowLocationSuggestions(false);
  };

  const handleRemoveLocation = (locationToRemove) => {
    setSelectedLocations((previous) =>
      previous.filter(
        (location) =>
          location.toLowerCase() !== locationToRemove.toLowerCase()
      )
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setShowTitleSuggestions(false);
    setShowLocationSuggestions(false);

    onSearch({
      search: keyword.trim(),
      locations: selectedLocations,
    });
  };

  const handleClear = () => {
    setKeyword("");
    setLocationInput("");
    setSelectedLocations([]);
    setShowTitleSuggestions(false);
    setShowLocationSuggestions(false);

    onClear();
  };

  return (
    <div className="job-search-card">
      <form onSubmit={handleSubmit}>
        <div className="job-search-fields">
          {/* Job title */}
          <div className="job-search-control">
            <label
              htmlFor="jobSearch"
              className="job-search-label"
            >
              Job title or keyword
            </label>

            <div className="job-search-field position-relative">
              <div className="input-group job-search-input-group">
                <span className="input-group-text">
                  <i className="bi bi-search" />
                </span>

                <input
                  id="jobSearch"
                  type="text"
                  className="form-control"
                  placeholder="e.g. React Developer"
                  value={keyword}
                  autoComplete="off"
                  onFocus={() => setShowTitleSuggestions(true)}
                  onChange={(event) => {
                    setKeyword(event.target.value);
                    setShowTitleSuggestions(true);
                  }}
                  onBlur={() => {
                    setTimeout(
                      () => setShowTitleSuggestions(false),
                      150
                    );
                  }}
                />
              </div>

              {showTitleSuggestions &&
                keyword.trim().length >= 2 &&
                (titles.length > 0 || isSuggestionsLoading) && (
                  <div className="job-search-suggestions">
                    {isSuggestionsLoading && (
                      <div className="job-search-suggestion-status">
                        <span className="spinner-border spinner-border-sm me-2" />
                        Finding suggestions...
                      </div>
                    )}

                    {titles.map((title) => (
                      <button
                        key={title}
                        type="button"
                        className="job-search-suggestion"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => {
                          setKeyword(title);
                          setShowTitleSuggestions(false);
                        }}
                      >
                        <i className="bi bi-briefcase text-secondary" />
                        <span>{title}</span>
                      </button>
                    ))}
                  </div>
                )}
            </div>
          </div>

          {/* Location */}
          <div className="job-search-control">
            <label
              htmlFor="jobLocation"
              className="job-search-label"
            >
              Location
            </label>

            <div className="job-search-field position-relative">
              <div className="input-group job-search-input-group">
                <span className="input-group-text">
                  <i className="bi bi-geo-alt" />
                </span>

                <input
                  id="jobLocation"
                  type="text"
                  className="form-control"
                  placeholder="Search locations"
                  value={locationInput}
                  autoComplete="off"
                  onFocus={() => setShowLocationSuggestions(true)}
                  onChange={(event) => {
                    setLocationInput(event.target.value);
                    setShowLocationSuggestions(true);
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      locationInput.trim()
                    ) {
                      event.preventDefault();
                      handleAddLocation(locationInput);
                    }
                  }}
                  onBlur={() => {
                    setTimeout(
                      () => setShowLocationSuggestions(false),
                      150
                    );
                  }}
                />
              </div>

              {showLocationSuggestions &&
                locationInput.trim().length >= 2 &&
                (availableLocations.length > 0 ||
                  isSuggestionsLoading) && (
                  <div className="job-search-suggestions">
                    {isSuggestionsLoading && (
                      <div className="job-search-suggestion-status">
                        <span className="spinner-border spinner-border-sm me-2" />
                        Finding locations...
                      </div>
                    )}

                    {availableLocations.map((location) => (
                      <button
                        key={location}
                        type="button"
                        className="job-search-suggestion"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => handleAddLocation(location)}
                      >
                        <i className="bi bi-geo-alt text-secondary" />
                        <span>{location}</span>
                        <i className="bi bi-plus text-primary ms-auto" />
                      </button>
                    ))}
                  </div>
                )}
            </div>
          </div>

          {/* Search actions */}
          <div className="job-search-actions">
            <button
              type="submit"
              className="btn btn-primary job-search-submit"
            >
              <i className="bi bi-search" />
              <span>Search</span>
            </button>

            <button
              type="button"
              className="btn btn-light job-search-clear"
              onClick={handleClear}
              title="Clear search"
              aria-label="Clear search"
            >
              <i className="bi bi-x-lg" />
              <span className="job-search-clear-text">Clear</span>
            </button>
          </div>
        </div>

        {/* Selected locations */}
        {selectedLocations.length > 0 && (
          <div className="job-search-selected-section">
            <div className="job-search-selected-header">
              <span className="job-search-selected-label">
                Selected locations
              </span>

              <span className="job-search-location-count">
                {selectedLocations.length}
              </span>
            </div>

            <div className="job-search-selected-locations">
              {selectedLocations.map((location) => (
                <span className="job-location-chip" key={location}>
                  <i className="bi bi-geo-alt" />

                  <span className="job-location-chip-text">
                    {location}
                  </span>

                  <button
                    type="button"
                    title={`Remove ${location}`}
                    aria-label={`Remove ${location}`}
                    onClick={() => handleRemoveLocation(location)}
                  >
                    <i className="bi bi-x-lg" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

export default JobSearch;
