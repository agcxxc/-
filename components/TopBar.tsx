import React from 'react';
import { HelpCircle, User, Crown } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <div className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="text-slate-400 text-sm">
        欢迎回来，开启您的 AI 创作之旅
      </div>

      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors text-sm border border-slate-700">
          <HelpCircle size={16} />
          <span>遇到问题</span>
        </button>

        <div className="flex items-center bg-black rounded-full p-1 pl-4 pr-1 border border-slate-700">
            <span className="text-xs text-slate-400 mr-3">免费版 | 积分 30000</span>
            <div className="bg-slate-800 px-3 py-1 rounded-full text-xs text-white cursor-pointer hover:bg-slate-700">
                升级
            </div>
        </div>

        <div className="flex items-center space-x-2 pl-4 border-l border-slate-700">
            <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                <User size={18} className="text-slate-300"/>
            </div>
            <div className="hidden md:block">
                <div className="text-xs font-medium text-white">主账户</div>
                <div className="text-[10px] text-slate-500">admin@storycraft.com</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
