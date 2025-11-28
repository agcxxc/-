import React from 'react';
import { CheckCircle, Clock, FileStack, Share2, ThumbsUp, DollarSign } from 'lucide-react';
import { StatMetric } from '../types';

const metrics: StatMetric[] = [
  { label: '已完成作品数', value: '28', change: '+5', icon: CheckCircle, color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/30' },
  { label: '制作中作品数', value: '12', change: '+3', icon: Clock, color: 'from-purple-500/20 to-pink-600/20 border-purple-500/30' },
  { label: '待开启项目数', value: '6', change: '-2', icon: FileStack, color: 'from-orange-500/20 to-red-600/20 border-orange-500/30' },
  { label: '分享协作数量', value: '35', icon: Share2, color: 'from-indigo-500/20 to-violet-600/20 border-indigo-500/30' },
  { label: '作品累积播放量', value: '8.5M', icon: ThumbsUp, color: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30' },
  { label: '作品累积预估收入', value: '¥256K', icon: DollarSign, color: 'from-yellow-500/20 to-amber-600/20 border-yellow-500/30' },
  { label: '作品累积分享金额', value: '¥182K', icon: DollarSign, color: 'from-red-500/20 to-orange-600/20 border-red-500/30' },
];

const StatsRow: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 mb-4">
      {metrics.map((metric, index) => (
        <div 
            key={index} 
            className={`
                relative p-4 flex flex-col justify-between h-32 
                bg-gradient-to-br ${metric.color}
                backdrop-blur-md border rounded-xl
                hover:border-white/40 transition-all hover:-translate-y-1 cursor-pointer group
            `}
        >
          <div className="flex justify-between items-start">
             <div className="p-1.5 rounded-lg bg-white/10 group-hover:bg-white/20 transition-colors">
                <metric.icon size={16} className="text-white/90" />
             </div>
             {metric.change && (
                 <div className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono ${metric.change.startsWith('+') ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                    {metric.change}
                 </div>
             )}
          </div>

          <div className="mt-2">
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-0.5">{metric.label}</div>
            <div className="text-white text-2xl font-bold tracking-tight">{metric.value}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;