import { useNavigate } from 'react-router-dom';
import MultiStepForm from '../components/MultiStepForm';
import { calculateRisk } from '../utils/riskCalculator';
import { loadLastAnalysis } from '../utils/storage';

export default function Analyze() {
  const navigate = useNavigate();
  const last = loadLastAnalysis();

  const handleSubmit = (inputs) => {
    const { riskPercent } = calculateRisk(inputs);
    navigate('/results', {
      state: { inputs, baselineRiskPercent: riskPercent },
    });
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Startup risk assessment
        </h1>
        <p className="mt-2 text-slate-600">
          Answer a few questions — we&apos;ll model your launch risk in seconds.
        </p>
      </div>
      <MultiStepForm initialData={last?.inputs} onSubmit={handleSubmit} />
    </div>
  );
}
