import {
  Activity,
  BarChart3,
  Calendar,
  Clipboard,
  FileText,
  Flag,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Rocket,
  Search,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';

const map = {
  users: Users,
  target: Target,
  rocket: Rocket,
  'graduation-cap': GraduationCap,
  search: Search,
  wallet: Wallet,
  'trending-up': TrendingUp,
  clipboard: Clipboard,
  'bar-chart': BarChart3,
  lightbulb: Lightbulb,
  zap: Zap,
  flag: Flag,
  sparkles: Sparkles,
  'file-text': FileText,
  shield: Shield,
  'heart-pulse': HeartPulse,
  calendar: Calendar,
  activity: Activity,
};

export default function SuggestionIcon({ name, className = 'h-5 w-5' }) {
  const Icon = map[name] || Lightbulb;
  return <Icon className={className} />;
}
