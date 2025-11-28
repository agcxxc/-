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
      bgGradient: 'from-fuchsia-600 to-purple-800',
      icon: Bot,
      onClick: onOpenAgent
    },
    {
      title: 'IP 市场',
      subtitle: '版权交易 · 快速授权\n海量优质 IP 资源库',
      buttonText: '进入市场',
      bgGradient: 'from-cyan-500 to-blue-700',
      icon: ShoppingBag,
    },
    {
      title: '作品广场',
      subtitle: '热门推荐 · 实时更新\n发现优质创作内容',
      buttonText: '浏览作品',
      bgGradient: 'from-orange-500 to-red-700',
      icon: LayoutGrid,
    },
    {
      title: '网文创作',
      subtitle: '辅助撰写 · 灵感激发\n专业写作辅助工具',
      buttonText: '开始写作',
      bgGradient: 'from-emerald-500 to-teal-700',
      icon: Feather,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {features.map((feature, index) => (
        <div 
            key={index} 
            className={`
                relative h-72 group cursor-pointer transition-transform duration-300 
                rounded-2xl overflow-hidden border border-white/10 bg-[#1a1625]
                hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20
            `}
            onClick={feature.onClick}
        >
          {/* Header Gradient */}
          <div className={`h-1/2 bg-gradient-to-br ${feature.bgGradient} relative`}>
               <div className="absolute inset-0 bg-black/10"></div>
               {/* Abstract Patterns */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
               <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/20 rounded-full blur-xl -ml-5 -mb-5"></div>
               
               <div className="absolute bottom-4 left-6 p-2 bg-black/20 backdrop-blur-md rounded-lg border border-white/10">
                    <feature.icon className="text-white w-6 h-6" />
               </div>
          </div>
          
          {/* Content */}
          <div className="p-6 flex flex-col justify-between h-1/2 bg-[#1a1625]">
            <div>
               <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{feature.title}</h3>
               <p className="text-slate-400 text-xs font-medium leading-relaxed whitespace-pre-line">
                 {feature.subtitle}
               </p>
            </div>
               
            <div className="flex items-center text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                 <span>{feature.buttonText}</span>
                 <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
          
          {/* Hot Tag */}
          {index === 0 && (
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/20 text-white px-2 py-0.5 rounded text-[10px] font-bold flex items-center">
                  <Sparkles size={10} className="mr-1 text-yellow-300" />
                  HOT
              </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FeatureGrid;