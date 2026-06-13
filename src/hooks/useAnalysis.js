import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { calculateRisk } from '../utils/riskCalculator';
import { generateSuggestions } from '../utils/suggestionEngine';
import { loadLastAnalysis, saveLastAnalysis } from '../utils/storage';

const LOADING_MS = 1600;

/**
 * Manages analysis state: loading gate, inputs, baseline for what-if, persistence.
 */
export function useAnalysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const stored = loadLastAnalysis();

  const initialInputs = location.state?.inputs ?? stored?.inputs ?? null;
  const baselineFromNav = location.state?.baselineRiskPercent;

  const [loading, setLoading] = useState(Boolean(initialInputs));
  const [inputs, setInputs] = useState(initialInputs);
  const [baselinePercent, setBaselinePercent] = useState(
    baselineFromNav ??
      stored?.baselineRiskPercent ??
      stored?.result?.riskPercent ??
      null,
  );

  useEffect(() => {
    if (!initialInputs) {
      navigate('/analyze', { replace: true });
      return;
    }

    setInputs(initialInputs);
    const timer = setTimeout(() => {
      const result = calculateRisk(initialInputs);
      const baseline =
        baselineFromNav ?? stored?.baselineRiskPercent ?? result.riskPercent;
      setBaselinePercent(baseline);
      setLoading(false);
      saveLastAnalysis({
        inputs: initialInputs,
        result,
        baselineRiskPercent: baseline,
        suggestions: generateSuggestions(initialInputs),
      });
    }, LOADING_MS);

    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const result = useMemo(
    () => (inputs ? calculateRisk(inputs) : null),
    [inputs],
  );

  const suggestions = useMemo(
    () => (inputs ? generateSuggestions(inputs) : []),
    [inputs],
  );

  useEffect(() => {
    if (!loading && inputs && result) {
      saveLastAnalysis({
        inputs,
        result,
        suggestions,
        baselineRiskPercent: baselinePercent ?? result.riskPercent,
      });
    }
  }, [inputs, loading, result, suggestions, baselinePercent]);

  return {
    loading,
    inputs,
    setInputs,
    result,
    suggestions,
    baselinePercent: baselinePercent ?? result?.riskPercent ?? 0,
  };
}
