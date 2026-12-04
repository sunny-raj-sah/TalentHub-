// import { useEffect, useState } from "react";
// import "../../styles/jobfilter.css";

// const SALARY_LIMIT = 5000000;
// const EXPERIENCE_LIMIT = 20;

// const getInitialRange = (minValue, maxValue, limit) => {
//   const parseValue = (value, fallback) => {
//     if (value === "" || value == null) {
//       return fallback;
//     }

//     const number = Number(value);

//     if (!Number.isFinite(number)) {
//       return fallback;
//     }

//     return Math.min(limit, Math.max(0, number));
//   };

//   let min = parseValue(minValue, 0);
//   let max = parseValue(maxValue, limit);

//   if (min > max) {
//     min = max;
//   }

//   return { min, max };
// };

// function RangeFilter({
//   title,
//   name,
//   min,
//   max,
//   step,
//   minValue,
//   maxValue,
//   onMinChange,
//   onMaxChange,
//   formatValue,
// }) {
//   const rangeMin = Math.min(minValue, maxValue);
//   const rangeMax = Math.max(minValue, maxValue);

//   const leftPercent = ((rangeMin - min) / (max - min)) * 100;
//   const rightPercent = ((rangeMax - min) / (max - min)) * 100;

//   return (
//     <div className="job-filter-range mb-4">
//       <label className="form-label fw-semibold mb-3">
//         {title}
//       </label>

//       <div
//         className="job-range-slider mb-3"
//         style={{
//           "--range-left": `${leftPercent}%`,
//           "--range-right": `${rightPercent}%`,
//         }}
//       >
//         <div className="job-range-track" />

//         <input
//           aria-label={`${title} minimum`}
//           type="range"
//           min={min}
//           max={max}
//           step={step}
//           value={rangeMin}
//           onChange={(event) => {
//             const value = Number(event.target.value);

//             if (value <= rangeMax) {
//               onMinChange(value);
//             }
//           }}
//           className="job-range-input job-range-min"
//         />

//         <input
//           aria-label={`${title} maximum`}
//           type="range"
//           min={min}
//           max={max}
//           step={step}
//           value={rangeMax}
//           onChange={(event) => {
//             const value = Number(event.target.value);

//             if (value >= rangeMin) {
//               onMaxChange(value);
//             }
//           }}
//           className="job-range-input job-range-max"
//         />
//       </div>

//       <div className="row g-2">
//         <div className="col-6">
//           <label
//             htmlFor={`${name}-min`}
//             className="form-label small text-secondary"
//           >
//             Minimum
//           </label>

//           <input
//             id={`${name}-min`}
//             type="number"
//             min={min}
//             max={rangeMax}
//             step={step}
//             className="form-control"
//             value={minValue === min ? "" : minValue}
//             placeholder={formatValue(min)}
//             onChange={(event) => {
//               const inputValue = event.target.value;

//               if (inputValue === "") {
//                 onMinChange(min);
//                 return;
//               }

//               const value = Number(inputValue);

//               if (
//                 Number.isFinite(value) &&
//                 value >= min &&
//                 value <= rangeMax
//               ) {
//                 onMinChange(value);
//               }
//             }}
//           />
//         </div>

//         <div className="col-6">
//           <label
//             htmlFor={`${name}-max`}
//             className="form-label small text-secondary"
//           >
//             Maximum
//           </label>

//           <input
//             id={`${name}-max`}
//             type="number"
//             min={rangeMin}
//             max={max}
//             step={step}
//             className="form-control"
//             value={maxValue === max ? "" : maxValue}
//             placeholder={formatValue(max)}
//             onChange={(event) => {
//               const inputValue = event.target.value;

//               if (inputValue === "") {
//                 onMaxChange(max);
//                 return;
//               }

//               const value = Number(inputValue);

//               if (
//                 Number.isFinite(value) &&
//                 value >= rangeMin &&
//                 value <= max
//               ) {
//                 onMaxChange(value);
//               }
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// function JobFilters({
//   filters,
//   onFilterChange,
//   onApplyFilters,
//   onClear,
// }) {
//   const [showFilters, setShowFilters] = useState(false);
//   const [showFilterButton, setShowFilterButton] = useState(true);

