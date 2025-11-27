import React from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  BookOpen, 
  Database, 
  ShoppingCart, 
  Settings, 
  ChevronRight,
  Sparkles,
  Clapperboard,
  FileText
} from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-3">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          星漫纪元
        </span>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 mb-2">
          <div className="flex items-center space-x-3 px-4 py-3 bg-purple-600/20 text-purple-300 rounded-xl cursor-pointer hover:bg-purple-600/30 transition-all border border-purple-500/30">
            <LayoutDashboard size={20} />
            <span className="font-medium">工作台 (Workspace)</span>
          </div>
        </div>

        <div className="px-6 py-2">
            <div className="flex items-center justify-between text-slate-400 text-sm font-semibold mb-2 cursor-pointer hover:text-white">
                <div className="flex items-center">
                    <PenTool size={16} className="mr-2"/>
                    创作中心 (Creation)
                </div>
                <ChevronRight size={14} className="transform rotate-90"/>
            </div>
            <div className="ml-6 space-y-1">
                 <div className="flex items-center text-slate-400 py-2 hover:text-white cursor-pointer transition-colors">
                    <FileText size={16} className="mr-2 text-slate-500" />
                    AI 网文创作
                 </div>
                 <div className="flex items-center text-slate-400 py-2 hover:text-white cursor-pointer transition-colors">
                    <BookOpen size={16} className="mr-2 text-slate-500" />
                    AI 剧本创作
                 </div>
                 <div className="flex items-center text-white font-medium py-2 cursor-pointer bg-slate-800/50 rounded-lg px-2 -ml-2">
                    <Clapperboard size={16} className="mr-2 text-purple-400" />
                    AI 短剧创作
                 </div>
            </div>
        </div>

        <div className="px-6 py-2 space-y-4">
             <div className="flex items-center text-slate-400 cursor-pointer hover:text-white transition-colors">
                <Database size={18} className="mr-3"/>
                剧本 RAG 知识库
             </div>
             <div className="flex items-center text-slate-400 cursor-pointer hover:text-white transition-colors">
                <Sparkles size={18} className="mr-3"/>
                短剧 LoRA 资产库
             </div>
             <div className="flex items-center text-slate-400 cursor-pointer hover:text-white transition-colors">
                <Database size={18} className="mr-3"/>
                短剧团队素材
             </div>
        </div>
        
        <div className="mt-4 px-6 py-2">
            <div className="flex items-center justify-between text-slate-400 text-sm font-semibold mb-2 cursor-pointer hover:text-white">
                <div className="flex items-center">
                    <ShoppingCart size={16} className="mr-2"/>
                    资源市场 (Market)
                </div>
                <ChevronRight size={14}/>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
