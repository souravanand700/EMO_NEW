import React from 'react';
import { Coordinates } from '../types';

interface VideoBackgroundProps {
  onHandMove: (coords: Coordinates | null) => void;
  onFrameCapture: (base64: string) => void;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = () => {
  // Mock version: No camera, no mediapipe logic for the demo.
  // This prevents permission prompts and "undefined" errors while testing UI.
  return (
    <div className="fixed bottom-4 right-4 w-32 h-24 flex items-center justify-center rounded-lg border-2 border-white/20 bg-black/50 z-50 pointer-events-none">
       <div className="text-center">
         <div className="text-xs text-white/50 font-bold">DEMO MODE</div>
         <div className="text-[10px] text-white/30">Camera Off</div>
       </div>
    </div>
  );
};