//   const {
//     employmentType,
//     workMode,
//     minSalary,
//     maxSalary,
//     minExperience,
//     maxExperience,
//   } = filters;

//   const [salaryRange, setSalaryRange] = useState(() =>
//     getInitialRange(minSalary, maxSalary, SALARY_LIMIT)
//   );

//   const [experienceRange, setExperienceRange] = useState(() =>
//     getInitialRange(
//       minExperience,
//       maxExperience,
//       EXPERIENCE_LIMIT
//     )
//   );

//   // Mobile filter button scroll behavior.
//   useEffect(() => {
//     const mediaQuery = window.matchMedia("(max-width: 767.98px)");

//     let lastScrollY = window.scrollY;

//     const handleScroll = () => {
//       if (!mediaQuery.matches) {
//         return;
//       }

//       const currentScrollY = window.scrollY;
//       const scrollDifference = currentScrollY - lastScrollY;

//       if (currentScrollY < 100) {
//         setShowFilterButton(true);
//       } else if (scrollDifference < -5) {
//         // Show button when scrolling upward.
//         setShowFilterButton(true);
//       } else if (scrollDifference > 5) {
//         // Hide button when scrolling downward.
//         setShowFilterButton(false);
//       }

//       lastScrollY = currentScrollY;
//     };

//     const handleScreenChange = () => {
//       lastScrollY = window.scrollY;

//       if (!mediaQuery.matches) {
//         setShowFilters(false);
//         setShowFilterButton(true);
//       }
//     };

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     mediaQuery.addEventListener("change", handleScreenChange);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//       mediaQuery.removeEventListener("change", handleScreenChange);
//     };
//   }, []);

//   // Prevent background scrolling while mobile filters are open.
//   useEffect(() => {
//     if (!showFilters) {
//       return;
//     }

//     const previousOverflow = document.body.style.overflow;

//     document.body.style.overflow = "hidden";

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setShowFilters(false);
//       }
//     };

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, [showFilters]);

//   // Keep local range drafts synchronized with URL filters.
//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     setSalaryRange(
//       getInitialRange(minSalary, maxSalary, SALARY_LIMIT)
//     );

//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     setExperienceRange(
//       getInitialRange(
//         minExperience,
//         maxExperience,
//         EXPERIENCE_LIMIT
//       )
//     );
//   }, [
//     minSalary,
//     maxSalary,
//     minExperience,
//     maxExperience,
//   ]);

//   const activeFilterCount = [
//     employmentType,
//     workMode,
//     minSalary,
//     maxSalary,
//     minExperience,
//     maxExperience,
//   ].filter((value) => value !== "").length;

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     onFilterChange(name, value);
//   };

//   const handleClear = () => {
//     onClear();
//     setShowFilters(false);
//   };

//   const handleApply = () => {
//     onApplyFilters({
//       minSalary:
//         salaryRange.min > 0
//           ? String(salaryRange.min)
//           : "",

//       maxSalary:
//         salaryRange.max < SALARY_LIMIT
//           ? String(salaryRange.max)
//           : "",

//       minExperience:
//         experienceRange.min > 0
//           ? String(experienceRange.min)
//           : "",

//       maxExperience:
//         experienceRange.max < EXPERIENCE_LIMIT
//           ? String(experienceRange.max)
//           : "",
//     });

//     setShowFilters(false);
//   };

//   return (
//     <>
//       {/* Mobile floating filter button */}
//       {showFilterButton && !showFilters && (
//         <div className="d-md-none job-filter-sticky-toggle">
//           <button
//             type="button"
//             className="btn btn-light border"
//             onClick={() => setShowFilters(true)}
//             aria-label="Open job filters"
//             aria-expanded={showFilters}
//           >
//             <strong>
//               <i className="bi bi-sliders me-1" />
//               Filters
//               {activeFilterCount > 0 && (
//                 <span className="badge rounded-pill text-bg-primary ms-2">
//                   {activeFilterCount}
//                 </span>
//               )}
//             </strong>
//           </button>
//         </div>
//       )}

//       {/* Mobile background overlay */}
//       {showFilters && (
//         <div
//           className="d-md-none job-filter-backdrop"
//           onClick={() => setShowFilters(false)}
//           aria-hidden="true"
//         />
//       )}

