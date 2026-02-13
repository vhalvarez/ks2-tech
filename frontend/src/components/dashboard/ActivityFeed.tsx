import { MoreHorizontal } from "lucide-react";
import clsx from "clsx";

type Activity = {
  user: string;
  action: string;
  target: string;
  time: string;
  color: string;
};

type ActivityFeedProps = {
  activities: Activity[];
};

export const ActivityFeed = ({ activities }: ActivityFeedProps) => (
  <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-6">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-bold text-white">Activity Feed</h3>
      <button className="text-slate-500 hover:text-white">
        <MoreHorizontal className="w-5 h-5"/>
      </button>
    </div>

    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
      {activities.map((activity, i) => (
        <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"
            style={{backgroundColor: '#0f172a'}}>
            <div className={clsx("w-3 h-3 rounded-full", activity.color)}></div>
          </div>

          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] md:pl-8 md:group-even:pl-0 md:group-even:pr-8 pl-4">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-slate-300">
                <span className="font-bold text-white">{activity.user}</span> {activity.action} <br/>
                <span className="text-slate-400 text-xs">{activity.target}</span>
              </p>
              <time className="text-xs text-slate-500">{activity.time}</time>
            </div>
          </div>
        </div>
      ))}
    </div>

    <button className="w-full mt-8 py-2 text-sm text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-colors">
      View All Activity
    </button>
  </div>
);
