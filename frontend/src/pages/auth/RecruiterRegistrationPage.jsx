
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";

// import { registerRecruiterThunk } from "../../features/auth/authThunks";
// import { clearAuthError } from "../../features/auth/authSlice";

// function RecruiterRegistrationPage() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { isLoading, error } = useSelector((state) => state.auth);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     dispatch(clearAuthError());

//     const userData = {
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       password,
//     };

//     try {
//       await dispatch(registerRecruiterThunk(userData)).unwrap();

//       navigate("/recruiter/dashboard", { replace: true });
//     } catch {
//       // Redux stores and displays the registration error.
//     }
//   };

//   const handleFieldChange = (setter) => (event) => {
//     setter(event.target.value);

//     if (error) {
//       dispatch(clearAuthError());
//     }
//   };

//   return (
//     <div className="min-vh-100 bg-light d-flex align-items-center py-5">
//       <div className="container">
//         <div className="row justify-content-center align-items-center g-5">
//           <div className="col-lg-5 d-none d-lg-block">
//             <Link
//               to="/"
//               className="text-decoration-none d-inline-flex align-items-center gap-2 mb-4"
//             >
//               <span className="bg-primary text-white rounded-3 p-2">
//                 <i className="bi bi-briefcase-fill fs-4" />
//               </span>
//               <span className="fs-3 fw-bold text-dark">TalentHub</span>
//             </Link>

//             <h1 className="display-5 fw-bold text-dark mb-3">
//               Build your team with the right talent.
//             </h1>

//             <p className="text-secondary fs-5 mb-4">
//               Create your recruiter account and make hiring simpler with
//               TalentHub.
//             </p>

//             <div className="d-flex flex-column gap-3">
//               <div className="d-flex align-items-center gap-3">
//                 <i className="bi bi-briefcase text-primary fs-4" />
//                 <span className="text-secondary">
//                   Publish and manage job opportunities.
//                 </span>
//               </div>

//               <div className="d-flex align-items-center gap-3">
//                 <i className="bi bi-people text-primary fs-4" />
//                 <span className="text-secondary">
//                   Review and manage applicant applications.
//                 </span>
//               </div>

//               <div className="d-flex align-items-center gap-3">
//                 <i className="bi bi-robot text-primary fs-4" />
//                 <span className="text-secondary">
//                   Get AI assistance throughout your hiring workflow.
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="col-12 col-md-9 col-lg-5">
//             <div className="card border-0 shadow-sm rounded-4">
//               <div className="card-body p-4 p-md-5">
//                 <div className="mb-4">
//                   <Link
//                     to="/"
//                     className="text-decoration-none d-lg-none d-inline-flex align-items-center gap-2 mb-4"
//                   >
//                     <i className="bi bi-briefcase-fill text-primary fs-3" />
//                     <span className="fs-4 fw-bold text-dark">TalentHub</span>
//                   </Link>

//                   <h2 className="fw-bold text-dark mb-2">
//                     Create recruiter account
//                   </h2>

//                   <p className="text-secondary mb-0">
//                     Start finding the right people for your team.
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
//                       Work email
//                     </label>

//                     <input
//                       id="email"
//                       type="email"
//                       className="form-control form-control-lg"
//                       placeholder="you@company.com"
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
//                       Password must contain at least 6 characters.
//                     </small>
//                   </div>

//                   {error && (
//                     <div className="alert alert-danger py-2" role="alert">
//                       {error}
//                     </div>
//                   )}

//                   <button
//                     type="submit"
//                     className="btn btn-primary btn-lg w-100 mt-2"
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
//                       "Create recruiter account"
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
//                     Looking for a job?
//                     {" "}
//                     <Link
//                       to="/register/applicant"
//                       className="text-primary fw-semibold text-decoration-none"
//                     >
//                       Register as an applicant
//                     </Link>
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <p className="text-center text-secondary small mt-4">
//               By creating an account, you agree to use TalentHub responsibly.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default RecruiterRegistrationPage;
// ------------------------------------
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { registerRecruiterThunk } from "../../features/auth/authThunks";
import { clearAuthError } from "../../features/auth/authSlice";

// Shared auth styles (same file the login page uses).
// If you moved LoginPage.css to src/styles, use "../../styles/LoginPage.css".
import "../../styles/LoginPage.css";

const benefits = [
  {
    icon: "bi-briefcase",
    title: "Publish and manage jobs",
    text: "Post openings and keep every listing up to date.",
  },
  {
    icon: "bi-people",
    title: "Review applications",
    text: "See and manage applicants for each of your jobs.",
  },
  {
    icon: "bi-robot",
    title: "AI hiring assistance",
    text: "Get smart help throughout your hiring workflow.",
  },
];

