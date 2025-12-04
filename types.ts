export enum Emotion {
  NEUTRAL = 'neutral',
  HAPPY = 'happy',
  SAD = 'sad',
  SURPRISED = 'surprised',
  SUSPICIOUS = 'suspicious',
  ANGRY = 'angry',
  LOVE = 'love',
  SLEEPY = 'sleepy'
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface EyeState {
  pupilX: number; // -1 to 1
  pupilY: number; // -1 to 1
  blink: boolean;
}
