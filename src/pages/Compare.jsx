import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, Plus, Trash2 } from 'lucide-react';

import CompareBarChart from '../components/CompareBarChart';
import { getRiskColor } from '../utils/riskCalculator';

import {
  clearScenarios,
  deleteScenario,
  getScenarios,
} from '../utils/storage';

import { useAuth } from '../auth/auth';

export default function Compare() {
  const { user } = useAuth();
  const [scenarios, setScenarios] = useState([]);

  const refresh = () => {
    if (!user) return;
    setScenarios(getScenarios(user.email));
  };

  useEffect(() => {
    refresh();
  }, [user]);

  const handleDelete = (id) => {
    deleteScenario(user.email, id);
    refresh();
  };

  const handleClear = () => {
    if (window.confirm('Remove all saved scenarios?')) {
      clearScenarios(user.email);
      refresh();
    }
  };

  if (!user) return null;

  if (scenarios.length === 0) {
    return (
      <div className="animate-fade-in mx-auto max-w-lg text-center">
        <GitCompare className="mx-auto h-10 w-10 text-indigo-500" />
        <h1 className="mt-6 text-2xl font-bold">Compare scenarios</h1>
        <p className="mt-3 text-slate-600">
          Save startup ideas to compare them.
        </p>

        <Link
          to="/analyze"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white"
        >
          <Plus className="h-4 w-4" />
          Run analysis
        </Link>
      </div>
    );
  }

  const sorted = [...scenarios].sort(
    (a, b) => (a.riskPercent ?? 0) - (b.riskPercent ?? 0),
  );

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex justify-between">
        <h1 className="text-2xl font-bold">Compare scenarios</h1>

        <button
          onClick={handleClear}
          className="rounded-xl border px-4 py-2 text-sm"
        >
          Clear all
        </button>
      </div>

      <CompareBarChart scenarios={sorted} />

      <div className="mt-8 space-y-3">
        {sorted.map((s) => {
          const colors = getRiskColor(s.riskLevel);

          return (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border p-4"
            >
              <div>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-gray-500">
                  {s.riskPercent}% ({s.riskLevel})
                </p>
              </div>

              <button
                onClick={() => handleDelete(s.id)}
                className="text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}