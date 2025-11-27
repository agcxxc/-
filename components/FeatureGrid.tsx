import React from 'react';
import { FeatureCardData } from '../types';
import { Bot, ShoppingBag, LayoutGrid, Feather, ArrowRight } from 'lucide-react';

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
      buttonText: '立即体验',
      bgGradient: 'from-teal-500 to-emerald-500',
      icon: ShoppingBag,
    },
    {
      title: '作品广场',
      subtitle: '热门推荐 · 实时更新\n发现优质创作内容',
      buttonText: '立即体验',
      bgGradient: 'from-rose-500 to-pink-600',
      icon: LayoutGrid,
    },
    {
      title: '网文创作',
      subtitle: '辅助撰写 · 灵感激发\n专业写作辅助工具',
      buttonText: '立即体验',
      bgGradient: 'from-orange-500 to-amber-600',
      icon: Feather,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {features.map((feature, index) => (
        <div 
            key={index} 
            className={`relative rounded-3xl overflow-hidden h-80 group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-${feature.bgGradient.split('-')[1]}-500/20`}
            onClick={feature.onClick}
        >
          {/* Main Background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-90`}></div>
          
          {/* Image Overlay Placeholder (Simulating the complex tech UI in bg) */}
          <div className="absolute inset-0 bg-[url('https://picsum.photos/400/600')] bg-cover mix-blend-overlay opacity-30 grayscale transition-opacity group-hover:opacity-20"></div>

          <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
            <div className="flex justify-between items-start">
               <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner">
                 <feature.icon className="text-white w-8 h-8" />
               </div>
               {index < 3 && (
                   <div className="px-2 py-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-md text-[10px] font-bold text-white shadow-lg flex items-center">
                     🔥 HOT
                   </div>
               )}
            </div>

            <div>
               <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
               <p className="text-white/80 text-xs leading-relaxed whitespace-pre-line mb-6">
                 {feature.subtitle}
               </p>
               
               <button className="w-full py-3 bg-white text-slate-900 rounded-full font-bold text-sm flex items-center justify-center space-x-2 hover:bg-slate-100 transition-transform group-hover:scale-105 active:scale-95 shadow-lg">
                 <span>{feature.buttonText}</span>
                 <ArrowRight size={16} />
               </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureGrid;
