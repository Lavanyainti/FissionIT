// src/components/MultiStepForm.jsx
import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/** FORM DEFINITION ***********************************************************/
const steps = [
  {
    key: "debtAmount",
    title: "How much unsecured debt do you have?",
    type: "radio",
    options: [
      { label: "Under $5,000", value: "<5000" },
      { label: "$5,000–$10,000", value: "5000-10000" },
      { label: "$10,000–$20,000", value: "10000-20000" },
      { label: "$20,000+", value: ">20000" },
      { label: "Not sure", value: "not-sure" },
    ],
    info: "🛡️ Helping People Like You Since 2007",
  },
  {
    key: "homeOwner",
    title: "Do you currently own a home?",
    type: "radio",
    options: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
      { label: "Prefer not to say", value: "prefer-not-to-say" },
    ],
    info: "📌 Homeowners may qualify for additional debt relief options.",
  },
  {
    key: "employmentStatus",
    title: "Are you currently employed?",
    type: "radio",
    options: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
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
    info: "💬 “I was paying $623/month... Now I pay $162 and I can finally breathe.”",
  },
  {
    key: "inProgram",
    title: "Are you in a debt relief or bankruptcy program?",
    type: "radio",
    options: [
      { label: "No", value: "no" },
      { label: "Yes", value: "yes" },
    ],
    info: "💡 Over 72% of Americans have more than $10,000 in debt. You’re not alone.",
  },
  {
    key: "zipcode",
    title: "What’s your zip code?",
    type: "tel",
    pattern: "[0-9]{5}",
    placeholder: "Enter 5-digit zip code",
    info: "📌 Programs vary by location. This helps us check eligibility.",
  },
  {
    key: "email",
    title: "You’re One Click Away!",
    subtitle: "Where should we send your free eligibility summary?",
    type: "email",
    info: "🔒 100% secure. 🚫 No spam. ✅ No obligations.",
  },
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xanjbawz";

/** Spam hardening ************************************************************/
// very-strict email pattern (no spaces, one @, sane TLD)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,24}$/;
// throwaway providers we reject client-side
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

