import React from 'react';
import { FeatureCardData } from '../types';
import { Bot, ShoppingBag, LayoutGrid, Feather, ArrowRight, Sparkles } from 'lucide-react';

interface Props {
  onOpenAgent: () => void;
}

const FeatureGrid: React.FC<Props> = ({ onOpenAgent }) => {
  const features: FeatureCardData[] = [
    {
      title: '漫剧创作 Agent',
      subtitle: 'Nano Banana Pro 驱动的智能创作系统\n文本转漫剧一键生成',
      buttonText: '立即体验',
      bgGradient: 'from-violet-600 to-fuchsia-600',
      icon: Bot,
      onClick: onOpenAgent
    },
    {
      title: 'IP 市场',
      subtitle: '版权交易 · 快速授权\n海量优质 IP 资源库',
      buttonText: '进入市场',
      bgGradient: 'from-cyan-500 to-blue-600',
      icon: ShoppingBag,
    },
    {
      title: '作品广场',
      subtitle: '热门推荐 · 实时更新\n发现优质创作内容',
      buttonText: '浏览作品',
      bgGradient: 'from-pink-500 to-rose-600',
      icon: LayoutGrid,
    },
    {
      title: '网文创作',
      subtitle: '辅助撰写 · 灵感激发\n专业写作辅助工具',
      buttonText: '开始写作',
      bgGradient: 'from-amber-500 to-orange-600',
      icon: Feather,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {features.map((feature, index) => (
        <div 
            key={index} 
            className={`relative rounded-3xl overflow-hidden h-80 group cursor-pointer transition-all duration-500 hover:-translate-y-2`}
            onClick={feature.onClick}
        >
          {/* Background with noise/texture */}
          <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-90 transition-opacity duration-500`}></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          
          {/* Decorative shapes behind */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
          
          {/* Content Container */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
            <div className="flex justify-between items-start">
               <div className="p-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg group-hover:bg-white/20 transition-colors">
                 <feature.icon className="text-white w-8 h-8 drop-shadow-md" />
               </div>
               {index === 0 && (
                   <div className="px-2.5 py-1 bg-black/30 backdrop-blur-md rounded-lg text-[10px] font-bold text-white border border-white/10 flex items-center shadow-lg">
                     <Sparkles size={10} className="mr-1 text-yellow-300" /> 
                     HOT
                   </div>
               )}
            </div>

            <div>
               <h3 className="text-2xl font-black text-white mb-2 tracking-tight drop-shadow-sm">{feature.title}</h3>
               <div className="h-1 w-10 bg-white/50 rounded-full mb-3 group-hover:w-20 transition-all duration-300"></div>
               <p className="text-white/90 text-xs leading-relaxed whitespace-pre-line mb-6 font-medium">
                 {feature.subtitle}
               </p>
               
               <button className="w-full py-3.5 bg-white text-slate-900 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 hover:bg-slate-50 transition-all transform group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] relative overflow-hidden">
                 <span className="relative z-10">{feature.buttonText}</span>
                 <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
          
          {/* Hover Border Effect */}
          <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-3xl transition-colors duration-300 pointer-events-none"></div>
        </div>
      ))}
    </div>
  );
};

export default FeatureGrid;