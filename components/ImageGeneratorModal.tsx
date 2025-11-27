import React, { useState } from 'react';
import { X, Wand2, Image as ImageIcon, Loader2, Download, AlertTriangle } from 'lucide-react';
import { ImageSize, AspectRatio } from '../types';
import { generateImage } from '../services/geminiService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const ImageGeneratorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>(ImageSize.SIZE_1K);
  const [ratio, setRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const base64Image = await generateImage(prompt, size, ratio);
      setResultImage(base64Image);
    } catch (err: any) {
      setError(err.message || "Failed to generate image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-slate-900 border border-slate-700 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
        
        {/* Left: Controls */}
        <div className="w-full md:w-1/3 p-6 border-b md:border-b-0 md:border-r border-slate-700 flex flex-col overflow-y-auto">
          <div className="flex items-center space-x-2 mb-6 text-purple-400">
            <Wand2 size={24} />
            <h2 className="text-xl font-bold text-white">Nano Banana Pro</h2>
          </div>

          <div className="space-y-6 flex-1">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your comic scene in detail..."
                className="w-full h-32 bg-slate-800 border border-slate-700 rounded-xl p-3 text-white text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Image Size</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(ImageSize).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                      size === s 
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50 ring-1 ring-purple-400' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Aspect Ratio</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(AspectRatio).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRatio(r)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                      ratio === r 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50 ring-1 ring-blue-400' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all ${
                loading || !prompt
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/25 active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Wand2 size={18} />
                  <span>Generate Image</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="w-full md:w-2/3 bg-black/50 p-6 flex items-center justify-center relative min-h-[400px]">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-slate-800/50 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors z-20"
          >
            <X size={20} />
          </button>

          {loading ? (
            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto mb-4">
                 <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-400 animate-pulse">Designing your universe...</p>
            </div>
          ) : resultImage ? (
            <div className="relative group w-full h-full flex items-center justify-center">
              <img 
                src={resultImage} 
                alt="Generated Art" 
                className="max-w-full max-h-[70vh] rounded-lg shadow-2xl object-contain"
              />
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
                    href={resultImage} 
                    download="starmanga-gen.png"
                    className="flex items-center space-x-2 bg-white text-black px-4 py-2 rounded-full font-bold shadow-lg hover:bg-slate-200"
                >
                    <Download size={16} />
                    <span>Download</span>
                </a>
              </div>
            </div>
          ) : error ? (
            <div className="text-center max-w-xs">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="text-red-500" size={32} />
                </div>
                <p className="text-red-400 mb-2 font-medium">Generation Failed</p>
                <p className="text-slate-500 text-sm">{error}</p>
            </div>
          ) : (
            <div className="text-center text-slate-600">
              <ImageIcon size={64} className="mx-auto mb-4 opacity-20" />
              <p>Enter a prompt and settings to start creating.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ImageGeneratorModal;
