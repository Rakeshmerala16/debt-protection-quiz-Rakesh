// src/components/MultiStepForm.jsx
import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Enhanced slider styles
const sliderStyles = `
  .slider::-webkit-slider-thumb {
    appearance: none;
    height: 24px;
    width: 24px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    box-shadow: 0 4px 8px rgba(59, 130, 246, 0.3);
    transition: all 0.2s ease;
  }
  
  .slider::-webkit-slider-thumb:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 12px rgba(59, 130, 246, 0.4);
  }
  
  .slider::-moz-range-thumb {
    height: 24px;
    width: 24px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: none;
    box-shadow: 0 4px 8px rgba(59, 130, 246, 0.3);
    transition: all 0.2s ease;
  }
  
  .slider::-moz-range-thumb:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 12px rgba(59, 130, 246, 0.4);
  }

  .error-shake {
    animation: shake 0.5s ease-in-out;
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }

  .success-pulse {
    animation: pulse 0.6s ease-in-out;
  }
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.02); }
    100% { transform: scale(1); }
  }
`;

/** FORM DEFINITION *************************************************************/
const steps = [
  {
    key: "debtAmount",
    title: "How much debt do you owe?",
    type: "slider",
    min: 1000,
    max: 100000,
    step: 1000,
    info: "🛡️ Helping People Like You Since 2007",
  },
  {
    key: "assets",
    title: "What assets do you currently own?",
    subtitle: "(Select all that apply)",
    type: "checkbox",
    options: [
      { label: "House", value: "house" },
      { label: "Car", value: "car" },
      { label: "Land/Property", value: "land-property" },
      { label: "Investments (401k, stocks, retirement accounts)", value: "investments" },
      { label: "None of the above", value: "none" },
    ],
    info: "📌 Home/car owners may qualify for additional debt relief options.",
  },
  {
    key: "employmentStatus",
    title: "What's your employment situation?",
    type: "radio",
    options: [
      { label: "Employed full-time", value: "full-time" },
      { label: "Employed part-time", value: "part-time" },
      { label: "Self-employed", value: "self-employed" },
      { label: "Unemployed", value: "unemployed" },
      { label: "Retired", value: "retired" },
      { label: "Student", value: "student" },
    ],
    info: "📌 No judgment. This just helps us find the right program for you.",
  },
  {
    key: "struggles",
    title: "What are you struggling with most?",
    subtitle: "(Check all that apply)",
    type: "checkbox",
    options: [
      { label: "High interest rates", value: "high-interest" },
      { label: "Making minimum payments", value: "min-payments" },
      { label: "Multiple credit card balances", value: "multiple-cards" },
      { label: "Medical or personal loan debt", value: "medical-debt" },
      { label: "All of the above", value: "all" },
    ],
    info: "💬 I was paying $623/month... Now I pay $162 and I can finally breathe.",
  },
  {
    key: "debtTypes",
    title: "What kind of debt do you have?",
    subtitle: "(Select all that apply)",
    type: "checkbox",
    options: [
      { label: "Credit cards", value: "credit-cards" },
      { label: "Personal loans", value: "personal-loans" },
      { label: "Student loans", value: "student-loans" },
      { label: "Medical bills", value: "medical-bills" },
      { label: "Auto loans", value: "auto-loans" },
      { label: "Taxes", value: "taxes" },
      { label: "Other", value: "other" },
    ],
    info: "💡 Most people have more than one type of debt. Don't worry, checking multiple boxes won't hurt your chances of qualifying.",
  },
  {
    key: "contact",
    title: "We're almost done!",
    subtitle: "Just need your location and phone number",
    type: "contact",
    info: "📌 Programs vary by location. This helps us check eligibility.",
  },
  {
    key: "personalInfo",
    title: "You're One Click Away!",
    subtitle: "Where should we send your free eligibility summary?",
    type: "personal",
    info: "🔒 100% secure. 🚫 No spam. ✅ No obligations.",
  },
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xanjbawz";

/** Country codes for phone validation ******************************************/
const COUNTRY_CODES = [
   { code: "+91", name: "India", flag: "🇮🇳", format: "XXXXX XXXXX", length: 10 },
  { code: "+1", name: "US/Canada", flag: "🇺🇸", format: "(XXX) XXX-XXXX", length: 10 },
  { code: "+44", name: "UK", flag: "🇬🇧", format: "XXXX XXXXXX", length: 10 },
  { code: "+61", name: "Australia", flag: "🇦🇺", format: "XXX XXX XXX", length: 9 },
  { code: "+49", name: "Germany", flag: "🇩🇪", format: "XXX XXXXXXX", length: 10 },
  { code: "+33", name: "France", flag: "🇫🇷", format: "X XX XX XX XX", length: 10 },
];

/** Spam hardening *************************************************************/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,24}$/;
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com","yopmail.com","guerrillamail.com","10minutemail.com",
  "tempmail.com","tempmailo.com","discard.email","sharklasers.com",
  "trashmail.com","fakeinbox.com","getnada.com","inboxbear.com",
  "mintemail.com","moakt.com","maildrop.cc","throwawaymail.com",
  "mytemp.email","spambog.com","mail7.io","fakemail.com"
]);

