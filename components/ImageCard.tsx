
import React from 'react';
import { GeneratedImage } from '../types';

interface ImageCardProps {
  image: GeneratedImage;
  onDownload: (url: string, filename: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onDownload }) => {
  const getAspectRatioClasses = (ar: string) => {
    switch (ar) {
      case '1:1': return 'aspect-square';
      case '16:9': return 'aspect-video';
      case '9:16': return 'aspect-[9/16]';
      case '4:3': return 'aspect-[4/3]';
      case '3:4': return 'aspect-[3/4]';
      default: return 'aspect-square';
    }
  };

  return (
    <div className="group relative glass rounded-3xl overflow-hidden shadow-2xl transition-all hover:scale-[1.01]">
      <div className={`relative w-full ${getAspectRatioClasses(image.aspectRatio)} bg-slate-900 flex items-center justify-center overflow-hidden`}>
        <img
          src={image.url}
          alt={image.prompt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
          <p className="text-sm text-slate-200 line-clamp-2 font-medium mb-4">
            {image.prompt}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onDownload(image.url, `visionary-ai-${image.id}.png`)}
              className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 border border-white/10"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
            <div className="bg-white/10 backdrop-blur-md px-3 py-2.5 rounded-xl text-xs font-bold text-white border border-white/10 flex items-center uppercase tracking-tighter">
              {image.aspectRatio}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
