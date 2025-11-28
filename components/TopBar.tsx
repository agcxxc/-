import React from 'react';
import { HelpCircle, User, Zap, Bell } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <div className="h-20 flex items-center justify-between px-8 bg-transparent z-50">
      <div className="flex flex-col">
        <h1 className="text-white text-2xl font-bold tracking-tight">
            欢迎回来，<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">创作者</span>
        </h1>
        <p className="text-slate-400 text-xs mt-1">今天也是充满灵感的一天</p>
      </div>

      <div className="flex items-center space-x-6">
        
        <div className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 text-slate-400 transition-colors cursor-pointer">
             <HelpCircle size={18} />
             <span className="ml-2 text-xs hidden md:block">遇到问题</span>
        </div>

        <div className="flex items-center bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5">
            <span className="text-xs text-slate-300 mr-3 font-mono flex items-center">
                <Zap size={14} className="text-yellow-400 mr-1.5 fill-yellow-400" />
                积分 30,000
            </span>
            <div className="w-px h-4 bg-white/10 mr-3"></div>
            <button className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300 uppercase tracking-wide">
                升级 Pro
            </button>
        </div>

        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px]">
                <div className="w-full h-full rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
                    <User size={16} className="text-white"/>
                </div>
            </div>
            <div className="hidden md:block">
                <div className="text-sm font-semibold text-white">主账户</div>
                <div className="text-[10px] text-slate-500 font-mono">admin@storycraft.com</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;