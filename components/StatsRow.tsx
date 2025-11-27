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
        <div key={index} className={`relative overflow-hidden rounded-2xl p-4 flex flex-col justify-between h-32 transition-transform hover:scale-105 cursor-pointer group`}>
          {/* Background Gradient */}
          <div className={`absolute inset-0 opacity-90 ${metric.color} bg-opacity-90`}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent"></div>
          
          <div className="relative z-10 flex justify-between items-start">
             <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
                <metric.icon size={18} className="text-white" />
             </div>
             {metric.change && (
                 <div className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-bold text-white flex items-center backdrop-blur-sm">
                    {metric.change}
                 </div>
             )}
          </div>

          <div className="relative z-10">
            <div className="text-white/80 text-xs font-medium mb-1">{metric.label}</div>
            <div className="text-white text-2xl font-bold tracking-tight">{metric.value}</div>
          </div>
          
          {/* Decorative Circle */}
          <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;