//       {/* Filter sidebar */}
//       <div
//         className={`card border rounded-4 shadow-sm job-filters-card ${
//           showFilters ? "job-filters-mobile-open" : ""
//         }`}
//         aria-label="Job filters"
//       >
//         {/* Filter header */}
//         <div className="d-flex justify-content-between align-items-center mb-4 job-filter-header">
//           <h5 className="fw-bold mb-0">
//             <i className="bi bi-sliders me-2 text-primary" />
//             Filters
//           </h5>

//           <div className="d-flex align-items-center gap-2">
//             <button
//               type="button"
//               className="btn btn-link btn-sm text-decoration-none p-0"
//               onClick={handleClear}
//             >
//               Clear all
//             </button>

//             <button
//               type="button"
//               className="btn btn-sm btn-outline-secondary d-md-none"
//               onClick={() => setShowFilters(false)}
//               aria-label="Close filters"
//             >
//               <i className="bi bi-x-lg" />
//             </button>
//           </div>
//         </div>

//         <div className="card-body p-3 p-md-4">
//           {/* Employment type */}
//           <div className="mb-4">
//             <label
//               htmlFor="employmentType"
//               className="form-label fw-semibold"
//             >
//               Employment Type
//             </label>

//             <select
//               id="employmentType"
//               name="employmentType"
//               className="form-select"
//               value={employmentType}
//               onChange={handleChange}
//             >
//               <option value="">All employment types</option>
//               <option value="FULL_TIME">Full Time</option>
//               <option value="PART_TIME">Part Time</option>
//               <option value="CONTRACT">Contract</option>
//               <option value="INTERNSHIP">Internship</option>
//               <option value="FREELANCE">Freelance</option>
//             </select>
//           </div>

//           {/* Work mode */}
//           <div className="mb-4">
//             <label
//               htmlFor="workMode"
//               className="form-label fw-semibold"
//             >
//               Work Mode
//             </label>

//             <select
//               id="workMode"
//               name="workMode"
//               className="form-select"
//               value={workMode}
//               onChange={handleChange}
//             >
//               <option value="">All work modes</option>
//               <option value="ONSITE">On-site</option>
//               <option value="REMOTE">Remote</option>
//               <option value="HYBRID">Hybrid</option>
//             </select>
//           </div>

//           {/* Salary range */}
//           <RangeFilter
//             title="Salary Range (₹)"
//             name="salary"
//             min={0}
//             max={SALARY_LIMIT}
//             step={10000}
//             minValue={salaryRange.min}
//             maxValue={salaryRange.max}
//             onMinChange={(value) =>
//               setSalaryRange((current) => ({
//                 ...current,
//                 min: value,
//               }))
//             }
//             onMaxChange={(value) =>
//               setSalaryRange((current) => ({
//                 ...current,
//                 max: value,
//               }))
//             }
//             formatValue={(value) =>
//               value.toLocaleString("en-IN")
//             }
//           />

//           {/* Experience range */}
//           <RangeFilter
//             title="Experience (Years)"
//             name="experience"
//             min={0}
//             max={EXPERIENCE_LIMIT}
//             step={0.5}
//             minValue={experienceRange.min}
//             maxValue={experienceRange.max}
//             onMinChange={(value) =>
//               setExperienceRange((current) => ({
//                 ...current,
//                 min: value,
//               }))
//             }
//             onMaxChange={(value) =>
//               setExperienceRange((current) => ({
//                 ...current,
//                 max: value,
//               }))
//             }
//             formatValue={(value) => String(value)}
//           />

//           <button
//             type="button"
//             className="btn btn-primary w-100 fw-semibold mt-2"
//             onClick={handleApply}
//           >
//             Apply filters
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default JobFilters;
// ------------------------------------------------------------------------------------

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import "../../styles/jobfilter.css";

const SALARY_LIMIT = 5000000;
const EXPERIENCE_LIMIT = 20;

const getInitialRange = (minValue, maxValue, limit) => {
  const parseValue = (value, fallback) => {
    if (value === "" || value == null) return fallback;

    const number = Number(value);

    if (!Number.isFinite(number)) return fallback;

    return Math.min(limit, Math.max(0, number));
  };

  let min = parseValue(minValue, 0);
  let max = parseValue(maxValue, limit);

  if (min > max) min = max;

  return { min, max };
};

