import React, { useState, useEffect, useRef } from 'react';
import { X, Wand2, Image as ImageIcon, Loader2, Download, AlertTriangle, Video, Clapperboard, Film, Sparkles, Clock, Palette, Upload, Zap, Sliders, Brush, RotateCcw } from 'lucide-react';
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
  { id: 'default', label: '智能默认', value: '' },
  { id: 'cyberpunk', label: '赛博朋克', value: 'Cyberpunk style, neon lights, high tech, futuristic, vibrant colors' },
  { id: 'chinese', label: '国风古韵', value: 'Chinese traditional style, Hanfu, ancient architecture, elegant, eastern aesthetics' },
  { id: 'ink', label: '水墨丹青', value: 'Chinese ink wash painting style, black and white, abstract, artistic brush strokes, traditional art' },
  { id: 'realistic', label: '写实人像', value: 'Photorealistic, 8k resolution, highly detailed, realistic texture, cinematic lighting, photography' },
  { id: 'chibi', label: 'Q版卡通', value: 'Chibi style, cute, big eyes, cartoon, anime, vibrant colors, super deformed' },
];

const PRESET_LORAS: LoraModel[] = [
  { id: 'mech-v2', name: '机甲战衣 V2', trigger: 'wearing mechanical armor, sci-fi exosuit, detailed metal parts', previewColor: 'from-blue-600 to-cyan-600', type: 'clothing' },
  { id: 'ghibli', name: '吉卜力画风', trigger: 'studio ghibli style, vibrant colors, fluffy clouds, lush green, anime landscape', previewColor: 'from-green-500 to-emerald-600', type: 'style' },
  { id: 'blind-box', name: '3D 盲盒公仔', trigger: 'pop mart style, 3d render, blender, cute, smooth texture, soft lighting', previewColor: 'from-pink-500 to-rose-500', type: 'style' },
  { id: 'line-art', name: '极致线稿', trigger: 'monochrome line art, technical drawing, detailed sketch, white background', previewColor: 'from-slate-500 to-gray-600', type: 'style' },
];

const ImageGeneratorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<MediaType>('image');
  const [prompt, setPrompt] = useState('');
  
  // Image Configs
  const [size, setSize] = useState<ImageSize>(ImageSize.SIZE_1K);
  const [ratio, setRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [selectedStyleId, setSelectedStyleId] = useState('default');
  const [customStyle, setCustomStyle] = useState('');
  
  // LoRA Configs
  const [loraList, setLoraList] = useState<LoraModel[]>(PRESET_LORAS);
  const [selectedLoraId, setSelectedLoraId] = useState<string | null>(null);
  const [loraWeight, setLoraWeight] = useState(0.8);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Video Configs
  const [videoDuration, setVideoDuration] = useState<VideoDuration>(VideoDuration.SHORT);

  // Edit Mode Configs
  const [isEditing, setIsEditing] = useState(false);
  const [editSourceImage, setEditSourceImage] = useState<string | null>(null);

  // State
  const [loading, setLoading] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  // Reset state when tab changes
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
        name: file.name.replace('.safetensors', '').replace('.pt', ''),
        trigger: 'custom lora style, high quality',
        previewColor: 'from-purple-600 to-indigo-600',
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
            setStatusMessage("正在根据指令重绘画面细节...");
            const editedImage = await editImage(editSourceImage, prompt);
            setResultUrl(editedImage);
            setEditSourceImage(editedImage);
        } else {
            setStatusMessage("正在加载 LoRA 模型并构建场景...");
            let finalPrompt = prompt;
            const style = IMAGE_STYLES.find(s => s.id === selectedStyleId);
            if (style && style.value) finalPrompt += `, style: ${style.value}`;
            if (customStyle.trim()) finalPrompt += `, additional style details: ${customStyle}`;
            if (selectedLoraId) {
                const lora = loraList.find(l => l.id === selectedLoraId);
                if (lora) {
                    const emphasis = loraWeight > 0.8 ? 'heavily' : loraWeight < 0.4 ? 'slightly' : 'moderately';
                    finalPrompt += `, (${lora.trigger}: ${loraWeight}), ${emphasis} influenced by ${lora.name} style`;
                }
            }
            const base64Image = await generateImage(finalPrompt, size, ratio);
            setResultUrl(base64Image);
        }
      } else {
        setStatusMessage("正在统筹 AI 演员与运镜...");
        const durationPrompt = `${prompt} (Target duration: ${videoDuration})`;
        const videoBlobUrl = await generateVideo(durationPrompt, ratio);
        setResultUrl(videoBlobUrl);
      }
    } catch (err: any) {
      setError(err.message || "生成失败，请稍后重试。");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#05030a]/90 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative bg-[#130b24] border border-violet-500/30 w-full max-w-6xl rounded-none md:rounded-2xl shadow-[0_0_80px_-20px_rgba(124,58,237,0.5)] flex flex-col md:flex-row overflow-hidden max-h-[95vh] ring-1 ring-white/10">
        
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-fuchsia-500 z-50 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-fuchsia-500 z-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-500 z-50 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-500 z-50 pointer-events-none"></div>

        {/* Left Panel: Controls */}
        <div className="w-full md:w-[420px] flex flex-col border-r border-white/5 bg-[#0f0518]/80">
          
          {/* Header */}
          <div className="p-6 border-b border-white/5 bg-gradient-to-r from-violet-900/20 to-transparent">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 mb-1">
                    <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 p-2 rounded shadow-lg shadow-purple-500/20">
                        <Wand2 size={20} className="text-white" />
                    </div>
                    <div>
                        <h2 className="text-lg font-black text-white tracking-widest uppercase">
                            {isEditing ? 'RETOUCH MODE' : 'CREATOR AGENT'}
                        </h2>
                        <div className="text-[10px] text-purple-400 font-bold tracking-wider">
                           {isEditing ? '画面精修模式' : '漫剧创作工作台'}
                        </div>
                    </div>
                </div>
                {isEditing && (
                    <button onClick={handleCancelEdit} className="text-slate-500 hover:text-white transition-colors">
                        <X size={18} />
                    </button>
                )}
            </div>
            {!isEditing && <p className="text-[10px] text-slate-500 mt-2 font-mono border-l-2 border-purple-500 pl-2">POWERED BY GEMINI NANO & VEO</p>}
          </div>

          {/* Tabs */}
          {!isEditing && (
            <div className="flex p-1.5 mx-6 mt-6 bg-black/40 rounded-lg border border-white/5">
                <button
                onClick={() => setActiveTab('image')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-md text-xs font-bold transition-all uppercase tracking-wide ${
                    activeTab === 'image' 
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
                >
                <ImageIcon size={14} />
                <span>漫画绘图</span>
                </button>
                <button
                onClick={() => setActiveTab('video')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-md text-xs font-bold transition-all uppercase tracking-wide ${
                    activeTab === 'video' 
                    ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-900/40' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
                >
                <Video size={14} />
                <span>短剧生成</span>
                </button>
            </div>
          )}

          {/* Form */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            
            {/* Edit Mode Source */}
            {isEditing && editSourceImage && (
                <div className="bg-black/40 p-3 rounded-lg border border-purple-500/30">
                    <label className="block text-xs font-bold text-purple-400 mb-2 uppercase tracking-wider flex items-center">
                        <ImageIcon size={12} className="mr-2" />
                        Ref Image
                    </label>
                    <div className="relative overflow-hidden h-32 w-full bg-[#05030a] flex items-center justify-center border border-white/10 rounded">
                        <img src={editSourceImage} alt="Source" className="h-full object-contain" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2">
                            <span className="text-[10px] text-white/80 font-mono">EDITING_ACTIVE...</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Prompt */}
            <div>
              <label className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
                <span>
                    {isEditing 
                        ? 'INPAINT INSTRUCTION' 
                        : activeTab === 'image' ? 'VISUAL PROMPT' : 'SCRIPT / STORY'
                    }
                </span>
                <Sparkles size={12} className={isEditing ? "text-purple-400" : "text-slate-600"} />
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={
                    isEditing 
                    ? "请描述修改细节 (e.g., 'Change hair to red')..."
                    : activeTab === 'image' 
                        ? "描述画面内容，例如：Cyberpunk city street, rain, neon lights..." 
                        : "粘贴小说或剧本片段..."
                }
                className={`w-full h-28 bg-black/40 border rounded-lg p-4 text-slate-200 text-sm focus:outline-none resize-none transition-all placeholder-slate-600 font-medium ${
                    isEditing 
                    ? "border-purple-500/50 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.2)]" 
                    : "border-white/10 focus:border-violet-500 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                }`}
              />
            </div>

            {/* Video Duration */}
            {!isEditing && activeTab === 'video' && (
               <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Duration</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={() => setVideoDuration(VideoDuration.SHORT)}
                        className={`py-3 px-4 rounded-lg text-xs font-bold border transition-all flex items-center justify-center space-x-2 ${
                          videoDuration === VideoDuration.SHORT
                            ? 'bg-fuchsia-500/10 border-fuchsia-500 text-fuchsia-400'
                            : 'bg-black/40 border-white/10 text-slate-500 hover:border-slate-600'
                        }`}
                      >
                         <Clock size={14} />
                         <span>&lt; 30s</span>
                      </button>
                      <button
                        onClick={() => setVideoDuration(VideoDuration.LONG)}
                        className={`py-3 px-4 rounded-lg text-xs font-bold border transition-all flex items-center justify-center space-x-2 ${
                          videoDuration === VideoDuration.LONG
                            ? 'bg-fuchsia-500/10 border-fuchsia-500 text-fuchsia-400'
                            : 'bg-black/40 border-white/10 text-slate-500 hover:border-slate-600'
                        }`}
                      >
                         <Clock size={14} />
                         <span>&gt; 30s</span>
                      </button>
                  </div>
               </div>
            )}

            {/* Image Styles */}
            {!isEditing && activeTab === 'image' && (
                <div>
                    <label className="flex items-center space-x-2 text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
                        <Palette size={12} />
                        <span>Art Style</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                        {IMAGE_STYLES.map((style) => (
                            <button
                                key={style.id}
                                onClick={() => setSelectedStyleId(style.id)}
                                className={`py-2 px-3 rounded text-xs font-bold border transition-all text-left truncate ${
                                    selectedStyleId === style.id
                                    ? 'bg-violet-500/20 border-violet-500 text-violet-300'
                                    : 'bg-black/40 border-white/10 text-slate-500 hover:border-slate-600 hover:text-slate-300'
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
                        placeholder="自定义关键词..."
                        className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-slate-300 text-xs focus:border-violet-500 outline-none placeholder-slate-700"
                    />
                </div>
            )}

            {/* LoRA */}
            {!isEditing && activeTab === 'image' && (
              <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                   <label className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <Zap size={12} className="text-yellow-500" />
                      <span>LoRA Adaptor</span>
                   </label>
                   {selectedLoraId && (
                     <div className="flex items-center space-x-2">
                        <Sliders size={12} className="text-slate-500" />
                        <input 
                          type="range" 
                          min="0.1" 
                          max="1.0" 
                          step="0.1" 
                          value={loraWeight}
                          onChange={(e) => setLoraWeight(parseFloat(e.target.value))}
                          className="w-16 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                        />
                     </div>
                   )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                   <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-square rounded border border-dashed border-slate-700 bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:border-violet-500 hover:bg-white/10 transition-all group"
                   >
                      <Upload size={16} className="text-slate-500 group-hover:text-violet-400 mb-1" />
                      <span className="text-[9px] text-slate-500 font-bold uppercase">Upload</span>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept=".safetensors,.pt,.ckpt" 
                        onChange={handleUploadLora}
                      />
                   </div>

                   {loraList.map((lora) => (
                      <div 
                        key={lora.id}
                        onClick={() => setSelectedLoraId(selectedLoraId === lora.id ? null : lora.id)}
                        className={`aspect-square rounded relative overflow-hidden cursor-pointer border transition-all group ${
                          selectedLoraId === lora.id 
                             ? 'border-violet-500 ring-1 ring-violet-500 grayscale-0' 
                             : 'border-white/10 hover:border-white/30 grayscale'
                        }`}
                      >
                         <div className={`absolute inset-0 bg-gradient-to-br ${lora.previewColor} opacity-40`}></div>
                         <div className="absolute inset-0 p-2 flex flex-col justify-end">
                            <span className="text-[9px] font-bold text-white leading-tight break-words drop-shadow-md">{lora.name}</span>
                         </div>
                      </div>
                   ))}
                </div>
              </div>
            )}

            {/* Resolution */}
            {!isEditing && activeTab === 'image' && (
                <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Resolution</label>
                <div className="grid grid-cols-3 gap-2">
                    {Object.values(ImageSize).map((s) => (
                    <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`py-2 px-3 rounded text-xs font-bold border transition-all ${
                        size === s 
                            ? 'bg-violet-500/10 border-violet-500 text-violet-400' 
                            : 'bg-black/40 border-white/10 text-slate-500 hover:border-slate-600'
                        }`}
                    >
                        {s}
                    </button>
                    ))}
                </div>
                </div>
            )}

            {/* Ratio */}
            {!isEditing && (
                <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                    {Object.values(AspectRatio).map((r) => {
                        if (activeTab === 'video' && r !== AspectRatio.WIDE && r !== AspectRatio.TALL) return null;
                        return (
                            <button
                                key={r}
                                onClick={() => setRatio(r)}
                                className={`py-2 px-3 rounded text-xs font-bold border transition-all ${
                                ratio === r 
                                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                                    : 'bg-black/40 border-white/10 text-slate-500 hover:border-slate-600'
                                }`}
                            >
                                {r}
                            </button>
                        );
                    })}
                </div>
                </div>
            )}

          </div>

          {/* Action Button */}
          <div className="p-6 border-t border-white/5 bg-black/20">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`w-full py-4 rounded font-black flex items-center justify-center space-x-2 transition-all relative overflow-hidden group shadow-lg ${
                loading || !prompt
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                  : isEditing
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]'
                    : activeTab === 'image' 
                        ? 'bg-violet-600 text-white hover:bg-violet-500 border border-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]'
                        : 'bg-fuchsia-600 text-white hover:bg-fuchsia-500 border border-fuchsia-500 hover:shadow-[0_0_20px_rgba(217,70,239,0.6)]'
              }`}
            >
              
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin relative z-10" />
                  <span className="relative z-10 text-xs uppercase tracking-[0.2em]">PROCESSING...</span>
                </>
              ) : (
                <>
                  {isEditing ? <Brush size={18} className="relative z-10"/> : (activeTab === 'image' ? <Wand2 size={18} className="relative z-10"/> : <Clapperboard size={18} className="relative z-10"/>)}
                  <span className="relative z-10 text-sm uppercase tracking-widest">
                    {isEditing ? 'CONFIRM EDIT' : (activeTab === 'image' ? 'GENERATE ART' : 'GENERATE SHORT')}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Panel: Preview */}
        <div className="flex-1 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1033] via-[#0a0510] to-[#000000] p-8 flex items-center justify-center relative overflow-hidden">
          
          {/* Background Grid in Preview */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
          <div className="absolute inset-0 opacity-10" 
             style={{ 
                 backgroundImage: `linear-gradient(#4c1d95 1px, transparent 1px), linear-gradient(90deg, #4c1d95 1px, transparent 1px)`, 
                 backgroundSize: '40px 40px' 
             }}>
          </div>

          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-black/50 rounded-full text-slate-500 hover:text-white hover:bg-white/10 transition-colors z-20 border border-white/5"
          >
            <X size={20} />
          </button>

          <div className="w-full h-full flex items-center justify-center z-10">
            {loading ? (
                <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-8">
                        <div className="absolute inset-0 border-t-2 border-l-2 border-violet-500 rounded-full animate-spin"></div>
                        <div className="absolute inset-4 border-r-2 border-b-2 border-fuchsia-500 rounded-full animate-spin-reverse"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                             <Sparkles className="text-white animate-pulse" size={32} />
                        </div>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 tracking-widest uppercase">{isEditing ? 'Enhancing...' : 'Generating...'}</h3>
                    <p className="text-violet-300 text-xs font-mono animate-pulse">{statusMessage}</p>
                </div>
            ) : resultUrl ? (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <div className="relative p-1 bg-gradient-to-br from-white/10 to-transparent rounded-lg shadow-2xl backdrop-blur-sm max-h-[70vh] max-w-full group">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/30 -translate-x-1 -translate-y-1"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/30 translate-x-1 translate-y-1"></div>
                        
                        {activeTab === 'image' ? (
                            <img src={resultUrl} alt="Generated" className="max-h-[65vh] object-contain rounded bg-black" />
                        ) : (
                            <video src={resultUrl} controls autoPlay loop className="max-h-[65vh] object-contain rounded bg-black" />
                        )}
                    </div>
                    
                    <div className="mt-8 flex space-x-4">
                        <a 
                            href={resultUrl} 
                            download={`starmanga-${activeTab}-${Date.now()}.${activeTab === 'image' ? 'png' : 'mp4'}`}
                            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded font-bold transition-all border border-white/10 hover:border-white/30 uppercase tracking-wider text-xs"
                        >
                            <Download size={16} />
                            <span>Save Asset</span>
                        </a>

                        {!isEditing && activeTab === 'image' && (
                            <button 
                                onClick={handleStartEdit}
                                className="flex items-center space-x-2 bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 rounded font-bold transition-all border border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] uppercase tracking-wider text-xs"
                            >
                                <Brush size={16} />
                                <span>Inpaint / Edit</span>
                            </button>
                        )}
                        
                         {isEditing && (
                            <button 
                                onClick={handleCancelEdit}
                                className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-8 py-3 rounded font-bold transition-all border border-slate-700 uppercase tracking-wider text-xs"
                            >
                                <RotateCcw size={16} />
                                <span>Cancel</span>
                            </button>
                        )}
                    </div>
                </div>
            ) : error ? (
                <div className="text-center max-w-md p-8 bg-red-900/20 border border-red-500/30 rounded backdrop-blur-md">
                    <AlertTriangle className="text-red-500 w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-red-400 mb-2 uppercase tracking-wide">System Error</h3>
                    <p className="text-slate-400 text-xs font-mono">{error}</p>
                </div>
            ) : (
                <div className="text-center max-w-lg">
                    <div className="w-32 h-32 bg-gradient-to-br from-violet-900/20 to-fuchsia-900/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/5 relative">
                        <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-full animate-spin-slow"></div>
                        {isEditing 
                            ? <Brush size={48} className="text-emerald-400 opacity-80" /> 
                            : (activeTab === 'image' ? <ImageIcon size={48} className="text-violet-400 opacity-80" /> : <Film size={48} className="text-fuchsia-400 opacity-80" />)
                        }
                    </div>
                    <h3 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase">
                        {isEditing 
                            ? 'Fine-Tune Mode' 
                            : (activeTab === 'image' ? 'Visual Synthesis' : 'Director Mode')
                        }
                    </h3>
                    <p className="text-slate-400 leading-relaxed font-light text-sm max-w-sm mx-auto">
                        {isEditing
                            ? "Input your modification commands to refine the generated asset using context-aware inpainting."
                            : (activeTab === 'image' 
                                ? "Initiate the Gemini Nano Pro engine to generate high-fidelity manga visuals with LoRA adaptation." 
                                : "Deploy the Veo Model to generate cinematic short-form video content from textual narratives.")
                        }
                    </p>
                </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImageGeneratorModal;