
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";

// import { registerApplicantThunk } from "../../features/auth/authThunks";
// import { clearAuthError } from "../../features/auth/authSlice";

// function ApplicantRegistrationPage() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { isLoading, error } = useSelector((state) => state.auth);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [validationError, setValidationError] = useState("");

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     dispatch(clearAuthError());
//     setValidationError("");

//     const trimmedName = name.trim();
//     const normalizedEmail = email.trim().toLowerCase();

//     if (trimmedName.length < 2) {
//       setValidationError("Name must contain at least 2 characters.");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setValidationError("Passwords do not match.");
//       return;
//     }

//     try {
//       await dispatch(
//         registerApplicantThunk({
//           name: trimmedName,
//           email: normalizedEmail,
//           password,
//         })
//       ).unwrap();

//       navigate("/applicant/dashboard", { replace: true });
//     } catch {
//       // Redux stores and displays the registration error.
//     }
//   };

//   const handleFieldChange = (setter) => (event) => {
//     setter(event.target.value);

//     if (error) {
//       dispatch(clearAuthError());
//     }

//     if (validationError) {
//       setValidationError("");
//     }
//   };

//   return (
//     <div className="min-vh-100 bg-light d-flex align-items-center py-5">
//       <div className="container">
//         <div className="row justify-content-center align-items-center g-5">
//           {/* Introduction */}
//           <div className="col-lg-5 d-none d-lg-block">
//             <Link
//               to="/"
//               className="text-decoration-none d-inline-flex align-items-center gap-2 mb-4"
//             >
//               <span
//                 className="d-inline-flex align-items-center justify-content-center rounded-3 text-white fw-bold"
//                 style={{
//                   width: "42px",
//                   height: "42px",
//                   backgroundColor: "var(--th-primary)",
//                 }}
//               >
//                 T
//               </span>

//               <span className="fs-4 fw-bold text-dark">TalentHub</span>
//             </Link>

//             <h1 className="display-5 fw-bold text-dark mb-3">
//               Find opportunities that move your career forward.
//             </h1>

//             <p className="text-secondary fs-5 mb-4">
//               Create your applicant account and discover opportunities
//               that match your skills, interests, and career goals.
//             </p>

//             <div className="d-flex flex-column gap-3">
//               {[
//                 "Discover relevant job opportunities",
//                 "Apply and track your applications",
//                 "Prepare for interviews with AI assistance",
//               ].map((feature) => (
//                 <div key={feature} className="d-flex align-items-center gap-3">
//                   <i className="bi bi-check-circle-fill text-primary fs-5" />
//                   <span className="text-secondary">{feature}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Registration Form */}
//           <div className="col-12 col-md-9 col-lg-5">
//             <div className="card border-0 shadow-sm rounded-4">
//               <div className="card-body p-4 p-md-5">
//                 <div className="text-center mb-4">
//                   <Link
//                     to="/"
//                     className="text-decoration-none d-inline-flex align-items-center gap-2 mb-3 d-lg-none"
//                   >
//                     <span className="fs-4 fw-bold text-dark">
//                       TalentHub
//                     </span>
//                   </Link>

//                   <h2 className="fw-bold text-dark mb-2">
//                     Create your account
//                   </h2>

//                   <p className="text-secondary mb-0">
//                     Sign up as an applicant to get started.
//                   </p>
//                 </div>

//                 <form onSubmit={handleSubmit}>
//                   <div className="mb-3">
//                     <label htmlFor="name" className="form-label fw-semibold">
//                       Full name
//                     </label>

//                     <input
//                       id="name"
//                       type="text"
//                       className="form-control form-control-lg"
//                       placeholder="Enter your full name"
//                       value={name}
//                       onChange={handleFieldChange(setName)}
//                       minLength={2}
//                       maxLength={80}
//                       autoComplete="name"
//                       required
//                     />
//                   </div>

//                   <div className="mb-3">
//                     <label htmlFor="email" className="form-label fw-semibold">
//                       Email address
//                     </label>

//                     <input
//                       id="email"
//                       type="email"
//                       className="form-control form-control-lg"
//                       placeholder="you@example.com"
//                       value={email}
//                       onChange={handleFieldChange(setEmail)}
//                       maxLength={254}
//                       autoComplete="email"
//                       required
//                     />
//                   </div>

//                   <div className="mb-3">
//                     <label
//                       htmlFor="password"
//                       className="form-label fw-semibold"
//                     >
//                       Password
//                     </label>

//                     <div className="input-group">
//                       <input
//                         id="password"
//                         type={showPassword ? "text" : "password"}
//                         className="form-control form-control-lg"
//                         placeholder="Create a password"
//                         value={password}
//                         onChange={handleFieldChange(setPassword)}
//                         minLength={6}
//                         maxLength={72}
//                         autoComplete="new-password"
//                         required
//                       />

//                       <button
//                         type="button"
//                         className="btn btn-outline-secondary"
//                         onClick={() =>
//                           setShowPassword((previous) => !previous)
//                         }
//                         aria-label={
//                           showPassword ? "Hide password" : "Show password"
//                         }
//                       >
//                         <i
//                           className={`bi ${
//                             showPassword ? "bi-eye-slash" : "bi-eye"
//                           }`}
//                         />
//                       </button>
//                     </div>

