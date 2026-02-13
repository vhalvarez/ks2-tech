import clsx from "clsx";

type Sale = {
  property: string;
  location: string;
  agent: string;
  date: string;
  status: string;
  price: string;
  image: string;
};

type RecentSalesTableProps = {
  sales: Sale[];
};

const getStatusStyles = (status: string) => {
  if (status === "Completed") return "bg-emerald-500/10 text-emerald-400";
  if (status === "Pending") return "bg-orange-500/10 text-orange-400";
  if (status === "Cancelled") return "bg-red-500/10 text-red-400";
  return "";
};

export const RecentSalesTable = ({ sales }: RecentSalesTableProps) => (
  <div className="lg:col-span-2 bg-[#1e293b] rounded-xl border border-slate-800 overflow-hidden">
    <div className="p-6 flex justify-between items-center border-b border-slate-800/50">
      <h3 className="text-lg font-bold text-white">Recent Sales</h3>
      <button className="text-blue-500 hover:text-blue-400 text-sm font-medium">View All</button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-400">
        <thead className="bg-slate-900/50 uppercase text-xs font-semibold tracking-wider">
          <tr>
            <th className="px-6 py-4">Property</th>
            <th className="px-6 py-4">Agent</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/50">
          {sales.map((sale, i) => (
            <tr key={i} className="hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={sale.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <div className="font-medium text-white">{sale.property}</div>
                    <div className="text-xs text-slate-500">{sale.location}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-white">{sale.agent}</td>
              <td className="px-6 py-4">{sale.date}</td>
              <td className="px-6 py-4">
                <span className={clsx("px-2 py-1 rounded-full text-xs font-medium", getStatusStyles(sale.status))}>
                  {sale.status}
                </span>
              </td>
              <td className="px-6 py-4 text-right font-medium text-white">{sale.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
