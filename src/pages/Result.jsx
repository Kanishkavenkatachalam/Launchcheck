import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookmarkPlus,
  Download,
  Lightbulb,
  LineChart,
  PieChart,
  RotateCcw,
} from 'lucide-react';

import LoadingOverlay from '../components/LoadingOverlay';
import ResultCard from '../components/ResultCard';
import RiskMeter from '../components/RiskMeter';
import WhatIfPanel from '../components/WhatIfPanel';
import InputSummary from '../components/InputSummary';
import SuggestionIcon from '../components/SuggestionIcon';

import { getRiskColor } from '../utils/riskCalculator';
import { useAnalysis } from '../hooks/useAnalysis';
import { saveScenario } from '../utils/storage';
import { downloadReport, generateReport } from '../utils/reportGenerator';

import { useAuth, saveIdea } from '../auth/auth';

export default function Result() {
  const { loading, inputs, setInputs, result, suggestions, baselinePercent } =
    useAnalysis();

  const { user } = useAuth();

  const [savedToast, setSavedToast] = useState(false);

  // prevents duplicate saves (React StrictMode safe)
  const hasSavedRef = useRef(false);

  /* =========================
     DOWNLOAD REPORT
  ========================= */
  const handleDownload = () => {
    const text = generateReport({ inputs, result, suggestions });

    const slug = (inputs.idea || 'startup')
      .slice(0, 30)
      .replace(/\W+/g, '-');

    downloadReport(text, `launchcheck-${slug}.txt`);
  };

  /* =========================
     SAVE TO COMPARE (USER-BASED)
  ========================= */
  const handleSaveScenario = () => {
    if (!user) return;

    saveScenario(user.email, {
      name: inputs.idea?.slice(0, 50) || 'Untitled',
      inputs,
      riskPercent: result.riskPercent,
      riskLevel: result.riskLevel,
    });

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  /* =========================
     AUTO SAVE IDEA (USER-BASED)
  ========================= */
  useEffect(() => {
    if (!user || !inputs || !result) return;

    // prevent duplicate save in StrictMode
    if (hasSavedRef.current) return;

    saveIdea(user.email, {
      idea: inputs.idea,
      risk: result.riskPercent,
      level: result.riskLevel,
      inputs,
      createdAt: Date.now(),
    });

    hasSavedRef.current = true;
  }, [user, inputs, result]);

  /* =========================
     LOADING STATE
  ========================= */
  if (!inputs || loading || !result) {
    return <LoadingOverlay />;
  }

  const colors = getRiskColor(result.riskLevel);

  return (
    <div className="animate-fade-in space-y-8">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Analysis complete
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            {inputs.idea?.slice(0, 60) || 'Your startup'}
            {inputs.idea?.length > 60 ? '…' : ''}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {inputs.industry}
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap gap-2">

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:shadow-md"
          >
            <Download className="h-4 w-4" />
            Download report
          </button>

          <button
            type="button"
            onClick={handleSaveScenario}
            className="btn-primary !px-4 !py-2.5"
          >
            <BookmarkPlus className="h-4 w-4" />
            Save to compare
          </button>

          <Link
            to="/forecast"
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700"
          >
            <LineChart className="h-4 w-4" />
            Financial forecast
          </Link>

          <Link
            to="/analyze"
            className="btn-ghost"
          >
            <RotateCcw className="h-4 w-4" />
            New analysis
          </Link>

        </div>
      </div>

      {/* TOAST */}
      {savedToast && (
        <p className="animate-fade-in rounded-lg bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200">
          Scenario saved — view it in Compare.
        </p>
      )}

      {/* INPUT SUMMARY */}
      <section className="glass-card rounded-2xl p-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Your inputs
        </h2>
        <InputSummary inputs={inputs} />
      </section>

      {/* MAIN GRID */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* RISK CARD */}
        <ResultCard
          title="Risk overview"
          icon={PieChart}
          emoji="📊"
          className="lg:col-span-1"
        >
          <div className="flex flex-col items-center">
            <RiskMeter percent={result.riskPercent} level={result.riskLevel} />

            <span
              className={`mt-4 rounded-full px-4 py-1.5 text-sm font-bold ${colors.badge}`}
            >
              {result.riskLevel} risk
            </span>

            <p className="mt-4 text-center text-sm text-slate-600">
              {result.riskLevel === 'Low' &&
                'Strong fundamentals — focus on execution velocity.'}
              {result.riskLevel === 'Medium' &&
                'Address top risk factors before scaling spend.'}
              {result.riskLevel === 'High' &&
                'High exposure — prioritize validation and risk mitigation.'}
            </p>
          </div>
        </ResultCard>

        {/* RIGHT SIDE */}
        <div className="space-y-6 lg:col-span-2">

          {/* TOP RISKS */}
          <ResultCard title="Top risk factors" icon={AlertTriangle} emoji="⚠️">
            <ul className="space-y-4">
              {result.topRiskFactors.map((f, i) => (
                <li
                  key={f.key}
                  className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 hover:bg-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-bold text-slate-400">
                    {i + 1}
                  </span>

                  <div className="flex-1">
                    <p className="font-semibold">{f.label}</p>
                    <p className="text-sm text-slate-500">
                      {f.value} · impact ~{f.contribution}%
                    </p>

                    <div className="mt-2 h-1.5 rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full ${
                          f.severity === 'high'
                            ? 'bg-rose-500'
                            : f.severity === 'medium'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${f.score}%` }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </ResultCard>

          {/* SUGGESTIONS */}
          <ResultCard title="Smart suggestions" icon={Lightbulb} emoji="💡">
            <ul className="space-y-4">
              {suggestions.map((s, i) => (
                <li
                  key={s.id}
                  className="flex gap-4 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600">
                    <SuggestionIcon name={s.icon} />
                  </span>

                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="text-sm text-slate-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ResultCard>

        </div>
      </div>

      {/* WHAT IF PANEL */}
      <WhatIfPanel
        inputs={inputs}
        baselinePercent={baselinePercent}
        onChange={setInputs}
      />
    </div>
  );
}