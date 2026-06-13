import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DollarSign,
  Download,
  LineChart,
  PiggyBank,
  Target,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import FinancialForm from '../components/FinancialForm';
import ForecastCard from '../components/ForecastCard';
import ForecastCharts from '../components/ForecastCharts';
import BreakEvenIndicator from '../components/BreakEvenIndicator';
import InsightCard, { InvestorRecommendations } from '../components/InsightCard';
import ForecastWhatIf from '../components/ForecastWhatIf';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  calculateForecast,
  EMPTY_FORECAST_INPUTS,
} from '../utils/financialCalculator';
import { generateForecastInsights } from '../utils/forecastInsights';
import {
  downloadFinancialReport,
  generateFinancialReport,
} from '../utils/financialReportGenerator';
import { loadForecast, saveForecast } from '../utils/storage';

export default function FinancialForecast() {
  const saved = loadForecast();
  const [inputs, setInputs] = useState(saved?.inputs ?? { ...EMPTY_FORECAST_INPUTS });
  const [showDashboard, setShowDashboard] = useState(Boolean(saved?.result));
  const [loading, setLoading] = useState(false);
  const [baselineProfit, setBaselineProfit] = useState(
    saved?.baselineProfit ?? saved?.result?.totalProfit ?? 0,
  );

  const result = useMemo(
    () => (showDashboard ? calculateForecast(inputs) : null),
    [inputs, showDashboard],
  );

  const insights = useMemo(
    () => (result ? generateForecastInsights(inputs, result) : null),
    [inputs, result],
  );

  useEffect(() => {
    if (result && showDashboard) {
      saveForecast({ inputs, result, baselineProfit });
    }
  }, [inputs, result, showDashboard, baselineProfit]);

  const runForecast = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const next = calculateForecast(inputs);
      setBaselineProfit(next.totalProfit);
      setShowDashboard(true);
      setLoading(false);
      saveForecast({ inputs, result: next, baselineProfit: next.totalProfit });
    }, 900);
  }, [inputs]);

  const handleDownload = () => {
    if (!result || !insights) return;
    const text = generateFinancialReport(inputs, result, insights);
    downloadFinancialReport(text);
  };

  if (loading) {
    return <LoadingOverlay message="Building your financial model…" />;
  }

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <LineChart className="h-3.5 w-3.5" />
            Finance simulator
          </span>
          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Financial Forecast
          </h1>
          <p className="mt-2 max-w-xl text-slate-600">
            Investor-grade projections for revenue, burn, break-even, and sustainability.
          </p>
        </div>
        {showDashboard && result && (
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:shadow-md"
          >
            <Download className="h-4 w-4" />
            Download financial report
          </button>
        )}
      </div>

      <FinancialForm
        inputs={inputs}
        onChange={setInputs}
        onSubmit={runForecast}
      />

      {!showDashboard && (
        <div className="glass-card rounded-2xl p-12 text-center">
          <PiggyBank className="mx-auto h-12 w-12 text-indigo-300" />
          <h2 className="mt-4 text-lg font-semibold text-slate-900">No forecast yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Set your assumptions above and run the simulator to see charts, break-even analysis,
            and investor insights.
          </p>
        </div>
      )}

      {showDashboard && result && insights && (
        <>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <ForecastCard
              title="Total revenue"
              value={result.totalRevenue}
              format="currency"
              icon={TrendingUp}
              variant="revenue"
            />
            <ForecastCard
              title="Total expenses"
              value={result.totalExpenses}
              format="currency"
              icon={Wallet}
              variant="expenses"
            />
            <ForecastCard
              title="Net profit"
              value={result.totalProfit}
              format="currency"
              icon={DollarSign}
              variant="profit"
              subtext="After initial investment"
            />
            <ForecastCard
              title="Break-even"
              value={
                result.breakEvenMonth
                  ? `Month ${result.breakEvenMonth}`
                  : 'Not reached'
              }
              format="text"
              icon={Target}
              variant="breakeven"
            />
            <ForecastCard
              title="Sustainability"
              value={result.sustainabilityScore}
              format="percent"
              suffix="/100"
              icon={PiggyBank}
              variant="sustainability"
              subtext="Investor readiness score"
            />
          </section>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ForecastCharts
                monthlyData={result.monthlyData}
                breakEvenMonth={result.breakEvenMonth}
              />
            </div>
            <div className="space-y-6">
              <BreakEvenIndicator
                breakEvenMonth={result.breakEvenMonth}
                forecastDuration={inputs.forecastDuration}
              />
              <InvestorRecommendations items={insights.investor} />
            </div>
          </div>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              Smart business insights
            </h2>
            <ul className="grid gap-4 lg:grid-cols-3">
              {insights.top3.map((item) => (
                <InsightCard key={item.id} insight={item} />
              ))}
            </ul>
          </section>

          <ForecastWhatIf
            inputs={inputs}
            baselineProfit={baselineProfit}
            onChange={setInputs}
          />
        </>
      )}
    </div>
  );
}

