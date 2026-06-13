import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../auth/auth.jsx";
import ProgressBar from "./ProgressBar";
import { FORM_STEPS, INDUSTRIES, EMPTY_INPUTS } from "../utils/riskCalculator";

const fieldConfig = {
  idea: {
    label: "Startup idea",
    type: "textarea",
    placeholder:
      "Describe your product, target customer, and core value proposition...",
    hint: "Be specific — we use this for your report and scenario name.",
  },
  industry: {
    label: "Industry",
    type: "select",
    options: INDUSTRIES,
    placeholder: "Select industry",
  },
  budget: {
    label: "Available budget",
    type: "radio",
    options: ["Low", "Medium", "High"],
  },
  team: {
    label: "Team size",
    type: "radio",
    options: ["Solo", "2-5", "5+"],
  },
  experience: {
    label: "Founder experience",
    type: "radio",
    options: ["Beginner", "Intermediate", "Expert"],
  },
  marketClarity: {
    label: "Do you have market clarity?",
    type: "radio",
    options: ["Yes", "No"],
  },
  competition: {
    label: "Competition level",
    type: "radio",
    options: ["Low", "Medium", "High"],
  },
};

function validateStep(stepIndex, data) {
  const fields = FORM_STEPS[stepIndex].fields;
  const errors = {};

  for (const field of fields) {
    const val = data[field]?.trim?.() ?? data[field];

    if (!val) {
      errors[field] = "This field is required";
    }

    if (field === "idea" && val && val.length < 10) {
      errors[field] =
        "Please describe your idea in at least 10 characters";
    }
  }

  return errors;
}

export default function MultiStepForm({ onSubmit }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState(EMPTY_INPUTS);
  const [errors, setErrors] = useState({});

  /* =========================
     🔥 CRITICAL FIX:
     Reset form when user changes (logout/login switch)
  ========================= */
  useEffect(() => {
    setData(EMPTY_INPUTS);
    setStep(0);
    setErrors({});
  }, [user]);

  const update = (field, value) => {
    setData((d) => ({ ...d, [field]: value }));

    setErrors((e) => {
      const next = { ...e };
      delete next[field];
      return next;
    });
  };

  const goNext = () => {
    const stepErrors = validateStep(step, data);

    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors);
      return;
    }

    if (step < FORM_STEPS.length - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    } else {
      onSubmit(data);
    }
  };

  const goBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    } else {
      navigate("/");
    }
  };

  const currentFields = FORM_STEPS[step].fields;
  const slideClass =
    direction > 0 ? "step-slide-forward" : "step-slide-back";

  return (
    <div className="mx-auto max-w-2xl">
      <ProgressBar steps={FORM_STEPS} currentStep={step} />

      <div className="glass-card rounded-2xl p-6 sm:p-8">
        {/* HEADER */}
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <Sparkles className="h-4 w-4" />
          </span>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Step {step + 1}
            </p>
            <h1 className="text-xl font-bold text-slate-900">
              {FORM_STEPS[step].title}
            </h1>
          </div>
        </div>

        {/* FIELDS */}
        <div key={step} className={`${slideClass} space-y-6`}>
          {currentFields.map((field) => {
            const cfg = fieldConfig[field];
            const err = errors[field];

            return (
              <div key={field}>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  {cfg.label}
                </label>

                {/* TEXTAREA */}
                {cfg.type === "textarea" && (
                  <textarea
                    value={data[field]}
                    onChange={(e) => update(field, e.target.value)}
                    placeholder={cfg.placeholder}
                    rows={4}
                    className={`input-field ${
                      err ? "input-field-error" : ""
                    }`}
                  />
                )}

                {/* SELECT */}
                {cfg.type === "select" && (
                  <select
                    value={data[field]}
                    onChange={(e) => update(field, e.target.value)}
                    className={`input-field ${
                      err ? "input-field-error" : ""
                    }`}
                  >
                    <option value="">{cfg.placeholder}</option>
                    {cfg.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}

                {/* RADIO */}
                {cfg.type === "radio" && (
                  <div className="grid gap-2 sm:grid-cols-3">
                    {cfg.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => update(field, opt)}
                        className={`radio-chip ${
                          data[field] === opt
                            ? "radio-chip-active"
                            : ""
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {cfg.hint && !err && (
                  <p className="mt-1.5 text-xs text-slate-500">
                    {cfg.hint}
                  </p>
                )}

                {err && (
                  <p className="mt-1.5 text-sm text-rose-600">
                    {err}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* ACTIONS */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <button type="button" onClick={goBack} className="btn-ghost">
            <ArrowLeft className="h-4 w-4" />
            {step === 0 ? "Cancel" : "Back"}
          </button>

          <button type="button" onClick={goNext} className="btn-primary">
            {step === FORM_STEPS.length - 1
              ? "Analyze risk"
              : "Continue"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}