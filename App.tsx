import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatsRow from './components/StatsRow';
import FeatureGrid from './components/FeatureGrid';
import ImageGeneratorModal from './components/ImageGeneratorModal';

const App: React.FC = () => {
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500/30">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto p-8 relative">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            <StatsRow />
            
            <h2 className="text-xl font-bold mb-6 flex items-center text-white">
                <span className="w-1 h-6 bg-purple-500 rounded-full mr-3"></span>
                核心功能 (Core Features)
            </h2>
            <FeatureGrid onOpenAgent={() => setIsAgentModalOpen(true)} />
            
            {/* Content Lists Section (Visual Placeholder) */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <span className="text-xl font-bold text-white">🏆</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">内容榜单</h3>
                            <p className="text-xs text-slate-500">实时更新 · 数据查询 · 每日刷新</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-sm text-slate-400">
                            <span>地区</span>
                            <div className="bg-slate-800 px-3 py-1 rounded-md text-white border border-slate-700">全部</div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-400">
                            <span>类型</span>
                            <div className="bg-slate-800 px-3 py-1 rounded-md text-white border border-slate-700">漫剧</div>
                        </div>
                    </div>
                </div>
                
                {/* Mock List Items */}
                <div className="space-y-3">
                     {[1, 2, 3].map((i) => (
                         <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-800/50 rounded-xl transition-colors cursor-pointer group">
                             <div className="flex items-center space-x-4">
                                 <span className={`font-bold text-lg w-6 text-center ${i === 1 ? 'text-yellow-400' : i === 2 ? 'text-slate-300' : 'text-orange-400'}`}>{i}</span>
                                 <div className="w-12 h-16 bg-slate-700 rounded-md overflow-hidden relative">
                                    <img src={`https://picsum.photos/100/150?random=${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="cover"/>
                                 </div>
                                 <div>
                                     <div className="font-medium text-white group-hover:text-purple-400 transition-colors">星际特工：光年之外 Vol.{i}</div>
                                     <div className="text-xs text-slate-500 mt-1">更新至第 {10 + i} 话 • 科幻 / 机甲</div>
                                 </div>
                             </div>
                             <div className="text-right">
                                 <div className="text-sm font-bold text-slate-300">{98 - i}.5 分</div>
                                 <div className="text-xs text-slate-600">{(10 - i) * 123}k 热度</div>
                             </div>
                         </div>
                     ))}
                </div>
            </div>

          </div>
        </main>
      </div>

      <ImageGeneratorModal 
        isOpen={isAgentModalOpen} 
        onClose={() => setIsAgentModalOpen(false)} 
      />
    </div>
  );
};

export default App;