//                     <small className="text-secondary">
//                       Use at least 6 characters.
//                     </small>
//                   </div>

//                   <div className="mb-4">
//                     <label
//                       htmlFor="confirmPassword"
//                       className="form-label fw-semibold"
//                     >
//                       Confirm password
//                     </label>

//                     <div className="input-group">
//                       <input
//                         id="confirmPassword"
//                         type={showConfirmPassword ? "text" : "password"}
//                         className="form-control form-control-lg"
//                         placeholder="Re-enter your password"
//                         value={confirmPassword}
//                         onChange={handleFieldChange(setConfirmPassword)}
//                         minLength={6}
//                         maxLength={72}
//                         autoComplete="new-password"
//                         required
//                       />

//                       <button
//                         type="button"
//                         className="btn btn-outline-secondary"
//                         onClick={() =>
//                           setShowConfirmPassword((previous) => !previous)
//                         }
//                         aria-label={
//                           showConfirmPassword
//                             ? "Hide confirm password"
//                             : "Show confirm password"
//                         }
//                       >
//                         <i
//                           className={`bi ${
//                             showConfirmPassword ? "bi-eye-slash" : "bi-eye"
//                           }`}
//                         />
//                       </button>
//                     </div>
//                   </div>

//                   {(error || validationError) && (
//                     <div className="alert alert-danger py-2" role="alert">
//                       {validationError || error}
//                     </div>
//                   )}

//                   <button
//                     type="submit"
//                     className="btn btn-primary btn-lg w-100"
//                     disabled={isLoading}
//                   >
//                     {isLoading ? (
//                       <>
//                         <span
//                           className="spinner-border spinner-border-sm me-2"
//                           aria-hidden="true"
//                         />
//                         Creating account...
//                       </>
//                     ) : (
//                       "Create applicant account"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-4">
//                   <p className="text-secondary mb-2">
//                     Already have an account?{" "}
//                     <Link
//                       to="/login"
//                       className="text-primary fw-semibold text-decoration-none"
//                     >
//                       Sign in
//                     </Link>
//                   </p>

//                   <p className="text-secondary small mb-0">
//                     Looking to hire?{" "}
//                     <Link
//                       to="/register/recruiter"
//                       className="text-primary fw-semibold text-decoration-none"
//                     >
//                       Register as a recruiter
//                     </Link>
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <p className="text-center text-secondary small mt-3">
//               By creating an account, you agree to use TalentHub responsibly.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ApplicantRegistrationPage;
// -----------------------------------------------------------------------


import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { registerApplicantThunk } from "../../features/auth/authThunks";
import { clearAuthError } from "../../features/auth/authSlice";

import "../../styles/LoginPage.css";

const benefits = [
  {
    icon: "bi-clipboard-check",
    title: "Track your applications",
    text: "See every application and its status in one place.",
  },
  {
    icon: "bi-compass",
    title: "Discover opportunities",
    text: "Find relevant roles that match your skills and goals.",
  },
  {
    icon: "bi-stars",
    title: "AI-powered career help",
    text: "Get smart assistance as you plan your next step.",
  },
];

