import React, { useState, useEffect, useRef } from 'react';
import { X, Wand2, Image as ImageIcon, Loader2, Download, AlertTriangle, Video, Clapperboard, Film, Sparkles, Clock, Palette, Upload, Zap, Sliders, Brush, RotateCcw, Terminal } from 'lucide-react';
import { ImageSize, AspectRatio, MediaType, VideoDuration } from '../types';
import { generateImage, generateVideo, editImage } from '../services/geminiService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface LoraModel {
  id: string;
  name: string;
  trigger: string;
  previewColor: string;
  type: 'style' | 'character' | 'clothing';
}

const IMAGE_STYLES = [
  { 
    id: 'default', 
    label: '默认风格', 
    value: '', 
    color: 'bg-slate-700' 
  },
  { 
    id: 'cyberpunk', 
    label: '赛博朋克', 
    value: 'Cyberpunk style, neon lights, high tech, futuristic, vibrant colors', 
    color: 'bg-fuchsia-600' 
  },
  { 
    id: 'chinese_style', 
    label: '国风', 
    value: 'Chinese traditional painting style, elegant, ink wash, oriental aesthetics', 
    color: 'bg-red-700' 
  },
  { 
    id: 'ink_wash', 
    label: '水墨', 
    value: 'Chinese ink wash painting style, black and white, abstract, artistic brush strokes', 
    color: 'bg-gray-800' 
  },
  { 
    id: 'realistic', 
    label: '写实人像', 
    value: 'Photorealistic, 8k resolution, highly detailed, realistic texture, cinematic lighting, photography', 
    color: 'bg-blue-600' 
  },
  { 
    id: 'chibi', 
    label: 'Q版卡通', 
    value: 'Chibi style, cute, big eyes, cartoon, anime, vibrant colors, super deformed', 
    color: 'bg-yellow-500' 
  },
];

const PRESET_LORAS: LoraModel[] = [
  { id: 'mech-v2', name: '机甲装备 V2', trigger: 'wearing mechanical armor, sci-fi exosuit', previewColor: 'bg-blue-600', type: 'clothing' },
  { id: 'ghibli', name: '吉卜力画风', trigger: 'studio ghibli style, vibrant colors', previewColor: 'bg-green-500', type: 'style' },
  { id: 'pixel', name: '像素艺术', trigger: 'pixel art, 8-bit style', previewColor: 'bg-purple-500', type: 'style' },
  { id: 'line-art', name: '线稿风格', trigger: 'monochrome line art, technical drawing', previewColor: 'bg-slate-500', type: 'style' },
];

const ImageGeneratorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<MediaType>('image');
  const [prompt, setPrompt] = useState('');
  
  const [size, setSize] = useState<ImageSize>(ImageSize.SIZE_1K);
  const [ratio, setRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [selectedStyleId, setSelectedStyleId] = useState('default');
  const [customStyle, setCustomStyle] = useState('');
  
  const [loraList, setLoraList] = useState<LoraModel[]>(PRESET_LORAS);
  const [selectedLoraId, setSelectedLoraId] = useState<string | null>(null);
  const [loraWeight, setLoraWeight] = useState(0.8);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [videoDuration, setVideoDuration] = useState<VideoDuration>(VideoDuration.SHORT);

  const [isEditing, setIsEditing] = useState(false);
  const [editSourceImage, setEditSourceImage] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    setResultUrl(null);
    setError(null);
    setLoading(false);
    setPrompt('');
    setIsEditing(false);
    setEditSourceImage(null);
  }, [activeTab]);

  const handleUploadLora = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newLora: LoraModel = {
        id: `custom-${Date.now()}`,
        name: file.name.replace(/.(safetensors|pt)/, ''),
        trigger: 'custom lora style',
        previewColor: 'bg-indigo-600',
        type: 'style'
      };
      setLoraList(prev => [newLora, ...prev]);
      setSelectedLoraId(newLora.id);
    }
  };

  const handleStartEdit = () => {
    if (resultUrl && activeTab === 'image') {
      setEditSourceImage(resultUrl);
      setIsEditing(true);
      setResultUrl(null);
      setPrompt('');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditSourceImage(null);
    setPrompt('');
    setResultUrl(editSourceImage); 
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResultUrl(null);
    
    try {
      if (activeTab === 'image') {
        if (isEditing && editSourceImage) {
            setStatusMessage("正在进行局部重绘与细节精修...");
            const editedImage = await editImage(editSourceImage, prompt);
            setResultUrl(editedImage);
            setEditSourceImage(editedImage); // Update source for subsequent edits
        } else {
            setStatusMessage("正在解析 LoRA 权重与风格矩阵...");
            let finalPrompt = prompt;
            const style = IMAGE_STYLES.find(s => s.id === selectedStyleId);
            if (style && style.value) finalPrompt += `, style: ${style.value}`;
            if (customStyle.trim()) finalPrompt += `, additional style details: ${customStyle}`;
            if (selectedLoraId) {
                const lora = loraList.find(l => l.id === selectedLoraId);
                if (lora) {
                     finalPrompt += `, (${lora.trigger}: ${loraWeight})`;
                }
            }
            const base64Image = await generateImage(finalPrompt, size, ratio);
            setResultUrl(base64Image);
        }
      } else {
        setStatusMessage("Veo 模型正在渲染关键帧...");
        const durationPrompt = `${prompt} (Target duration: ${videoDuration})`;
        const videoBlobUrl = await generateVideo(durationPrompt, ratio);
        setResultUrl(videoBlobUrl);
      }
    } catch (err: any) {
      setError(err.message || "生成失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-[#130b24] w-full max-w-6xl border border-white/10 rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
        
        {/* Left Panel: Controls */}
        <div className="w-full md:w-[420px] flex flex-col border-r border-white/10 bg-black/20 backdrop-blur-md">
          
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-fuchsia-900/20 to-transparent">
            <div className="flex items-center space-x-2">
                {isEditing ? (
                    <Brush size={20} className="text-fuchsia-400" />
                ) : (
                    <Wand2 size={20} className="text-cyan-400" />
                )}
                <h2 className="text-lg font-bold text-white tracking-wide">
                    {isEditing ? '精修 / 重绘模式' : '漫剧创作 Agent'}
                </h2>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
            </button>
          </div>

          {/* Mode Toggle */}
          {!isEditing && (
            <div className="flex p-4 border-b border-white/10 space-x-2">
                <button
                onClick={() => setActiveTab('image')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'image' 
                    ? 'bg-white text-black shadow-lg shadow-white/10' 
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
                >
                <ImageIcon size={16} />
                <span>漫画绘图</span>
                </button>
                <button
                onClick={() => setActiveTab('video')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'video' 
                    ? 'bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg shadow-fuchsia-500/20' 
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
                >
                <Video size={16} />
                <span>短剧生成</span>
                </button>
            </div>
          )}

          {/* Form */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
            
            {/* Edit Mode Preview Source */}
            {isEditing && editSourceImage && (
                <div className="bg-black/30 p-3 rounded-xl border border-white/10">
                    <div className="text-xs text-slate-400 mb-2 font-bold flex justify-between">
                        <span>参考原图</span>
                        <button onClick={handleCancelEdit} className="text-red-400 hover:text-red-300 flex items-center space-x-1">
                            <RotateCcw size={12}/> <span>退出重绘</span>
                        </button>
                    </div>
                    <img src={editSourceImage} alt="Original" className="w-full h-32 object-cover rounded-lg opacity-80" />
                </div>
            )}

            {/* Prompt */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider flex items-center">
                 {isEditing ? <Brush size={12} className="mr-1"/> : <Terminal size={12} className="mr-1"/>}
                 {isEditing ? '修改指令 / Prompt' : activeTab === 'image' ? '画面描述 / Prompt' : '剧本 / Prompt'}
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={isEditing ? "请输入修改要求（例如：把头发改成红色，背景增加一些火焰特效...）" : "请输入详细的场景描述、角色外观、动作和环境..."}
                className="w-full h-32 bg-black/30 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder-slate-600 resize-none"
              />
            </div>

            {/* Video Duration */}
            {!isEditing && activeTab === 'video' && (
               <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">时长设置</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[VideoDuration.SHORT, VideoDuration.LONG].map((d) => (
                      <button
                        key={d}
                        onClick={() => setVideoDuration(d)}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center space-x-2 ${
                          videoDuration === d
                            ? 'bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-200'
                            : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                        }`}
                      >
                         <Clock size={14} />
                         <span>{d === VideoDuration.SHORT ? '30秒内' : '30秒以上'}</span>
                      </button>
                    ))}
                  </div>
               </div>
            )}

            {/* Image Styles */}
            {!isEditing && activeTab === 'image' && (
                <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider flex items-center">
                        <Palette size={12} className="mr-1" /> 风格选择
                    </label>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                        {IMAGE_STYLES.map((style) => (
                            <button
                                key={style.id}
                                onClick={() => setSelectedStyleId(style.id)}
                                className={`py-2 px-1 text-[10px] rounded-lg border transition-all truncate ${
                                    selectedStyleId === style.id
                                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200'
                                    : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                                }`}
                            >
                                {style.label}
                            </button>
                        ))}
                    </div>
                    <input 
                        type="text" 
                        value={customStyle}
                        onChange={(e) => setCustomStyle(e.target.value)}
                        placeholder="自定义风格关键词（如：低多边形...）"
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500/50"
                    />
                </div>
            )}

            {/* LoRA */}
            {!isEditing && activeTab === 'image' && (
              <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                   <label className="text-xs font-bold text-slate-300 flex items-center">
                      <Zap size={12} className="mr-1 text-yellow-400"/> LoRA 模型适配
                   </label>
                   {selectedLoraId && (
                     <div className="flex items-center space-x-2">
                        <span className="text-[10px] text-slate-500">权重</span>
                        <input 
                          type="range" 
                          min="0.1" 
                          max="1.0" 
                          step="0.1" 
                          value={loraWeight}
                          onChange={(e) => setLoraWeight(parseFloat(e.target.value))}
                          className="w-16 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-[10px] text-slate-300 w-4">{loraWeight}</span>
                     </div>
                   )}
                </div>

                <div className="flex space-x-2 overflow-x-auto pb-2 custom-scrollbar">
                   <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-shrink-0 w-16 h-20 border border-dashed border-slate-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 hover:bg-cyan-500/5 transition-colors"
                   >
                      <Upload size={16} className="text-slate-500 mb-1" />
                      <span className="text-[10px] text-slate-500">上传</span>
                      <input type="file" ref={fileInputRef} className="hidden" accept=".safetensors" onChange={handleUploadLora} />
                   </div>

                   {loraList.map((lora) => (
                      <div 
                        key={lora.id}
                        onClick={() => setSelectedLoraId(selectedLoraId === lora.id ? null : lora.id)}
                        className={`flex-shrink-0 w-16 h-20 rounded-lg relative cursor-pointer overflow-hidden transition-all ${
                          selectedLoraId === lora.id ? 'ring-2 ring-cyan-500' : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                         <div className={`absolute inset-0 ${lora.previewColor}`}></div>
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                         <div className="absolute bottom-1 left-1 right-1">
                            <div className="text-[9px] font-bold text-white leading-tight truncate">{lora.name}</div>
                         </div>
                      </div>
                   ))}
                </div>
              </div>
            )}

            {/* Controls Row */}
            {!isEditing && (
                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">分辨率 / Size</label>
                        <select 
                            value={size} 
                            onChange={(e) => setSize(e.target.value as ImageSize)}
                            className="w-full bg-black/30 border border-white/10 rounded-lg text-xs p-2 text-white focus:outline-none"
                        >
                            {Object.values(ImageSize).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">画面比例</label>
                        <select 
                            value={ratio} 
                            onChange={(e) => setRatio(e.target.value as AspectRatio)}
                            className="w-full bg-black/30 border border-white/10 rounded-lg text-xs p-2 text-white focus:outline-none"
                        >
                             {Object.values(AspectRatio).map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                     </div>
                </div>
            )}

          </div>

          {/* Action Button */}
          <div className="p-5 border-t border-white/10 bg-black/40">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center space-x-2 ${
                loading 
                    ? 'bg-slate-700 text-slate-400 cursor-wait'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/25 hover:shadow-cyan-500/40'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>生成中...</span>
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  <span>{isEditing ? '确认修改' : '立即生成'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Panel: Preview */}
        <div className="flex-1 bg-[#0b0816] relative flex items-center justify-center p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/50 via-[#0b0816] to-[#0b0816]">
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-20" 
              style={{ backgroundImage: 'linear-gradient(#1f2937 1px, transparent 1px), linear-gradient(90deg, #1f2937 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          </div>

          <div className="w-full h-full flex items-center justify-center z-10">
            {loading ? (
                <div className="text-center">
                    <div className="relative w-20 h-20 mx-auto mb-6">
                        <div className="absolute inset-0 rounded-full border-t-2 border-cyan-500 animate-spin"></div>
                        <div className="absolute inset-2 rounded-full border-r-2 border-purple-500 animate-spin-slow"></div>
                        <div className="absolute inset-4 rounded-full border-b-2 border-fuchsia-500 animate-spin"></div>
                    </div>
                    <p className="text-cyan-400 text-sm font-mono animate-pulse">{statusMessage}</p>
                </div>
            ) : resultUrl ? (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <div className="relative group max-h-[70vh] rounded-lg overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
                        {activeTab === 'image' ? (
                            <img src={resultUrl} alt="Generated" className="max-h-[65vh] object-contain" />
                        ) : (
                            <video src={resultUrl} controls autoPlay loop className="max-h-[65vh] object-contain" />
                        )}
                        
                        {/* Overlay Actions */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-center space-x-4">
                             <a 
                                href={resultUrl} 
                                download={`starmanga-asset-${Date.now()}`}
                                className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-2 transition-colors border border-white/10"
                             >
                                <Download size={14} />
                                <span>保存</span>
                             </a>

                             {!isEditing && activeTab === 'image' && (
                                <button 
                                    onClick={handleStartEdit}
                                    className="bg-fuchsia-500/80 backdrop-blur-md hover:bg-fuchsia-500 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-2 transition-colors border border-white/10"
                                >
                                    <Brush size={14} />
                                    <span>精修 / 重绘</span>
                                </button>
                             )}
                        </div>
                    </div>
                </div>
            ) : error ? (
                <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-2xl max-w-md">
                    <AlertTriangle size={40} className="text-red-400 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-white mb-2">系统错误</h3>
                    <p className="text-red-300 text-sm">{error}</p>
                </div>
            ) : (
                <div className="text-center opacity-40">
                     <div className="w-24 h-24 bg-white/5 rounded-full mx-auto mb-6 flex items-center justify-center border border-white/10">
                        {activeTab === 'image' ? <ImageIcon size={40} className="text-white"/> : <Video size={40} className="text-white"/>}
                     </div>
                     <h3 className="text-xl font-bold text-white mb-2">等待指令</h3>
                     <p className="text-slate-400 text-sm max-w-xs mx-auto">请在左侧面板输入 Prompt 并配置参数，AI 将为您生成高质量{activeTab === 'image' ? '漫画' : '短剧'}素材。</p>
                </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImageGeneratorModal;