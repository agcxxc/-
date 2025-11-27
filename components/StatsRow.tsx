import React from 'react';
import { CheckCircle, Clock, FileStack, Share2, ThumbsUp, DollarSign, TrendingUp } from 'lucide-react';
import { StatMetric } from '../types';

const metrics: StatMetric[] = [
  { label: '已完成作品数', value: '28', change: '+5', icon: CheckCircle, color: 'bg-emerald-500' },
  { label: '制作中作品数', value: '12', change: '+3', icon: Clock, color: 'bg-blue-500' },
  { label: '待开启项目数', value: '6', change: '-2', icon: FileStack, color: 'bg-amber-500' },
  { label: '分享协作数量', value: '35', icon: Share2, color: 'bg-purple-500' },
  { label: '作品累积播放量', value: '8.5M', icon: ThumbsUp, color: 'bg-cyan-500' },
  { label: '作品累积预估收入', value: '¥256K', icon: DollarSign, color: 'bg-green-500' },
  { label: '作品累积分享金额', value: '¥182K', icon: TrendingUp, color: 'bg-orange-500' },
];

const StatsRow: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
      {metrics.map((metric, index) => (
        <div key={index} className={`relative overflow-hidden rounded-xl p-4 flex flex-col justify-between h-32 transition-all hover:-translate-y-1 cursor-pointer group border border-white/5 bg-[#1a1033]/60 backdrop-blur-sm hover:border-white/20 hover:bg-[#25164d]/60`}>
          {/* Subtle colorful glow on hover */}
          <div className={`absolute -right-10 -bottom-10 w-24 h-24 ${metric.color} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500 rounded-full`}></div>
          
          <div className="relative z-10 flex justify-between items-start">
             <div className="bg-white/5 p-1.5 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
                <metric.icon size={16} className="text-white opacity-80 group-hover:opacity-100" />
             </div>
             {metric.change && (
                 <div className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${metric.change.startsWith('+') ? 'text-emerald-400 bg-emerald-500/10' : 'text-red-400 bg-red-500/10'}`}>
                    {metric.change}
                 </div>
             )}
          </div>

          <div className="relative z-10 mt-2">
            <div className="text-slate-400 text-[10px] font-medium mb-0.5 uppercase tracking-wide">{metric.label}</div>
            <div className="text-white text-2xl font-black tracking-tight drop-shadow-sm">{metric.value}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;