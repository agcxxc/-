import React from 'react';
import { HelpCircle, User, Zap } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <div className="h-20 flex items-center justify-between px-8 sticky top-0 z-50">
      <div className="flex flex-col">
        <h1 className="text-white text-lg font-bold tracking-tight">欢迎回来, 创作者</h1>
        <p className="text-slate-400 text-xs mt-0.5">今天也是充满灵感的一天</p>
      </div>

      <div className="flex items-center space-x-5">
        <button className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-all text-sm border border-white/5">
          <HelpCircle size={16} />
          <span>遇到问题</span>
        </button>

        <div className="flex items-center bg-[#0a0510]/60 rounded-full p-1 pl-5 pr-1 border border-white/10 shadow-inner backdrop-blur-md">
            <span className="text-xs text-slate-400 mr-4 font-mono flex items-center">
                <Zap size={12} className="text-yellow-400 mr-1.5 fill-yellow-400" />
                积分 30,000
            </span>
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer hover:shadow-[0_0_10px_rgba(124,58,237,0.5)] transition-shadow">
                升级 Pro
            </div>
        </div>

        <div className="flex items-center space-x-3 pl-5 border-l border-white/10">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center border-2 border-slate-600/50 shadow-lg">
                <User size={20} className="text-slate-300"/>
            </div>
            <div className="hidden md:block">
                <div className="text-xs font-bold text-white tracking-wide">Admin User</div>
                <div className="text-[10px] text-slate-500 font-mono">admin@storycraft.com</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;