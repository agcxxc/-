import React from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  BookOpen, 
  Database, 
  ShoppingCart, 
  ChevronRight,
  Sparkles,
  Clapperboard,
  FileText,
  Box
} from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col flex-shrink-0 z-30">
      {/* Logo Area */}
      <div className="h-20 flex items-center px-6 border-b border-white/5">
        <div className="w-10 h-10 bg-gradient-to-b from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-purple-500/20 flex-shrink-0 relative overflow-hidden group">
          {/* Shine effect */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/20 to-transparent opacity-50"></div>
          
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white relative z-10 drop-shadow-md">
             <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             <circle cx="5.5" cy="18.5" r="1.5" fill="currentColor" />
          </svg>
        </div>
        <div>
            <span className="block text-lg font-bold tracking-tight text-white leading-tight">星漫纪元</span>
            <span className="block text-[10px] text-purple-300 font-bold tracking-widest uppercase mt-0.5">STARMANGA ERA</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 space-y-8">
        
        {/* Section 1 */}
        <div className="px-4">
          <div className="flex items-center space-x-3 px-4 py-2.5 bg-white/10 text-white rounded-xl border border-white/10 cursor-pointer shadow-inner hover:bg-white/15 transition-colors">
            <LayoutDashboard size={18} />
            <span className="font-semibold text-sm">工作台 (Workspace)</span>
          </div>
        </div>

        {/* Section 2 */}
        <div className="px-4">
            <div className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">创作中心 (CREATION)</div>
            <div className="space-y-1">
                 <div className="flex items-center text-slate-400 px-4 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-colors text-sm group">
                    <PenTool size={16} className="mr-3 group-hover:text-cyan-400 transition-colors"/>
                    AI 网文创作
                 </div>
                 <div className="flex items-center text-slate-400 px-4 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-colors text-sm group">
                    <FileText size={16} className="mr-3 group-hover:text-cyan-400 transition-colors"/>
                    AI 剧本创作
                 </div>
                 <div className="flex items-center text-white font-medium px-4 py-2 cursor-pointer bg-gradient-to-r from-fuchsia-500/10 to-transparent border-l-2 border-fuchsia-500">
                    <Clapperboard size={16} className="mr-3 text-fuchsia-400" />
                    AI 短剧创作
                    <span className="ml-auto text-[10px] bg-fuchsia-500/20 text-fuchsia-300 px-1.5 py-0.5 rounded">•</span>
                 </div>
            </div>
        </div>

        {/* Section 3 */}
        <div className="px-4">
             <div className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">资产管理</div>
             <div className="space-y-1">
                <div className="flex items-center text-slate-400 px-4 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-colors text-sm group">
                    <BookOpen size={16} className="mr-3 group-hover:text-purple-400 transition-colors"/>
                    剧本 RAG 知识库
                </div>
                <div className="flex items-center text-slate-400 px-4 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-colors text-sm group">
                    <Sparkles size={16} className="mr-3 group-hover:text-purple-400 transition-colors"/>
                    短剧 LoRA 资产库
                </div>
                <div className="flex items-center text-slate-400 px-4 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-colors text-sm group">
                    <Database size={16} className="mr-3 group-hover:text-purple-400 transition-colors"/>
                    短剧团队素材
                </div>
             </div>
        </div>
        
        <div className="mt-4 px-6">
            <div className="w-full bg-gradient-to-r from-yellow-600/20 to-orange-600/20 p-4 rounded-xl border border-yellow-500/30 text-yellow-500 hover:border-yellow-500/60 transition-colors cursor-pointer text-center">
                <span className="text-xs font-bold tracking-wider">资源市场 (MARKET)</span>
            </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-white/5 bg-black/20">
         <div className="text-slate-600 text-[10px] font-mono text-center">
            v.2.0.5_CN_build_99
         </div>
      </div>
    </div>
  );
};

export default Sidebar;