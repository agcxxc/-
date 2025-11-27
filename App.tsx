import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatsRow from './components/StatsRow';
import FeatureGrid from './components/FeatureGrid';
import ImageGeneratorModal from './components/ImageGeneratorModal';

const BackgroundDecorations = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    {/* Deep Gradient Orbs - Intensified */}
    <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-violet-600/30 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
    <div className="absolute bottom-[-10%] right-[-5%] w-[60vw] h-[60vw] bg-fuchsia-600/30 blur-[100px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
    <div className="absolute top-[30%] left-[40%] w-[45vw] h-[45vw] bg-cyan-600/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />

    {/* Pixel Grid Overlay - Slightly more visible */}
    <div className="absolute inset-0 opacity-[0.08]" 
         style={{ 
             backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`, 
             backgroundSize: '40px 40px' 
         }}>
    </div>

    {/* Decorative Blocks (Square/Pixel Art Style) - MORE elements */}
    
    {/* Cluster 1: Top Left */}
    <div className="absolute top-20 left-12 w-16 h-16 border-2 border-fuchsia-500/40 rotate-12 backdrop-blur-sm shadow-[0_0_20px_rgba(217,70,239,0.3)]"></div>
    <div className="absolute top-24 left-20 w-8 h-8 bg-fuchsia-500/50 rotate-12"></div>
    <div className="absolute top-12 left-32 w-3 h-3 bg-white/30 animate-pulse"></div>
    
    {/* Cluster 2: Right Side Tech */}
    <div className="absolute top-32 right-16 w-24 h-24 bg-violet-500/20 backdrop-blur-md rounded-lg rotate-3 border border-white/10 hover:bg-violet-500/30 transition-colors"></div>
    <div className="absolute top-40 right-10 w-4 h-4 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,1)] animate-ping" style={{ animationDuration: '4s' }}></div>
    <div className="absolute top-48 right-24 w-12 h-2 bg-pink-500/50 shadow-[0_0_10px_rgba(236,72,153,0.5)]"></div>
    <div className="absolute top-64 right-12 w-8 h-8 border border-cyan-500/40 rotate-45"></div>

    {/* Cluster 3: Bottom Left Pixels */}
    <div className="absolute bottom-32 left-16 flex gap-2 opacity-50">
        <div className="w-3 h-3 bg-white shadow-[0_0_5px_white]"></div>
        <div className="w-3 h-3 bg-transparent border border-white"></div>
        <div className="w-3 h-3 bg-white shadow-[0_0_5px_white]"></div>
        <div className="w-3 h-3 bg-white"></div>
        <div className="w-3 h-3 bg-transparent border border-fuchsia-500"></div>
    </div>
    <div className="absolute bottom-40 left-24 w-12 h-12 border-2 border-dashed border-white/20 rotate-6"></div>

    {/* Cluster 4: Scattered Random Squares */}
    <div className="absolute top-[15%] right-[45%] w-2 h-2 bg-violet-400/50"></div>
    <div className="absolute top-[85%] left-[50%] w-6 h-6 border border-white/10 bg-white/5"></div>
    <div className="absolute top-[60%] right-[8%] w-4 h-4 bg-cyan-500/30 rotate-45"></div>
    <div className="absolute bottom-[20%] left-[5%] w-8 h-8 border border-fuchsia-500/30"></div>
    <div className="absolute top-[5%] right-[20%] w-2 h-2 bg-white/40"></div>
    <div className="absolute top-[50%] left-[8%] w-3 h-3 bg-fuchsia-500/20"></div>
    
    {/* Center area subtle rings */}
    <div className="absolute top-1/3 right-1/3 w-64 h-64 border border-dashed border-white/10 rounded-full animate-spin-slow opacity-30"></div>
    <div className="absolute top-1/3 right-1/3 w-40 h-40 border border-dotted border-fuchsia-500/20 rounded-full animate-reverse-spin opacity-40"></div>

    {/* Glitch/Tech Rectangles */}
    <div className="absolute bottom-10 right-1/4 w-40 h-12 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent skew-x-12 backdrop-blur-sm"></div>
    <div className="absolute top-24 right-1/3 w-20 h-2 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent -skew-x-12"></div>
    <div className="absolute bottom-1/3 left-10 w-1 h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
  </div>
);

const App: React.FC = () => {
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0f0518] text-slate-100 font-sans selection:bg-fuchsia-500/30 relative overflow-hidden">
      <BackgroundDecorations />
      
      <div className="relative z-20 flex w-full h-full">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden glass-panel border-0 border-l border-white/5 bg-transparent">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto p-8 relative scroll-smooth">
            <div className="max-w-7xl mx-auto space-y-8">
              <StatsRow />
              
              <div>
                <h2 className="text-xl font-bold mb-6 flex items-center text-white tracking-wide">
                    <span className="w-2 h-6 bg-gradient-to-b from-fuchsia-500 to-purple-600 mr-3 shadow-[0_0_10px_rgba(217,70,239,0.5)]"></span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">核心功能 (Core Features)</span>
                </h2>
                <FeatureGrid onOpenAgent={() => setIsAgentModalOpen(true)} />
              </div>
              
              {/* Content Lists Section */}
              <div className="bg-[#1a1033]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden group">
                  {/* Decorative glow inside card */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-purple-500/20 transition-all duration-500"></div>

                  <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 border border-white/10">
                              <span className="text-2xl drop-shadow-md">🏆</span>
                          </div>
                          <div>
                              <h3 className="text-lg font-bold text-white">内容榜单</h3>
                              <p className="text-xs text-slate-400 mt-1">实时更新 · 数据查询 · 每日刷新</p>
                          </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2 text-sm text-slate-400">
                              <span className="text-xs font-bold uppercase tracking-wider">地区</span>
                              <div className="bg-white/5 hover:bg-white/10 px-3 py-1 rounded text-white border border-white/10 transition-colors cursor-pointer text-xs">全部</div>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-slate-400">
                              <span className="text-xs font-bold uppercase tracking-wider">类型</span>
                              <div className="bg-purple-500/20 px-3 py-1 rounded text-purple-200 border border-purple-500/30 text-xs">漫剧</div>
                          </div>
                      </div>
                  </div>
                  
                  {/* List Items */}
                  <div className="space-y-3 relative z-10">
                       {[1, 2, 3].map((i) => (
                           <div key={i} className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 rounded-xl transition-all cursor-pointer group/item">
                               <div className="flex items-center space-x-5">
                                   <div className={`font-black text-xl w-8 text-center italic ${i === 1 ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : i === 2 ? 'text-slate-300' : 'text-orange-400'}`}>0{i}</div>
                                   <div className="w-14 h-20 bg-slate-800 rounded-lg overflow-hidden relative shadow-md">
                                      <img src={`https://picsum.photos/100/150?random=${i}`} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500" alt="cover"/>
                                   </div>
                                   <div>
                                       <div className="font-bold text-white text-lg group-hover/item:text-fuchsia-300 transition-colors">星际特工：光年之外 Vol.{i}</div>
                                       <div className="text-xs text-slate-500 mt-1 flex items-center space-x-2">
                                           <span className="bg-white/10 px-1.5 py-0.5 rounded text-[10px]">科幻</span>
                                           <span className="bg-white/10 px-1.5 py-0.5 rounded text-[10px]">机甲</span>
                                           <span>• 更新至第 {10 + i} 话</span>
                                       </div>
                                   </div>
                               </div>
                               <div className="text-right px-4">
                                   <div className="text-xl font-bold text-white tracking-tight">{98 - i}.5 <span className="text-xs text-slate-500 font-normal">分</span></div>
                                   <div className="text-xs text-purple-400 mt-1 font-mono">{(10 - i) * 123}k 热度</div>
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