/** COMPONENT *****************************************************************/
export default function MultiStepForm() {
  const [data, setData] = React.useState({});
  const [step, setStep] = React.useState(0);
  const [touchedError, setTouchedError] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState("");
  const [honeypot, setHoneypot] = React.useState(""); // hidden _gotcha
  const [interactions, setInteractions] = React.useState(0); // basic human signal
  const loadTimeRef = React.useRef(Date.now());
  const navigate = useNavigate();

  const total = steps.length;
  const current = steps[step];

  // autofocus for text steps
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (current.type === "tel" || current.type === "email") {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange?.(999, 999);
    }
  }, [step]); // eslint-disable-line

  const bumpInteractions = () => setInteractions((n) => n + 1);
  const update = (key, value) => {
    bumpInteractions();
    setData((d) => ({ ...d, [key]: value }));
  };

  /** VALIDATION **************************************************************/
  function validate(s) {
    if (!s) return true;
    if (s.type === "radio") return Boolean(data[s.key]);
    if (s.type === "checkbox") return Boolean(data[s.key]?.length);
    if (s.key === "zipcode") return /^[0-9]{5}$/.test(data.zipcode || "");
    if (s.key === "email") {
      const email = data.email || "";
      const emailOk = EMAIL_REGEX.test(email);
      const saneDomain = !isDisposable(email);
      const optinOk = data.optin === true;
      return emailOk && saneDomain && optinOk;
    }
    return true;
  }
  const hasError = !validate(current);

  /** NAVIGATION **************************************************************/
  function guardedNext() {
    if (!validate(current)) {
      setTouchedError(true);
      return;
    }
    setTouchedError(false);
    setStep((s) => Math.min(s + 1, total - 1));
  }
  function prev() {
    setTouchedError(false);
    setStep((s) => Math.max(s - 1, 0));
  }
  function jumpTo(index) {
    setTouchedError(false);
    setStep(() => Math.max(0, Math.min(index, total - 1)));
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

  /** SUBMIT ******************************************************************/
  async function submit(e) {
    e?.preventDefault?.();
    // bot heuristics that don't alter UI:
    const dwell = Date.now() - loadTimeRef.current;
    const last = Number(localStorage.getItem("lastSubmitTs") || "0");
    const cooldownOk = Date.now() - last > 60_000; // 60s between submits

    if (!validate(current)) {
      setTouchedError(true);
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

    // Base machine-friendly payload (keep for exports/automation)
    const basePayload = {
      debtAmount: data.debtAmount || "",
      homeOwner: data.homeOwner || "",
      employmentStatus: data.employmentStatus || "",
      struggles: Array.isArray(data.struggles) ? data.struggles.join(", ") : "",
      inProgram: data.inProgram || "",
      zipcode: data.zipcode || "",
      email: data.email || "",
      optin: !!data.optin,
    };

    // Human-friendly Q/A fields for the email (clear questions + readable answers)
    const prettyQA = {};
    steps.forEach((s, idx) => {
      const qKey = `Q${idx + 1}. ${s.title}`;
      let answer = "";
      if (s.type === "radio") {
        answer = labelFor(s.key, data[s.key]);
      } else if (s.type === "checkbox") {
        answer = labelsForArray(s.key, data[s.key]).join(", ");
      } else if (s.key === "zipcode") {
        answer = data.zipcode || "";
      } else if (s.key === "email") {
        answer = data.email || "";
      } else {
        answer = data[s.key] ?? "";
      }
      prettyQA[qKey] = answer;
    });

    // Meta fields for context
    const meta = {
      _subject: "Debt Protection Quiz submission",
      _page: typeof window !== "undefined" ? window.location.href : "",
      _referrer: typeof document !== "undefined" ? document.referrer : "",
      _userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
      _time: new Date().toISOString(),
      _replyto: data.email || "",
      // include simple anti-bot signals (not visible to users)
      _dwellMs: String(dwell),
      _interactions: String(interactions),
    };

    // Build FormData for Formspree (preferred over raw JSON)
    const formData = new FormData();
    Object.entries({ ...basePayload, ...prettyQA, ...meta }).forEach(([k, v]) =>
      formData.append(k, v ?? "")
    );
    // honeypot (bots will often fill this)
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

  /** KEYBOARD: ENTER = next or submit ****************************************/
  function handleKeyDown(e) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (step < total - 1) guardedNext();
    else submit(e);
  }

  /** AUTO-ADVANCE ON RADIO ***************************************************/
  function onRadioChange(k, v) {
    bumpInteractions();
    setData((d) => ({ ...d, [k]: v }));
    requestAnimationFrame(() => {
      setStep((s) => Math.min(s + 1, total - 1));
    });
  }

  /** CHECKBOX + "All of the above" *******************************************/
  function onCheckboxToggle(k, v, checked) {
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

  /** PROGRESS BAR ************************************************************/
  const pct = total > 1 ? Math.round((step / (total - 1)) * 100) : 0;

  /** ANIMATION VARIANTS ******************************************************/
  const stepVariants = {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.35 } },
    exit: { opacity: 0, x: -24, transition: { duration: 0.25 } },
  };

  return (
    <section className="card p-4 sm:p-6 md:p-8" aria-live="polite">
      {/* PROGRESS */}
      <div className="relative mb-6">
        <div className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent-soft)] to-black/10" />
        <motion.div
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-brand-500"
          style={{ width: `${pct}%` }}
          aria-hidden="true"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "tween", duration: 0.3 }}
        />
        <div className="relative z-10 flex justify-between">
          {Array.from({ length: total }).map((_, i) => {
            const state = i < step ? "complete" : i === step ? "active" : "idle";
            const classes =
              state === "complete"
                ? "bg-emerald-500 border-emerald-500 text-white"
                : state === "active"
                ? "border-brand-500 text-brand-600 bg-white"
                : "border-slate-200 text-slate-300 bg-white";
            return (
              <button
                key={i}
                type="button"
                className={`w-7 h-7 md:w-9 md:h-9 rounded-full grid place-items-center border-2 text-[0.6rem] md:text-sm font-bold shadow ${classes} select-none`}
                aria-current={state === "active" ? "step" : undefined}
                onClick={() => jumpTo(i)}
                title={`Step ${i + 1}`}
              >
                <span className={`${i < step ? "" : "hidden sm:inline"}`}>
                  {i < step ? "✔" : i + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEPS */}
      <form onSubmit={submit} onKeyDown={handleKeyDown} className="space-y-4" noValidate>
        {/* Hidden anti-bot field (no visual change) */}
        <input
          type="text"
          name="_gotcha"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          style={{ display: "none" }}
          tabIndex="-1"
          autoComplete="off"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          <motion.div key={current.key} variants={stepVariants} initial="initial" animate="animate" exit="exit">
            <motion.h3
              className="text-center text-[clamp(1.25rem,4.5vw,1.65rem)] font-extrabold text-slate-900"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
            >
              {current.title}
            </motion.h3>
            {current.subtitle && (
              <p className="text-center -mt-1 mb-3 text-slate-500">{current.subtitle}</p>
            )}

            {/* RADIO */}
            {current.type === "radio" && (
              <div className="grid gap-3 mt-4">
                {current.options.map((op, idx) => {
                  const checked = data[current.key] === op.value;
                  return (
                    <motion.label
                      key={op.value}
                      className={`group relative cursor-pointer font-bold rounded-xl border-2 p-3 flex items-center gap-3 transition
                        ${checked ? "bg-[var(--primary-color-light)] border-brand-500 text-brand-600 shadow" : "border-slate-200 bg-white text-slate-800 hover:border-brand-500"}`}
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.06 }}
                    >
                      <input
                        type="radio"
                        className="absolute opacity-0"
                        name={current.key}
                        value={op.value}
                        onChange={() => onRadioChange(current.key, op.value)}
                        checked={checked}
                        readOnly
                      />
                      <span
                        className={`relative inline-flex items-center justify-center w-5 h-5 rounded-full border-2 flex-shrink-0
                        ${checked ? "border-brand-500" : "border-slate-300"}`}
                      >
                        <motion.span
                          layout
                          initial={false}
                          animate={{ scale: checked ? 1 : 0 }}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          className="w-2.5 h-2.5 rounded-full bg-brand-500"
                        />
                        {checked && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 0.6, scale: 1.4 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 rounded-full bg-brand-500/20"
                          />
                        )}
                      </span>
                      <span>{op.label}</span>
                      <motion.span
                        className="ml-auto opacity-0 group-hover:opacity-100 text-brand-600"
                        initial={false}
                        animate={{ x: checked ? 4 : 0, opacity: checked ? 1 : 0.6 }}
                      >
                        ➜
                      </motion.span>
                    </motion.label>
                  );
                })}
                {touchedError && hasError && (
                  <p className="text-red-600 text-sm">Please choose an option to continue.</p>
                )}
              </div>
            )}

            {/* CHECKBOX */}
            {current.type === "checkbox" && (
              <div className="grid gap-3 mt-2">
                {current.options.map((op, idx) => {
                  const set = new Set(data[current.key] || []);
                  const checked = set.has(op.value);
                  return (
                    <motion.label
                      key={op.value}
                      className={`group relative cursor-pointer font-bold rounded-xl border-2 p-3 flex items-center gap-3 transition
                        ${checked ? "bg-[var(--primary-color-light)] border-brand-500 text-brand-600 shadow" : "border-slate-200 bg-white text-slate-800 hover:border-brand-500"}`}
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.06 }}
                    >
                      <input
                        type="checkbox"
                        className="absolute opacity-0"
                        name={`${current.key}[]`}
                        checked={checked}
                        onChange={(e) => onCheckboxToggle(current.key, op.value, e.target.checked)}
                        readOnly
                      />
                      <span
                        className={`relative inline-flex items-center justify-center w-5 h-5 rounded border-2 flex-shrink-0
                        ${checked ? "border-brand-500 bg-brand-500" : "border-slate-300 bg-white"}`}
                      >
                        <motion.svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          initial={false}
                          animate={{ opacity: checked ? 1 : 0, scale: checked ? 1 : 0.8 }}
                          transition={{ type: "spring", stiffness: 380, damping: 26 }}
                          className="text-white"
                        >
                          <path
                            fill="currentColor"
                            d="M20.285 6.709a1 1 0 0 0-1.414-1.418l-9.19 9.164-4.552-4.53a1 1 0 1 0-1.41 1.418l5.257 5.233a1 1 0 0 0 1.414 0l9.895-9.867z"
                          />
                        </motion.svg>
                      </span>
                      <span>{op.label}</span>
                    </motion.label>
                  );
                })}
                {touchedError && hasError && (
                  <p className="text-red-600 text-sm">Pick at least one option.</p>
                )}
              </div>
            )}

            {/* TEL */}
            {current.type === "tel" && (
              <div className="mt-2">
                <label htmlFor="zipcode" className="font-bold text-slate-800">
                  Enter 5-digit zip code
                </label>
                <input
                  ref={inputRef}
                  id="zipcode"
                  name="zipcode"
                  inputMode="numeric"
                  pattern={current.pattern}
                  maxLength={5}
                  placeholder={current.placeholder}
                  className={`mt-2 w-full rounded-lg border px-4 py-3 bg-white text-slate-900 placeholder-slate-400 caret-[hsl(var(--primary-hue),88%,46%)] focus:outline-none focus:ring-4 focus:ring-blue-200 ${
                    touchedError && hasError ? "border-red-500" : "border-slate-200"
                  }`}
                  value={data.zipcode || ""}
                  onChange={(e) => {
                    bumpInteractions();
                    const digits = e.target.value.replace(/\D+/g, "").slice(0, 5);
                    update("zipcode", digits);
                  }}
                />
                {touchedError && hasError && (
                  <p className="text-red-600 text-sm mt-1">Enter a valid 5-digit zip.</p>
                )}
              </div>
            )}

            {/* EMAIL */}
            {current.type === "email" && (
              <div className="space-y-3 mt-2">
                <div>
                  <label htmlFor="email" className="font-bold text-slate-800">
                    Email Address
                  </label>
                  <input
                    ref={inputRef}
                    id="email"
                    name="email"
                    type="email"
                    className="mt-2 w-full rounded-lg border px-4 py-3 bg-white text-slate-900 placeholder-slate-400 caret-[hsl(var(--primary-hue),88%,46%)] focus:outline-none focus:ring-4 focus:ring-blue-200 border-slate-200"
                    placeholder="you@example.com"
                    value={data.email || ""}
                    onChange={(e) => update("email", e.target.value)}
                  />
                </div>
                <label className="flex items-center gap-2 p-2">
                  <input
                    type="checkbox"
                    name="optin"
                    checked={!!data.optin}
                    onChange={(e) => update("optin", e.target.checked)}
                  />
                  <span className="text-slate-600 text-[0.95rem]">
                    I agree to receive marketing communications.
                  </span>
                </label>
                {touchedError && hasError && (
                  <p className="text-red-600 text-sm">
                    {(() => {
                      const email = data.email || "";
                      if (email && isDisposable(email)) return "Please use a real email (no disposable providers).";
                      if (email && !EMAIL_REGEX.test(email)) return "Enter a valid email address.";
                      if (!data.optin) return "Please agree to receive marketing communications.";
                      return "Please enter a valid email and agree to receive marketing communications.";
                    })()}
                  </p>
                )}
              </div>
            )}

            {/* INFO BAR */}
            {current.info && (
              <motion.div
                className="mt-4 rounded-xl border bg-[linear-gradient(180deg,var(--primary-color-light),#fff)] text-slate-700 p-3 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.05 }}
              >
                {current.info}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* SUBMIT ERROR (if any) */}
        {submitError && <div className="text-red-600 text-sm -mt-1">{submitError}</div>}

        {/* NAV BUTTONS: hidden on first step */}
        {step > 0 && (
          <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-between mt-4">
            <button
              type="button"
              onClick={prev}
              className="btn btn-ghost px-4 py-3 sm:min-w-[150px]"
              disabled={submitting}
            >
              Previous Step
            </button>
            {step < total - 1 ? (
              <button
                type="button"
                onClick={guardedNext}
                className="btn btn-primary px-6 py-3 sm:min-w-[200px]"
                disabled={submitting}
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-primary px-6 py-3 sm:min-w-[220px]"
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? "Submitting..." : "Get My Free Summary"}
              </button>
            )}
          </div>
        )}
      </form>
    </section>
  );
}