function BenefitsList({ className }) {
  return (
    <ul className={`login-benefits ${className}`}>
      {benefits.map((benefit) => (
        <li key={benefit.title}>
          <div className="login-benefit">
            <span className="login-benefit-icon" aria-hidden="true">
              <i className={`bi ${benefit.icon}`} />
            </span>

            <div>
              <h3 className="login-benefit-title">{benefit.title}</h3>
              <p className="login-benefit-text">{benefit.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function RecruiterRegistrationPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const cardRef = useRef(null);
  const nameRef = useRef(null);

  const { isLoading, error } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Move focus to the registration card whenever the user lands here
  // (including clicking the same link again while already on this page).
  useEffect(() => {
    const card = cardRef.current;

    if (!card) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    // Bring the card into view. On phones the intro sits above the card,
    // so the card is scrolled to the top of the screen.
    card.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: hasFinePointer ? "nearest" : "start",
    });

    // Mouse / keyboard devices: focus the first field.
    // Touch devices: focus the card so the keyboard does not pop up
    // and cover the form.
    if (hasFinePointer && nameRef.current) {
      nameRef.current.focus({ preventScroll: true });
    } else {
      card.focus({ preventScroll: true });
    }

    // Short highlight so the user sees where to register.
    card.classList.remove("is-highlighted");
    // Force a reflow so the animation restarts every time.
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

    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    try {
      await dispatch(registerRecruiterThunk(userData)).unwrap();

      navigate("/recruiter/dashboard", { replace: true });
    } catch {
      // Redux stores and displays the registration error.
    }
  };

  const handleFieldChange = (setter) => (event) => {
    setter(event.target.value);

    if (error) {
      dispatch(clearAuthError());
    }
  };

  return (
    <main className="login-page">
      <div className="container">
        <div className="row justify-content-center align-items-center g-4 g-lg-5">
          {/* Introduction (top on phones, left on desktop) */}
          <div className="col-12 col-lg-5">
            <div className="login-intro">
              {/* <Link to="/" className="login-brand">
                <span className="login-brand-mark" aria-hidden="true">
                  <i className="bi bi-briefcase-fill" />
                </span>

                <span className="login-brand-name">
                  Talent<span>Hub</span>
                </span>
              </Link> */}

              <h1 className="login-title">
                Build your team with
                <span className="text-primary"> the right talent.</span>
              </h1>

              <p className="login-lead">
                Create your recruiter account and make hiring simpler with
                TalentHub.
              </p>

              {/* Benefits on large screens */}
              <BenefitsList className="login-benefits-desktop" />
            </div>
          </div>

          {/* Registration form */}
          <div className="col-12 col-lg-6 col-xl-5">
            <div className="login-card-wrap">
              <div
                className="login-card"
                ref={cardRef}
                tabIndex={-1}
                aria-labelledby="register-card-title"
              >
                <div className="login-card-header">
                  <h2 id="register-card-title" className="login-card-title">
                    Create recruiter account
                  </h2>

                  <p className="login-card-subtitle">
                    Start finding the right people for your team.
                  </p>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    <i className="bi bi-exclamation-circle me-2" />
                    {error}
                  </div>
                )}

                <form className="login-form" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-semibold">
                      Full name
                    </label>

                    <input
                      ref={nameRef}
                      id="name"
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={handleFieldChange(setName)}
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      autoCapitalize="words"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Work email
                    </label>

                    <input
                      id="email"
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="you@company.com"
                      value={email}
                      onChange={handleFieldChange(setEmail)}
                      maxLength={254}
                      autoComplete="email"
                      inputMode="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="password"
                      className="form-label fw-semibold"
                    >
                      Password
                    </label>

                    <div className="input-group input-group-lg">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        placeholder="Create a password"
                        value={password}
                        onChange={handleFieldChange(setPassword)}
                        minLength={6}
                        maxLength={72}
                        autoComplete="new-password"
                        aria-describedby="password-hint"
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                      >
                        <i
                          className={`bi ${
                            showPassword ? "bi-eye-slash" : "bi-eye"
                          }`}
                        />
                      </button>
                    </div>

                    <small
                      id="password-hint"
                      className="d-block mt-2 text-secondary"
                    >
                      Password must contain at least 6 characters.
                    </small>
                  </div>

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
                        Create recruiter account
                        <i className="bi bi-arrow-right ms-2" />
                      </>
                    )}
                  </button>
                </form>

                <div className="login-divider">
                  <span>Already registered?</span>
                </div>

                <div className="login-roles">
                  <Link to="/login" className="login-role">
                    <span className="login-role-icon" aria-hidden="true">
                      <i className="bi bi-box-arrow-in-right" />
                    </span>

                    <span className="login-role-text">
                      <span className="login-role-title">Sign in</span>
                      <span className="login-role-sub">Welcome back</span>
                    </span>
                  </Link>

                  <Link to="/register/applicant" className="login-role">
                    <span className="login-role-icon" aria-hidden="true">
                      <i className="bi bi-person" />
                    </span>

                    <span className="login-role-text">
                      <span className="login-role-title">Applicant</span>
                      <span className="login-role-sub">Looking for a job?</span>
                    </span>
                  </Link>
                </div>

                <p className="login-footnote">
                  By creating an account, you agree to use TalentHub
                  responsibly.
                </p>
              </div>

              {/* Benefits on phones and tablets */}
              <BenefitsList className="login-benefits-mobile" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default RecruiterRegistrationPage;