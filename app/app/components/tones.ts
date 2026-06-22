export const TONES = {
  orange: 'linear-gradient(160deg, #ff8a4c, #ed5400)',
  navy:   'linear-gradient(160deg, #1a52ab, #00337a)',
  sky:    'linear-gradient(160deg, #45a8e0, #2176b8)',
  teal:   'linear-gradient(160deg, #2bb6a8, #0e8378)',
  green:  'linear-gradient(160deg, #36b87e, #1f8a5b)',
  amber:  'linear-gradient(160deg, #f4b942, #d98708)',
  violet: 'linear-gradient(160deg, #8a73e6, #5b43c4)',
  slate:  'linear-gradient(160deg, #6c768c, #3a4256)',
} as const;

export type ToneName = keyof typeof TONES;
