import clsx from "clsx";
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon?: LucideIcon;
  chart?: React.ReactNode;
  footer?: string;
  className?: string;
  children?: React.ReactNode;
}

export const StatCard = ({ title, value, change, trend, icon: Icon, chart, footer, className, children }: StatCardProps) => {
  return (
    <div className={clsx("bg-[#1e293b] rounded-xl p-6 border border-slate-800 relative overflow-hidden", className)}>
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-white">{value}</h3>
            </div>
            {Icon && (
                <div className="p-3 bg-slate-800/50 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-500" />
                </div>
            )}
             {trend && (
            <div className={clsx(
                "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                trend === "up" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
            )}>
                {trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {change}
            </div>
            )}
        </div>
      
      {chart}
      {children}

      {footer && (
        <div className="mt-4 pt-4 border-t border-slate-800/50">
             <p className="text-xs text-slate-500">{footer}</p>
        </div>
      )}
      
       {/* Background decoration */}
       <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};
