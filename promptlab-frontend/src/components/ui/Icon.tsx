import {
  Search,
  Sparkles,
  Wand2,
  LayoutGrid,
  Library,
  Clock,
  Settings,
  Plus,
  Copy,
  Check,
  Star,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  Filter,
  Download,
  Lock,
  Mail,
  Eye,
  Zap,
  Layers,
  TrendingUp,
  MoreHorizontal,
  LogOut,
  Heart,
  Globe,
  MessageCircle,
  CheckCircle2,
  type LucideProps,
} from 'lucide-react';

/**
 * PromptLab icon set — Lucide (https://lucide.dev), 2px stroke, round caps.
 * Thin name-based wrapper kept for parity with the design handoff's <Icon name=.../> API.
 */
const ICONS = {
  search: Search,
  sparkles: Sparkles,
  wand: Wand2,
  grid: LayoutGrid,
  library: Library,
  clock: Clock,
  settings: Settings,
  plus: Plus,
  copy: Copy,
  check: Check,
  star: Star,
  bookmark: Bookmark,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  menu: Menu,
  x: X,
  filter: Filter,
  download: Download,
  lock: Lock,
  mail: Mail,
  eye: Eye,
  zap: Zap,
  layers: Layers,
  trendingUp: TrendingUp,
  more: MoreHorizontal,
  logout: LogOut,
  heart: Heart,
  globe: Globe,
  message: MessageCircle,
  checkCircle: CheckCircle2,
} as const;

export type IconName = keyof typeof ICONS;

export interface IconProps extends Omit<LucideProps, 'ref'> {
  name: IconName;
}

export function Icon({ name, size = 20, strokeWidth = 2, ...rest }: IconProps) {
  const Cmp = ICONS[name];
  return <Cmp size={size} strokeWidth={strokeWidth} {...rest} />;
}
