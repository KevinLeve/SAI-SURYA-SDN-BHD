import { Magnet, Factory, Truck, Cog, ClipboardList, Leaf, ArrowUpRight, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

const ICONS: Record<string, LucideIcon> = {
  Magnet,
  Factory,
  Truck,
  Cog,
  ClipboardList,
  Leaf,
};

interface ServiceCardProps {
  title: string;
  summary: string;
  icon: string;
  delay?: number;
  detail?: string;
}

export default function ServiceCard({ title, summary, icon, delay = 0, detail }: ServiceCardProps) {
  const Icon = ICONS[icon] ?? Cog;
  return (
    <Reveal delay={delay}>
      <div className="card p-8 h-full group hover:border-emerald-400/30 transition-all duration-300 hover:-translate-y-1">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
          <Icon size={22} className="text-emerald-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          {title}
          <ArrowUpRight size={16} className="text-steel-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <p className="text-sm text-steel-400 leading-relaxed">{detail ?? summary}</p>
      </div>
    </Reveal>
  );
}
