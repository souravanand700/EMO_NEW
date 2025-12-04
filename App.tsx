import React, { useState, useEffect, useCallback } from 'react';
import { VideoBackground } from './components/VideoBackground';
import { RobotFace } from './components/RobotFace';
import { Coordinates, Emotion } from './types';

const DEFAULT_TARGET: Coordinates = { x: 0.5, y: 0.5 };

export default function App() {
  const [target, setTarget] = useState<Coordinates>(DEFAULT_TARGET);
  const [emotion, setEmotion] = useState<Emotion>(Emotion.NEUTRAL);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [connected, setConnected] = useState(false);
  
  // --- Simulation Logic ---

  useEffect(() => {
    if (!connected) return;

    // Simulation 1: Random Emotion Cycling
    // Changes the robot's mood every few seconds to demonstrate UI capabilities
    const emotionInterval = setInterval(() => {
      const emotions = Object.values(Emotion);
      // Pick a random emotion, excluding the current one to ensure a visible change
      const availableEmotions = emotions.filter(e => e !== emotion);
      const randomEmotion = availableEmotions[Math.floor(Math.random() * availableEmotions.length)];
      setEmotion(randomEmotion);
    }, 3500);

    // Simulation 2: Random Speaking
    // Simulates the robot talking (mouth movement) randomly
    const speakingInterval = setInterval(() => {
        // 30% chance to start speaking every 2 seconds
        if (Math.random() > 0.7) {
            setIsSpeaking(true);
            // Stop speaking after random duration (0.5s - 2.5s)
            setTimeout(() => setIsSpeaking(false), 500 + Math.random() * 2000);
        }
    }, 2000);

    return () => {
      clearInterval(emotionInterval);
      clearInterval(speakingInterval);
    };
  }, [connected, emotion]);

  // Simulate Hand Tracking via Mouse
  // We attach this to the window so the user can control the eyes with their mouse
  const handleMouseMove = useCallback((e: MouseEvent) => {
      if (!connected) return;
      
      // Calculate normalized coordinates (0 to 1)
      // Removed the '1 - ...' inversion so eyes follow cursor directly instead of mirroring
      const x = e.clientX / window.innerWidth; 
      const y = e.clientY / window.innerHeight;
      
      setTarget({ x, y });
  }, [connected]);

  useEffect(() => {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);


  const startDemo = () => {
      setConnected(true);
      setEmotion(Emotion.HAPPY);
      // Trigger a "hello" speak animation
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 1500);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gradient-to-b from-[#1a0b2e] to-[#430f58] text-white cursor-crosshair">
      
      {/* Mock Background Component */}
      <VideoBackground onHandMove={() => {}} onFrameCapture={() => {}} />

      {/* Main Face UI */}
      {/* pointer-events-none ensures the mouse can move freely over the face without blocked events */}
      <div className="relative w-full h-full flex items-center justify-center z-10 pointer-events-none">
        <RobotFace target={target} emotion={emotion} isSpeaking={isSpeaking} />
      </div>

      {/* Interactive Overlay */}
      <div className="absolute top-8 left-8 z-50 pointer-events-none">
        <h1 className="text-2xl font-bold tracking-widest text-purple-200 opacity-80 mb-2">EMO-V1 (DEMO)</h1>
        <div className="flex items-center gap-2">
           <div className={`w-3 h-3 rounded-full ${connected ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`} />
           <span className="text-xs uppercase tracking-wider text-purple-300">
             {connected ? 'Simulation Active' : 'Ready'}
           </span>
        </div>
      </div>

      {/* Start Button Overlay */}
      {!connected && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
           <div className="text-center">
             <button 
               onClick={startDemo}
               className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(147,51,234,0.5)]"
             >
               Start Demo Mode
             </button>
             <div className="mt-4 text-purple-300 text-sm max-w-md mx-auto space-y-2">
               <p><b>Camera & API disabled for this demo.</b></p>
               <ul className="list-disc list-inside opacity-80">
                 <li>Move your mouse to simulate hand tracking.</li>
                 <li>Emotions will cycle automatically.</li>
                 <li>Robot will "speak" randomly.</li>
               </ul>
             </div>
           </div>
        </div>
      )}

      {/* Decorative Elements */}
      <div className="absolute bottom-8 right-8 text-right opacity-50 pointer-events-none">
         <div className="text-xs text-purple-400">TRACKING: {connected ? 'MOUSE SIMULATION' : 'STANDBY'}</div>
         <div className="text-xs text-purple-400">EMOTION: {emotion.toUpperCase()}</div>
      </div>
    </div>
  );
}