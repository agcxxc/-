import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatsRow from './components/StatsRow';
import FeatureGrid from './components/FeatureGrid';
import ImageGeneratorModal from './components/ImageGeneratorModal';

const BackgroundDecorations = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    {/* Deep Gradients */}
    <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-900/30 rounded-full blur-[100px] animate-pulse"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-fuchsia-900/30 rounded-full blur-[100px] animate-pulse delay-1000"></div>
    <div className="absolute top-[20%] right-[20%] w-[30vw] h-[30vw] bg-cyan-900/20 rounded-full blur-[80px] animate-pulse delay-2000"></div>
    
    {/* Grid Overlay */}
    <div className="absolute inset-0 z-0 opacity-10" 
         style={{ 
             backgroundImage: `linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)`, 
             backgroundSize: '40px 40px' 
         }}>
    </div>

    {/* Floating Squares / Pixel Decoration */}
    <div className="absolute top-20 left-10 w-4 h-4 bg-cyan-500/50 animate-bounce delay-700"></div>
    <div className="absolute top-40 right-20 w-8 h-8 border border-fuchsia-500/50 rotate-45 animate-pulse"></div>
    <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-white/40"></div>
    <div className="absolute bottom-10 right-1/3 flex space-x-1 opacity-40">
        <div className="w-2 h-2 bg-cyan-400"></div>
        <div className="w-2 h-2 bg-transparent border border-cyan-400"></div>
        <div className="w-2 h-2 bg-cyan-400"></div>
    </div>
    
    {/* Tech Clusters */}
    <div className="absolute top-1/3 left-10 opacity-20 flex flex-col space-y-2">
        <div className="w-16 h-1 bg-white"></div>
        <div className="w-10 h-1 bg-white"></div>
        <div className="w-12 h-1 bg-white"></div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#130b24] text-white font-sans selection:bg-fuchsia-500 selection:text-white relative overflow-hidden">
      <BackgroundDecorations />
      
      <div className="relative z-20 flex w-full h-full">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden bg-transparent">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto p-8 relative scroll-smooth custom-scrollbar">
            <div className="max-w-7xl mx-auto space-y-10">
              <StatsRow />
              
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center text-white/90 tracking-wide">
                    <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-600 mr-4 rounded-full"></span>
                    核心功能 (Core Features)
                </h2>
                <FeatureGrid onOpenAgent={() => setIsAgentModalOpen(true)} />
              </div>
              
              {/* Leaderboard Section */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-white flex items-center">
                          <span className="mr-2">🏆</span> 内容榜单 (Content Leaderboard)
                      </h3>
                      <div className="flex space-x-2">
                          <button className="px-3 py-1 text-xs rounded-full bg-white/10 hover:bg-white/20 transition-colors">全部地区</button>
                          <button className="px-3 py-1 text-xs rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">漫剧</button>
                      </div>
                  </div>
                  
                  <div className="space-y-3">
                       {[1, 2, 3].map((i) => (
                           <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group border border-transparent hover:border-cyan-500/30">
                               <div className="flex items-center space-x-4">
                                   <div className={`font-black text-xl w-8 text-center ${i === 1 ? 'text-yellow-400' : 'text-slate-400'}`}>0{i}</div>
                                   <div className="w-12 h-12 rounded-lg bg-slate-800 relative overflow-hidden">
                                      <img src={`https://picsum.photos/100/150?random=${i}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="cover"/>
                                   </div>
                                   <div>
                                       <div className="font-bold text-white text-sm">星际特工：光年之外 Vol.{i}</div>
                                       <div className="text-xs text-slate-400 font-mono mt-0.5 flex items-center space-x-2">
                                           <span className="bg-cyan-900/50 text-cyan-300 px-1.5 py-0.5 rounded">科幻</span>
                                           <span className="bg-purple-900/50 text-purple-300 px-1.5 py-0.5 rounded">机甲</span>
                                           <span>更新至第 {10 + i} 话</span>
                                       </div>
                                   </div>
                               </div>
                               <div className="text-right px-4">
                                   <div className="text-lg font-bold text-white">{98 - i}.5</div>
                                   <div className="text-xs text-slate-500">{(10 - i) * 123}k 热度</div>
                               </div>
                           </div>
                       ))}
                  </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <ImageGeneratorModal 
        isOpen={isAgentModalOpen} 
        onClose={() => setIsAgentModalOpen(false)} 
      />
    </div>
  );
};

export default App;