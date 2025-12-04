import React, { useMemo } from 'react';
import { Coordinates, Emotion } from '../types';

interface RobotFaceProps {
  target: Coordinates;
  emotion: Emotion;
  isSpeaking: boolean;
}

export const RobotFace: React.FC<RobotFaceProps> = ({ target, emotion, isSpeaking }) => {
  
  // Calculate pupil position based on target (clamped to eye radius)
  // Input target is 0..1
  // We map 0.5, 0.5 to center.
  const calculateEyeLook = (val: number) => {
    return (val - 0.5) * 120; // 120px max movement range
  };

  const lookX = calculateEyeLook(target.x);
  const lookY = calculateEyeLook(target.y);

  // Eyelid configurations based on emotion
  const getEyelids = () => {
    switch (emotion) {
      case Emotion.HAPPY:
        return { top: 'h-1/2 rounded-b-[100px]', bottom: 'h-1/2 rounded-t-[100px] translate-y-full' }; // Eyes squinted shut/curved
      case Emotion.SAD:
        return { top: 'h-[40%] rotate-12 -translate-y-2', bottom: 'h-0' };
      case Emotion.SUSPICIOUS:
        return { top: 'h-[55%]', bottom: 'h-[20%]' };
      case Emotion.ANGRY:
        return { top: 'h-[60%] rotate-12 scale-110', bottom: 'h-0' };
      case Emotion.SLEEPY:
        return { top: 'h-[70%]', bottom: 'h-0' };
      case Emotion.SURPRISED:
        return { top: 'h-[-10%]', bottom: 'h-[-10%]' }; // Wide open
      case Emotion.LOVE:
        return { top: 'h-0', bottom: 'h-0' }; // Hearts handled elsewhere
      default: // Neutral
        return { top: 'h-[10%]', bottom: 'h-[10%]' };
    }
  };

  const eyelids = getEyelids();
  
  // Mouth animation
  const mouthWidth = isSpeaking ? 'w-16' : 'w-4';
  const mouthHeight = isSpeaking ? 'h-8' : 'h-4';
  const mouthRadius = isSpeaking ? 'rounded-[10px]' : 'rounded-full';

  // Eye shape helper
  const Eye = ({ side }: { side: 'left' | 'right' }) => (
    <div className="relative w-48 h-64 md:w-64 md:h-80 bg-white rounded-[40%] overflow-hidden eye-glow transition-all duration-300">
      {/* Pupil Container - Moves with tracking */}
      <div 
        className="absolute w-full h-full flex items-center justify-center transition-transform duration-100 ease-out will-change-transform"
        style={{ transform: `translate(${lookX}px, ${lookY}px)` }}
      >
        {/* The Pupil */}
        <div className={`relative w-24 h-32 md:w-32 md:h-40 bg-black rounded-[45%] flex items-center justify-center ${emotion === Emotion.LOVE ? 'scale-110' : ''}`}>
           {/* Reflection/Shine */}
           <div className="absolute top-6 right-6 w-8 h-8 bg-white rounded-full opacity-90 filter blur-[1px]" />
           <div className="absolute top-12 right-10 w-4 h-4 bg-white rounded-full opacity-60" />
           
           {/* Heart overlay for Love emotion */}
           {emotion === Emotion.LOVE && (
             <div className="text-pink-500 text-6xl animate-pulse">♥</div>
           )}
        </div>
      </div>

      {/* Eyelids - Animate based on emotion */}
      {/* Top Lid */}
      <div className={`absolute top-0 left-[-10%] w-[120%] bg-[#0f0518] transition-all duration-500 ease-in-out z-10 ${eyelids.top}`} />
      
      {/* Bottom Lid */}
      <div className={`absolute bottom-0 left-[-10%] w-[120%] bg-[#0f0518] transition-all duration-500 ease-in-out z-10 ${eyelids.bottom}`} />
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center gap-12 md:gap-20 scale-75 md:scale-100 transition-transform duration-500">
      {/* Eyes Container */}
      <div className="flex gap-8 md:gap-16">
        <Eye side="left" />
        <Eye side="right" />
      </div>

      {/* Mouth */}
      <div className={`
        bg-slate-300 shadow-[0_0_20px_rgba(255,255,255,0.4)]
        transition-all duration-150 ease-in-out
        ${mouthWidth} ${mouthHeight} ${mouthRadius}
        ${emotion === Emotion.HAPPY ? 'rounded-b-full w-20 h-10' : ''}
        ${emotion === Emotion.SAD ? 'rounded-t-full w-16 h-8 translate-y-4' : ''}
        ${emotion === Emotion.SURPRISED ? 'rounded-full w-12 h-16' : ''}
      `} />
    </div>
  );
};