function RangeFilter({
  title,
  name,
  min,
  max,
  step,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
  formatValue,
}) {
  const rangeMin = Math.min(minValue, maxValue);
  const rangeMax = Math.max(minValue, maxValue);

  const leftPercent = ((rangeMin - min) / (max - min)) * 100;
  const rightPercent = ((rangeMax - min) / (max - min)) * 100;

  return (
    <div className="job-filter-range mb-4">
      <label className="form-label fw-semibold mb-3">
        {title}
      </label>

      <div
        className="job-range-slider mb-3"
        style={{
          "--range-left": `${leftPercent}%`,
          "--range-right": `${rightPercent}%`,
        }}
      >
        <div className="job-range-track" />

        <input
          aria-label={`${title} minimum`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={rangeMin}
          onChange={(event) => {
            const value = Number(event.target.value);

            if (value <= rangeMax) onMinChange(value);
          }}
          className="job-range-input job-range-min"
        />

        <input
          aria-label={`${title} maximum`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={rangeMax}
          onChange={(event) => {
            const value = Number(event.target.value);

            if (value >= rangeMin) onMaxChange(value);
          }}
          className="job-range-input job-range-max"
        />
      </div>

      <div className="row g-2">
        <div className="col-6">
          <label
            htmlFor={`${name}-min`}
            className="form-label small text-secondary"
          >
            Minimum
          </label>

          <input
            id={`${name}-min`}
            type="number"
            min={min}
            max={rangeMax}
            step={step}
            className="form-control"
            value={minValue === min ? "" : minValue}
            placeholder={formatValue(min)}
            onChange={(event) => {
              const inputValue = event.target.value;

              if (inputValue === "") {
                onMinChange(min);
                return;
              }

              const value = Number(inputValue);

              if (
                Number.isFinite(value) &&
                value >= min &&
                value <= rangeMax
              ) {
                onMinChange(value);
              }
            }}
          />
        </div>

        <div className="col-6">
          <label
            htmlFor={`${name}-max`}
            className="form-label small text-secondary"
          >
            Maximum
          </label>

          <input
            id={`${name}-max`}
            type="number"
            min={rangeMin}
            max={max}
            step={step}
            className="form-control"
            value={maxValue === max ? "" : maxValue}
            placeholder={formatValue(max)}
            onChange={(event) => {
              const inputValue = event.target.value;

              if (inputValue === "") {
                onMaxChange(max);
                return;
              }

              const value = Number(inputValue);

              if (
                Number.isFinite(value) &&
                value >= rangeMin &&
                value <= max
              ) {
                onMaxChange(value);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

function JobFilters({
  filters,
  onFilterChange,
  onApplyFilters,
  onClear,
}) {
  const [showFilters, setShowFilters] = useState(false);

  const {
    employmentType,
    workMode,
    minSalary,
    maxSalary,
    minExperience,
    maxExperience,
  } = filters;

  const [salaryRange, setSalaryRange] = useState(() =>
    getInitialRange(minSalary, maxSalary, SALARY_LIMIT)
  );

  const [experienceRange, setExperienceRange] = useState(() =>
    getInitialRange(
      minExperience,
      maxExperience,
      EXPERIENCE_LIMIT
    )
  );

  useEffect(() => {
    if (!showFilters) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowFilters(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showFilters]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSalaryRange(
      getInitialRange(minSalary, maxSalary, SALARY_LIMIT)
    );

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExperienceRange(
      getInitialRange(
        minExperience,
        maxExperience,
        EXPERIENCE_LIMIT
      )
    );
  }, [
    minSalary,
    maxSalary,
    minExperience,
    maxExperience,
  ]);

  const activeFilterCount = [
    employmentType,
    workMode,
    minSalary,
    maxSalary,
    minExperience,
    maxExperience,
  ].filter((value) => value !== "").length;

  const handleChange = (event) => {
    const { name, value } = event.target;
    onFilterChange(name, value);
  };

  const handleClear = () => {
    onClear();
    setShowFilters(false);
  };

  const handleApply = () => {
    onApplyFilters({
      minSalary:
        salaryRange.min > 0
          ? String(salaryRange.min)
          : "",

      maxSalary:
        salaryRange.max < SALARY_LIMIT
          ? String(salaryRange.max)
          : "",

      minExperience:
        experienceRange.min > 0
          ? String(experienceRange.min)
          : "",

      maxExperience:
        experienceRange.max < EXPERIENCE_LIMIT
          ? String(experienceRange.max)
          : "",
    });

    setShowFilters(false);
  };

  return (
    <>
      {createPortal(
        <>
          {!showFilters && (
            <div className="job-filter-floating-toggle">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setShowFilters(true)}
                aria-label="Open job filters"
                aria-expanded={showFilters}
                aria-controls="job-filters-drawer"
              >
                <strong>
                  <i className="bi bi-sliders me-2" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="badge rounded-pill text-bg-primary ms-2">
                      {activeFilterCount}
                    </span>
                  )}
                </strong>
              </button>
            </div>
          )}

          {showFilters && (
            <>
              <div
                className="job-filter-backdrop"
                onClick={() => setShowFilters(false)}
                aria-hidden="true"
              />

              <div
                id="job-filters-drawer"
                className="job-filter-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Job filters"
              >
                <div className="card border-0 rounded-0 shadow-none job-filters-card job-filters-mobile-open">
                  <div className="d-flex justify-content-between align-items-center mb-4 job-filter-header">
                    <h5 className="fw-bold mb-0">
                      <i className="bi bi-sliders me-2 text-primary" />
                      Filters
                    </h5>

                    <div className="d-flex align-items-center gap-2">
                      <button
                        type="button"
                        className="btn btn-link btn-sm text-decoration-none p-0"
                        onClick={handleClear}
                      >
                        Clear all
                      </button>

                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setShowFilters(false)}
                        aria-label="Close filters"
                      >
                        <i className="bi bi-x-lg" />
                      </button>
                    </div>
                  </div>

                  <div className="card-body p-3 p-md-4">
                    <div className="mb-4">
                      <label
                        htmlFor="employmentType"
                        className="form-label fw-semibold"
                      >
                        Employment Type
                      </label>

                      <select
                        id="employmentType"
                        name="employmentType"
                        className="form-select"
                        value={employmentType}
                        onChange={handleChange}
                      >
                        <option value="">All employment types</option>
                        <option value="FULL_TIME">Full Time</option>
                        <option value="PART_TIME">Part Time</option>
                        <option value="CONTRACT">Contract</option>
                        <option value="INTERNSHIP">Internship</option>
                        <option value="FREELANCE">Freelance</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="workMode"
                        className="form-label fw-semibold"
                      >
                        Work Mode
                      </label>

                      <select
                        id="workMode"
                        name="workMode"
                        className="form-select"
                        value={workMode}
                        onChange={handleChange}
                      >
                        <option value="">All work modes</option>
                        <option value="ONSITE">On-site</option>
                        <option value="REMOTE">Remote</option>
                        <option value="HYBRID">Hybrid</option>
                      </select>
                    </div>

                    <RangeFilter
                      title="Salary Range (₹)"
                      name="salary"
                      min={0}
                      max={SALARY_LIMIT}
                      step={10000}
                      minValue={salaryRange.min}
                      maxValue={salaryRange.max}
                      onMinChange={(value) =>
                        setSalaryRange((current) => ({
                          ...current,
                          min: value,
                        }))
                      }
                      onMaxChange={(value) =>
                        setSalaryRange((current) => ({
                          ...current,
                          max: value,
                        }))
                      }
                      formatValue={(value) =>
                        value.toLocaleString("en-IN")
                      }
                    />

                    <RangeFilter
                      title="Experience (Years)"
                      name="experience"
                      min={0}
                      max={EXPERIENCE_LIMIT}
                      step={0.5}
                      minValue={experienceRange.min}
                      maxValue={experienceRange.max}
                      onMinChange={(value) =>
                        setExperienceRange((current) => ({
                          ...current,
                          min: value,
                        }))
                      }
                      onMaxChange={(value) =>
                        setExperienceRange((current) => ({
                          ...current,
                          max: value,
                        }))
                      }
                      formatValue={(value) => String(value)}
                    />

                    <button
                      type="button"
                      className="btn btn-primary w-100 fw-semibold mt-2"
                      onClick={handleApply}
                    >
                      Apply filters
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </>,
        document.body
      )}
    </>
  );
}

export default JobFilters;
