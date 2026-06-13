const LAST_KEY = 'launchcheck_last_analysis';
const FORECAST_KEY = 'launchcheck_forecast';

const SCENARIOS_KEY = 'lc_scenarios';
const IDEAS_KEY = 'lc_ideas';

/* =========================
   LAST ANALYSIS
========================= */

export function saveLastAnalysis(payload) {
  try {
    localStorage.setItem(
      LAST_KEY,
      JSON.stringify({ ...payload, savedAt: Date.now() })
    );
  } catch {}
}

export function loadLastAnalysis() {
  try {
    const raw = localStorage.getItem(LAST_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/* =========================
   SCENARIOS (USER-SCOPED)
========================= */

export const saveScenario = (userEmail, scenario) => {
  const all = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '{}');

  if (!all[userEmail]) all[userEmail] = [];

  all[userEmail].push({
    ...scenario,
    id: Date.now(),
  });

  localStorage.setItem(SCENARIOS_KEY, JSON.stringify(all));
};

export const getScenarios = (userEmail) => {
  const all = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '{}');
  return userEmail ? all[userEmail] || [] : [];
};

export const deleteScenario = (userEmail, id) => {
  const all = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '{}');

  if (!all[userEmail]) return [];

  all[userEmail] = all[userEmail].filter((s) => s.id !== id);

  localStorage.setItem(SCENARIOS_KEY, JSON.stringify(all));

  return all[userEmail];
};

export const clearScenarios = (userEmail) => {
  const all = JSON.parse(localStorage.getItem(SCENARIOS_KEY) || '{}');

  if (userEmail) {
    delete all[userEmail];
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(all));
  } else {
    localStorage.removeItem(SCENARIOS_KEY);
  }
};

/* =========================
   FORECAST (GLOBAL OK)
========================= */

export function saveForecast(payload) {
  try {
    localStorage.setItem(
      FORECAST_KEY,
      JSON.stringify({ ...payload, savedAt: Date.now() })
    );
  } catch {}
}

export function loadForecast() {
  try {
    const raw = localStorage.getItem(FORECAST_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}