function isDisposable(email="") {
  const domain = email.split("@")[1]?.toLowerCase() || "";
  return DISPOSABLE_DOMAINS.has(domain);
}

/** COMPONENT *******************************************************************/
export default function MultiStepForm() {
  const [data, setData] = React.useState({
    countryCode: "+1"
  });
  const [step, setStep] = React.useState(0);
  const [touchedError, setTouchedError] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");
  const [interactions, setInteractions] = React.useState(0);
  const [errorShake, setErrorShake] = React.useState(false);
  const [successPulse, setSuccessPulse] = React.useState(false);
  const [completedSteps, setCompletedSteps] = React.useState(new Set()); // TRACK COMPLETED STEPS
  const loadTimeRef = React.useRef(Date.now());
  const navigate = useNavigate();

  const total = steps.length;
  const current = steps[step];

  // Add slider styles and enhanced animations
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = sliderStyles;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  // autofocus for text steps
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (current.type === "tel" || current.type === "email" || current.type === "contact" || current.type === "personal") {
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.setSelectionRange?.(999, 999);
      }, 200);
    }
  }, [step]);

  const bumpInteractions = () => setInteractions((n) => n + 1);
  const update = (key, value) => {
    bumpInteractions();
    setData((d) => ({ ...d, [key]: value }));
    // Clear error state when user starts typing/selecting
    if (touchedError) {
      setTouchedError(false);
    }
  };

  /** STRICT VALIDATION - NO BYPASSING ******************************************/
  function validate(s) {
    if (!s) return false;
    
    if (s.type === "radio") {
      return Boolean(data[s.key]);
    }
    
    if (s.type === "checkbox") {
      return Boolean(data[s.key]?.length);
    }
    
    if (s.type === "slider") {
      return Boolean(data[s.key] && data[s.key] >= s.min);
    }
    
    if (s.type === "contact") {
      const zipOk = /^[0-9]{5}$/.test(data.zipcode || "");
      const selectedCountry = COUNTRY_CODES.find(c => c.code === data.countryCode);
      const phoneOk = new RegExp(`^[0-9]{${selectedCountry?.length || 10}}$`).test(data.phone || "");
      return zipOk && phoneOk;
    }
    
    if (s.type === "personal") {
      const firstNameOk = Boolean(data.firstName?.trim());
      const lastNameOk = Boolean(data.lastName?.trim());
      const email = data.email || "";
      const emailOk = EMAIL_REGEX.test(email);
      const saneDomain = !isDisposable(email);
      const optinOk = data.optin === true;
      return firstNameOk && lastNameOk && emailOk && saneDomain && optinOk;
    }
    
    return false;
  }
  const hasError = !validate(current);

  /** VALIDATE SPECIFIC STEP BY INDEX ******************************************/
  function validateStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= steps.length) return false;
    const stepToValidate = steps[stepIndex];
    return validate(stepToValidate);
  }

  /** ERROR MESSAGES *************************************************************/
  function getErrorMessage() {
    if (!current) return "";
    
    if (current.type === "radio") return "Please choose an option to continue.";
    if (current.type === "checkbox") return "Pick at least one option.";
    if (current.type === "slider") return "Please select a debt amount to continue.";
    
    if (current.type === "contact") {
      const zipOk = /^[0-9]{5}$/.test(data.zipcode || "");
      const selectedCountry = COUNTRY_CODES.find(c => c.code === data.countryCode);
      const phoneOk = new RegExp(`^[0-9]{${selectedCountry?.length || 10}}$`).test(data.phone || "");
      
      if (!zipOk && !phoneOk) return "Please enter both zip code and phone number.";
      if (!zipOk) return "Enter a valid 5-digit zip.";
      if (!phoneOk) return "Enter a valid phone number.";
    }
    
    if (current.type === "personal") {
      if (!data.firstName?.trim()) return "Please enter your first name.";
      if (!data.lastName?.trim()) return "Please enter your last name.";
      if (!data.email?.trim()) return "Please enter your email address.";
      if (data.email && isDisposable(data.email)) return "Please use a real email (no disposable providers).";
      if (data.email && !EMAIL_REGEX.test(data.email)) return "Enter a valid email address.";
      if (!data.optin) return "Please agree to receive marketing communications.";
    }
    
    return "Please complete this field to continue.";
  }

  /** NAVIGATION WITH STRICT BLOCKING *******************************************/
  function guardedNext() {
    console.log("guardedNext called, validation:", validate(current));
    
    if (!validate(current)) {
      setTouchedError(true);
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
      return;
    }
    
    // Mark current step as completed
    setCompletedSteps(prev => new Set([...prev, step]));
    
    setTouchedError(false);
    setSuccessPulse(true);
    setTimeout(() => setSuccessPulse(false), 600);
    
    setTimeout(() => {
      setStep((s) => Math.min(s + 1, total - 1));
    }, 200);
  }

  function prev() {
    setTouchedError(false);
    setStep((s) => Math.max(s - 1, 0));
  }

  /** STRICT JUMP TO - ONLY ALLOW VALID NAVIGATION *****************************/
  function jumpTo(targetIndex) {
    console.log("jumpTo called:", targetIndex, "current:", step, "completed:", Array.from(completedSteps));
    
    // Block jumping ahead unless:
    // 1. Going backward to a previous step, OR  
    // 2. Going to the very next step AND current step is valid
    
    if (targetIndex < step) {
      // Going backward - always allowed
      setTouchedError(false);
      setStep(targetIndex);
      return;
    }
    
    if (targetIndex === step) {
      // Clicking current step - do nothing
      return;
    }
    
    if (targetIndex === step + 1) {
      // Trying to go to next step - must validate current step first
      if (!validate(current)) {
        setTouchedError(true);
        setErrorShake(true);
        setTimeout(() => setErrorShake(false), 500);
        return; // BLOCK
      }
      
      // Current step is valid - allow advance
      setCompletedSteps(prev => new Set([...prev, step]));
      setTouchedError(false);
      setStep(targetIndex);
      return;
    }
    
    // Trying to jump multiple steps ahead - BLOCK
    console.log("Blocked: Cannot jump multiple steps ahead");
    setTouchedError(true);
    setErrorShake(true);
    setTimeout(() => setErrorShake(false), 500);
  }

  /** Helpers: map values to labels and build pretty Q/A fields ***************/
  const labelFor = (stepKey, value) => {
    const st = steps.find((s) => s.key === stepKey);
    if (!st?.options) return value ?? "";
    const found = st.options.find((o) => o.value === value);
    return found?.label ?? value ?? "";
  };
  const labelsForArray = (stepKey, values) =>
    (values || []).map((v) => labelFor(stepKey, v));

  /** SUBMIT *********************************************************************/
  async function submit(e) {
    e?.preventDefault?.();
    console.log("Submit called, validation:", validate(current));
    
    const dwell = Date.now() - loadTimeRef.current;
    const last = Number(localStorage.getItem("lastSubmitTs") || "0");
    const cooldownOk = Date.now() - last > 60_000;

    if (!validate(current)) {
      setTouchedError(true);
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
      return;
    }
    
    if (honeypot.trim() !== "") {
      setSubmitError("Submission flagged as automated.");
      return;
    }
    if (dwell < 2500 || interactions < 2) {
      setSubmitError("Submission looked automated. Please try again.");
      return;
    }
    if (!cooldownOk) {
      setSubmitError("Please wait a moment before trying again.");
      return;
    }

    const basePayload = {
      debtAmount: data.debtAmount || "",
      assets: Array.isArray(data.assets) ? data.assets.join(", ") : "",
      employmentStatus: data.employmentStatus || "",
      struggles: Array.isArray(data.struggles) ? data.struggles.join(", ") : "",
      debtTypes: Array.isArray(data.debtTypes) ? data.debtTypes.join(", ") : "",
      zipcode: data.zipcode || "",
      countryCode: data.countryCode || "",
      phone: data.phone || "",
      firstName: data.firstName || "",
      lastName: data.lastName || "",
      email: data.email || "",
      optin: !!data.optin,
    };

    const prettyQA = {};
    steps.forEach((s, idx) => {
      const qKey = `Q${idx + 1}. ${s.title}`;
      let answer = "";
      if (s.type === "radio") {
        answer = labelFor(s.key, data[s.key]);
      } else if (s.type === "checkbox") {
        answer = labelsForArray(s.key, data[s.key]).join(", ");
      } else if (s.type === "slider") {
        answer = `$${((data[s.key] || 0) / 1000).toFixed(0)}K`;
      } else if (s.type === "contact") {
        answer = `Zip: ${data.zipcode || ""}, Phone: ${data.countryCode || ""}${data.phone || ""}`;
      } else if (s.type === "personal") {
        answer = `${data.firstName || ""} ${data.lastName || ""}, ${data.email || ""}`;
      } else {
        answer = data[s.key] ?? "";
      }
      prettyQA[qKey] = answer;
    });

    const meta = {
      _subject: "Debt Protection Quiz submission",
      _page: typeof window !== "undefined" ? window.location.href : "",
      _referrer: typeof document !== "undefined" ? document.referrer : "",
      _userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
      _time: new Date().toISOString(),
      _replyto: data.email || "",
      _dwellMs: String(dwell),
      _interactions: String(interactions),
    };

    const formData = new FormData();
    Object.entries({ ...basePayload, ...prettyQA, ...meta }).forEach(([k, v]) =>
      formData.append(k, v ?? "")
    );
    formData.append("_gotcha", honeypot);

    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        mode: "cors",
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Form submit failed (${res.status})`);
      }
      localStorage.setItem("lastSubmitTs", String(Date.now()));
      navigate("/loading", { replace: true });
    } catch (err) {
      setSubmitError("Something went wrong sending your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  /** KEYBOARD: ENTER = next or submit *****************************************/
  function handleKeyDown(e) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (step < total - 1) guardedNext();
    else submit(e);
  }

  /** RADIO CHANGE - NO AUTO ADVANCE *******************************************/
  function onRadioChange(k, v) {
    console.log("Radio changed:", k, v);
    bumpInteractions();
    setData((d) => ({ ...d, [k]: v }));
    setTouchedError(false);
  }

  /** CHECKBOX + "All of the above" *********************************************/
  function onCheckboxToggle(k, v, checked) {
    console.log("Checkbox toggled:", k, v, checked);
    bumpInteractions();
    const opts = steps.find((s) => s.key === k)?.options || [];
    const allValues = opts.map((o) => o.value);
    const indivValues = allValues.filter((x) => x !== "all");
    let set = new Set(data[k] || []);
    if (v === "all") {
      set = checked ? new Set(indivValues.concat("all")) : new Set();
    } else {
      checked ? set.add(v) : set.delete(v);
      if (indivValues.every((x) => set.has(x))) set.add("all");
      else set.delete("all");
    }
    update(k, Array.from(set));
  }

  /** Handle "None of the above" for assets *************************************/
  function onAssetsCheckboxToggle(k, v, checked) {
    console.log("Assets checkbox toggled:", k, v, checked);
    bumpInteractions();
    let set = new Set(data[k] || []);
    if (v === "none") {
      set = checked ? new Set(["none"]) : new Set();
    } else {
      if (checked) {
        set.delete("none");
        set.add(v);
      } else {
        set.delete(v);
      }
    }
    update(k, Array.from(set));
  }

  /** PROGRESS BAR **************************************************************/
  const pct = total > 1 ? Math.round((step / (total - 1)) * 100) : 0;

  /** ENHANCED ANIMATION VARIANTS ***********************************************/
  const stepVariants = {
    initial: { opacity: 0, x: 30, scale: 0.95 },
    animate: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { 
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1]
      } 
    },
    exit: { 
      opacity: 0, 
      x: -30, 
      scale: 0.95,
      transition: { 
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      } 
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md mx-auto">
      {/* PROGRESS */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate-600">
            Step {step + 1} of {total}
          </span>
          <span className="text-sm font-medium text-slate-600">{pct}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-3">
          {Array.from({ length: total }).map((_, i) => {
            // FIXED PROGRESS LOGIC - Only show complete if actually completed AND valid
            const isCompleted = completedSteps.has(i) && validateStep(i);
            const isActive = i === step;
            
            const state = isCompleted ? "complete" : isActive ? "active" : "idle";
            const classes =
              state === "complete"
                ? "bg-emerald-500 border-emerald-500 text-white cursor-pointer"
                : state === "active"
                ? "border-blue-500 text-blue-600 bg-white cursor-pointer"
                : "border-slate-200 text-slate-300 bg-white cursor-pointer";
            
            return (
              <motion.button
                key={i}
                onClick={() => jumpTo(i)}
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${classes}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {state === "complete" ? "✓" : i + 1}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* STEPS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={stepVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className={`min-h-[300px] ${errorShake ? 'error-shake' : ''} ${successPulse ? 'success-pulse' : ''}`}
        >
          {/* Hidden anti-bot field */}
          <input
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ display: "none" }}
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-2 text-center">
                {current.title}
              </h3>
              {current.subtitle && (
                <p className="text-slate-600 text-sm mb-4 text-center">
                  {current.subtitle}
                </p>
              )}

              {/* ERROR MESSAGE - Centered like live website */}
              {touchedError && hasError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-4"
                >
                  <p className="text-red-500 text-sm font-medium">
                    {getErrorMessage()}
                  </p>
                </motion.div>
              )}

              {/* SLIDER */}
              {current.type === "slider" && (
                <div className="space-y-6">
                  <div className="text-center">
                    <motion.div 
                      className="text-4xl font-bold text-blue-600 mb-2"
                      key={data[current.key]}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      ${((data[current.key] || current.min) / 1000).toFixed(0)}K
                    </motion.div>
                    <p className="text-slate-600 text-sm">Debt Amount</p>
                  </div>
                  
                  <div className="px-4">
                    <input
                      type="range"
                      min={current.min}
                      max={current.max}
                      step={current.step}
                      value={data[current.key] || current.min}
                      onChange={(e) => {
                        console.log("Slider changed:", e.target.value);
                        bumpInteractions();
                        update(current.key, parseInt(e.target.value));
                      }}
                      className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                          ((data[current.key] || current.min) - current.min) / (current.max - current.min) * 100
                        }%, #e2e8f0 ${
                          ((data[current.key] || current.min) - current.min) / (current.max - current.min) * 100
                        }%, #e2e8f0 100%)`
                      }}
                    />
                    <div className="flex justify-between text-xs text-slate-500 mt-2">
                      <span>$1K</span>
                      <span>$100K+</span>
                    </div>
                  </div>
                </div>
              )}

              {/* RADIO */}
              {current.type === "radio" && (
                <div className="space-y-3">
                  {current.options.map((op, idx) => {
                    const checked = data[current.key] === op.value;
                    return (
                      <motion.label
                        key={op.value}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300 ${
                          checked ? "border-blue-500 bg-blue-50" : 
                          touchedError && hasError ? "border-red-300" : "border-slate-200"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input
                          type="radio"
                          value={op.value}
                          onChange={() => onRadioChange(current.key, op.value)}
                          checked={checked}
                          className="sr-only"
                        />
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                checked ? "border-blue-500 bg-blue-500" : "border-slate-300"
                              }`}
                            >
                              {checked && (
                                <motion.div 
                                  className="w-2 h-2 bg-white rounded-full"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ duration: 0.2 }}
                                />
                              )}
                            </div>
                            <span className="font-medium text-slate-700">
                              {op.label}
                            </span>
                          </div>
                          <span className="text-blue-500 font-medium">➜</span>
                        </div>
                      </motion.label>
                    );
                  })}
                </div>
              )}

              {/* CHECKBOX */}
              {current.type === "checkbox" && (
                <div className="space-y-3">
                  {current.options.map((op, idx) => {
                    const set = new Set(data[current.key] || []);
                    const checked = set.has(op.value);
                    const isAssetsQuestion = current.key === "assets";
                    
                    return (
                      <motion.label
                        key={op.value}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300 ${
                          checked ? "border-blue-500 bg-blue-50" : 
                          touchedError && hasError ? "border-red-300" : "border-slate-200"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input
                          type="checkbox"
                          value={op.value}
                          onChange={(e) => 
                            isAssetsQuestion 
                              ? onAssetsCheckboxToggle(current.key, op.value, e.target.checked)
                              : onCheckboxToggle(current.key, op.value, e.target.checked)
                          }
                          checked={checked}
                          className="sr-only"
                        />
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              checked ? "border-blue-500 bg-blue-500" : "border-slate-300"
                            }`}
                          >
                            {checked && (
                              <motion.svg 
                                className="w-3 h-3 text-white" 
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </motion.svg>
                            )}
                          </div>
                          <span className="font-medium text-slate-700">
                            {op.label}
                          </span>
                        </div>
                      </motion.label>
                    );
                  })}
                </div>
              )}

              {/* CONTACT TYPE - Zip Code + Phone Number with Country Code */}
              {current.type === "contact" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Zip Code
                    </label>
                    <input
                      ref={inputRef}
                      type="text"
                      placeholder="Enter 5-digit zip code"
                      value={data.zipcode || ""}
                      onChange={(e) => {
                        bumpInteractions();
                        const digits = e.target.value.replace(/\D+/g, "").slice(0, 5);
                        update("zipcode", digits);
                      }}
                      onKeyDown={handleKeyDown}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 ${
                        touchedError && !(/^[0-9]{5}$/.test(data.zipcode || "")) ? 
                        "border-red-500 bg-red-50" : "border-slate-200"
                      }`}
                      autoComplete="postal-code"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Phone Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={data.countryCode || "+1"}
                        onChange={(e) => {
                          bumpInteractions();
                          update("countryCode", e.target.value);
                          update("phone", "");
                        }}
                        className="px-3 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 bg-white min-w-[120px]"
                      >
                        {COUNTRY_CODES.map((country) => (
                          <option key={country.code} value={country.code}>
                            {country.flag} {country.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        placeholder={COUNTRY_CODES.find(c => c.code === (data.countryCode || "+1"))?.format || "Enter phone number"}
                        value={data.phone || ""}
                        onChange={(e) => {
                          bumpInteractions();
                          const selectedCountry = COUNTRY_CODES.find(c => c.code === (data.countryCode || "+1"));
                          const maxLength = selectedCountry?.length || 10;
                          const numbers = e.target.value.replace(/\D+/g, "").slice(0, maxLength);
                          update("phone", numbers);
                        }}
                        onKeyDown={handleKeyDown}
                        className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 ${
                          touchedError && hasError ? "border-red-500 bg-red-50" : "border-slate-200"
                        }`}
                        autoComplete="tel"
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {COUNTRY_CODES.find(c => c.code === (data.countryCode || "+1"))?.name} format: {COUNTRY_CODES.find(c => c.code === (data.countryCode || "+1"))?.format}
                    </p>
                  </div>
                </div>
              )}

              {/* PERSONAL TYPE - First Name + Last Name + Email */}
              {current.type === "personal" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">
                        First Name
                      </label>
                      <input
                        ref={inputRef}
                        type="text"
                        placeholder="First Name"
                        value={data.firstName || ""}
                        onChange={(e) => {
                          bumpInteractions();
                          update("firstName", e.target.value);
                        }}
                        onKeyDown={handleKeyDown}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 ${
                          touchedError && !data.firstName?.trim() ? "border-red-500 bg-red-50" : "border-slate-200"
                        }`}
                        autoComplete="given-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        placeholder="Last Name"
                        value={data.lastName || ""}
                        onChange={(e) => {
                          bumpInteractions();
                          update("lastName", e.target.value);
                        }}
                        onKeyDown={handleKeyDown}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 ${
                          touchedError && !data.lastName?.trim() ? "border-red-500 bg-red-50" : "border-slate-200"
                        }`}
                        autoComplete="family-name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={data.email || ""}
                      onChange={(e) => {
                        bumpInteractions();
                        update("email", e.target.value);
                      }}
                      onKeyDown={handleKeyDown}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 ${
                        touchedError && (!data.email?.trim() || !EMAIL_REGEX.test(data.email || "") || isDisposable(data.email || "")) ? 
                        "border-red-500 bg-red-50" : "border-slate-200"
                      }`}
                      autoComplete="email"
                    />
                  </div>
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="optin"
                      checked={data.optin || false}
                      onChange={(e) => {
                        bumpInteractions();
                        update("optin", e.target.checked);
                      }}
                      className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="optin" className="text-sm text-slate-600">
                      I agree to receive marketing communications.
                    </label>
                  </div>
                </div>
              )}

              {/* INFO BAR */}
              {current.info && (
                <motion.div 
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3 mt-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-sm text-slate-600 text-center">{current.info}</p>
                </motion.div>
              )}
            </div>
          </div>

          {/* SUBMIT ERROR (if any) */}
          {submitError && (
            <motion.div 
              className="text-red-500 text-sm mt-4 p-3 bg-red-50 border border-red-200 rounded text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {submitError}
            </motion.div>
          )}

          {/* NAV BUTTONS - ALWAYS SHOW NEXT BUTTON */}
          <div className="flex justify-between items-center mt-6">
            {step > 0 ? (
              <motion.button
                onClick={prev}
                className="px-4 py-2 text-slate-600 hover:text-slate-800 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← Back
              </motion.button>
            ) : (
              <div></div>
            )}
            
            {step < total - 1 ? (
              <motion.button
                onClick={guardedNext}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium transition-all hover:bg-blue-700"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Next →
              </motion.button>
            ) : (
              <motion.button
                onClick={submit}
                disabled={submitting}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  submitting
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
                whileHover={submitting ? {} : { scale: 1.05 }}
                whileTap={submitting ? {} : { scale: 0.95 }}
              >
                {submitting ? (
                  <span className="flex items-center space-x-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                    </svg>
                    <span>Submitting...</span>
                  </span>
                ) : (
                  "Get My Results"
                )}
              </motion.button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}