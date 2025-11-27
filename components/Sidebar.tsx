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
  FileText
} from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen bg-[#0a0510]/80 backdrop-blur-xl border-r border-white/5 flex flex-col flex-shrink-0 z-30">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/5">
        <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center mr-3 shadow-[0_0_15px_rgba(139,92,246,0.5)] border border-white/10">
          <Sparkles className="text-white w-6 h-6" />
        </div>
        <div>
            <span className="block text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200 tracking-wide">
            星漫纪元
            </span>
            <span className="block text-[9px] text-purple-400/80 tracking-widest uppercase">StarManga Era</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 space-y-2">
        <div className="px-4 mb-4">
          <div className="flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-violet-600/20 to-purple-600/10 text-violet-200 rounded-xl cursor-pointer hover:bg-violet-600/30 transition-all border border-violet-500/30 shadow-sm group">
            <LayoutDashboard size={20} className="group-hover:text-white transition-colors"/>
            <span className="font-semibold group-hover:text-white transition-colors">工作台 (Workspace)</span>
          </div>
        </div>

        <div className="px-6 py-2">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider mb-3 cursor-pointer hover:text-white transition-colors">
                <div className="flex items-center">
                    <PenTool size={14} className="mr-2 text-fuchsia-500"/>
                    创作中心 (Creation)
                </div>
                <ChevronRight size={12} className="transform rotate-90 text-slate-600"/>
            </div>
            <div className="ml-2 space-y-1 border-l border-white/5 pl-4">
                 <div className="flex items-center text-slate-400 py-2 hover:text-white cursor-pointer transition-colors text-sm hover:translate-x-1 duration-200">
                    <FileText size={16} className="mr-3 text-slate-600 group-hover:text-slate-300" />
                    AI 网文创作
                 </div>
                 <div className="flex items-center text-slate-400 py-2 hover:text-white cursor-pointer transition-colors text-sm hover:translate-x-1 duration-200">
                    <BookOpen size={16} className="mr-3 text-slate-600 group-hover:text-slate-300" />
                    AI 剧本创作
                 </div>
                 <div className="flex items-center text-white font-medium py-2 cursor-pointer bg-white/5 rounded-lg px-3 -ml-3 mt-1 border border-white/5 shadow-inner">
                    <Clapperboard size={16} className="mr-2 text-fuchsia-400" />
                    AI 短剧创作
                    <span className="ml-auto w-1.5 h-1.5 bg-fuchsia-500 rounded-full shadow-[0_0_5px_#d946ef]"></span>
                 </div>
            </div>
        </div>

        <div className="px-6 py-4 space-y-1">
             <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">资产管理</div>
             <div className="flex items-center text-slate-400 px-2 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-all text-sm">
                <Database size={16} className="mr-3 opacity-70"/>
                剧本 RAG 知识库
             </div>
             <div className="flex items-center text-slate-400 px-2 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-all text-sm">
                <Sparkles size={16} className="mr-3 opacity-70"/>
                短剧 LoRA 资产库
             </div>
             <div className="flex items-center text-slate-400 px-2 py-2 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-all text-sm">
                <Database size={16} className="mr-3 opacity-70"/>
                短剧团队素材
             </div>
        </div>
        
        <div className="mt-4 px-6 py-2">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider mb-2 cursor-pointer hover:text-white transition-colors">
                <div className="flex items-center">
                    <ShoppingCart size={14} className="mr-2 text-cyan-500"/>
                    资源市场 (Market)
                </div>
                <ChevronRight size={12}/>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;