function ApplicantBenefits({ className }) {
  return (
    <ul className={`login-benefits ${className}`}>
      {benefits.map((benefit) => (
        <li key={benefit.title}>
          <div className="login-benefit">
            <span className="login-benefit-icon" aria-hidden="true">
              <i className={`bi ${benefit.icon}`} />
            </span>

            <div>
              <h3 className="login-benefit-title">
                {benefit.title}
              </h3>

              <p className="login-benefit-text">
                {benefit.text}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function ApplicantRegistrationPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const cardRef = useRef(null);
  const nameRef = useRef(null);

  const { isLoading, error } = useSelector(
    (state) => state.auth
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // Focus and highlight the registration card whenever
  // the user lands on this page.
  useEffect(() => {
    const card = cardRef.current;

    if (!card) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const hasFinePointer = window.matchMedia(
      "(pointer: fine)"
    ).matches;

    card.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: hasFinePointer ? "nearest" : "start",
    });

    // On desktop, focus the full name field.
    // On touch devices, focus the card to avoid opening
    // the on-screen keyboard automatically.
    if (hasFinePointer && nameRef.current) {
      nameRef.current.focus({ preventScroll: true });
    } else {
      card.focus({ preventScroll: true });
    }

    // Restart the card highlight animation.
    card.classList.remove("is-highlighted");

    void card.offsetWidth;

    card.classList.add("is-highlighted");

    const timer = window.setTimeout(() => {
      card.classList.remove("is-highlighted");
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [location.key]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    dispatch(clearAuthError());

    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      return;
    }

    if (password !== confirmPassword) {
      return;
    }

    const applicantData = {
      name: trimmedName,
      email: email.trim().toLowerCase(),
      password,
    };

    try {
      await dispatch(
        registerApplicantThunk(applicantData)
      ).unwrap();

      navigate("/applicant/dashboard", {
        replace: true,
      });
    } catch {
      // Redux stores and displays the backend error.
    }
  };

  return (
    <main className="login-page">
      <div className="container">
        <div className="row justify-content-center align-items-center g-4 g-lg-5">
          {/* Introduction */}
          <div className="col-12 col-lg-5">
            <div className="login-intro">
              <h1 className="login-title">
                Start your journey.
                <span className="text-primary">
                  {" "}Find your future.
                </span>
              </h1>

              <p className="login-lead">
                Create your TalentHub account to discover
                opportunities, manage applications, and
                take the next step in your career.
              </p>

              {/* Benefits on desktop */}
              <ApplicantBenefits
                className="login-benefits-desktop"
              />
            </div>
          </div>

          {/* Registration form */}
          <div className="col-12 col-lg-6 col-xl-5">
            <div className="login-card-wrap">
              <div
                className="login-card"
                ref={cardRef}
                tabIndex={-1}
                aria-labelledby="registration-card-title"
              >
                <div className="login-card-header">
                  <h2
                    id="registration-card-title"
                    className="login-card-title"
                  >
                    Create your account
                  </h2>

                  <p className="login-card-subtitle">
                    Join TalentHub as an applicant.
                  </p>
                </div>

                {error && (
                  <div
                    className="alert alert-danger"
                    role="alert"
                  >
                    <i className="bi bi-exclamation-circle me-2" />
                    {error}
                  </div>
                )}

                <form
                  className="login-form"
                  onSubmit={handleSubmit}
                >
                  {/* Full name */}
                  <div className="mb-3">
                    <label
                      htmlFor="applicant-name"
                      className="form-label fw-semibold"
                    >
                      Full name
                    </label>

                    <input
                      ref={nameRef}
                      id="applicant-name"
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);

                        if (error) {
                          dispatch(clearAuthError());
                        }
                      }}
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label
                      htmlFor="applicant-email"
                      className="form-label fw-semibold"
                    >
                      Email address
                    </label>

                    <input
                      id="applicant-email"
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);

                        if (error) {
                          dispatch(clearAuthError());
                        }
                      }}
                      maxLength={254}
                      autoComplete="email"
                      inputMode="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <label
                      htmlFor="applicant-password"
                      className="form-label fw-semibold"
                    >
                      Password
                    </label>

                    <div className="input-group input-group-lg">
                      <input
                        id="applicant-password"
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        placeholder="Create a password"
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);

                          if (error) {
                            dispatch(clearAuthError());
                          }
                        }}
                        minLength={6}
                        maxLength={72}
                        autoComplete="new-password"
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        aria-pressed={showPassword}
                      >
                        <i
                          className={`bi ${
                            showPassword
                              ? "bi-eye-slash"
                              : "bi-eye"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div className="mb-4">
                    <label
                      htmlFor="applicant-confirm-password"
                      className="form-label fw-semibold"
                    >
                      Confirm password
                    </label>

                    <div className="input-group input-group-lg">
                      <input
                        id="applicant-confirm-password"
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(event) => {
                          setConfirmPassword(event.target.value);

                          if (error) {
                            dispatch(clearAuthError());
                          }
                        }}
                        minLength={6}
                        maxLength={72}
                        autoComplete="new-password"
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          setShowConfirmPassword(
                            (previous) => !previous
                          )
                        }
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        aria-pressed={showConfirmPassword}
                      >
                        <i
                          className={`bi ${
                            showConfirmPassword
                              ? "bi-eye-slash"
                              : "bi-eye"
                          }`}
                        />
                      </button>
                    </div>

                    {confirmPassword &&
                      password !== confirmPassword && (
                        <div
                          className="text-danger small mt-2"
                          role="status"
                        >
                          Passwords do not match.
                        </div>
                      )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 login-submit"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <i className="bi bi-arrow-right ms-2" />
                      </>
                    )}
                  </button>
                </form>

                <div className="login-divider">
                  <span>Already have an account?</span>
                </div>

                <div className="login-roles">
                  <Link
                    to="/login"
                    className="login-role"
                  >
                    <span
                      className="login-role-icon"
                      aria-hidden="true"
                    >
                      <i className="bi bi-box-arrow-in-right" />
                    </span>

                    <span className="login-role-text">
                      <span className="login-role-title">
                        Sign in
                      </span>

                      <span className="login-role-sub">
                        Continue to your account
                      </span>
                    </span>
                  </Link>

                  <Link
                    to="/register/recruiter"
                    className="login-role"
                  >
                    <span
                      className="login-role-icon"
                      aria-hidden="true"
                    >
                      <i className="bi bi-building" />
                    </span>

                    <span className="login-role-text">
                      <span className="login-role-title">
                        Recruiter
                      </span>

                      <span className="login-role-sub">
                        Create a recruiter account
                      </span>
                    </span>
                  </Link>
                </div>

                <p className="login-footnote">
                  By creating an account, you agree to use
                  TalentHub responsibly.
                </p>
              </div>
            </div>
          </div>

          {/* Benefits on mobile */}
          <div className="col-12 d-lg-none">
            <ApplicantBenefits
              className="login-benefits-mobile"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default ApplicantRegistrationPage;
