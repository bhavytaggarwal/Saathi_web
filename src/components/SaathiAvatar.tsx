import type { MoodState } from '../types/saathi';

interface SaathiAvatarProps {
  mood?: MoodState;
  size?: number;
  className?: string;
}

export function SaathiAvatar({ mood = 'resting', size = 40, className = '' }: SaathiAvatarProps) {
  const ringColor =
    mood === 'shield'
      ? '#0F5E5C'
      : mood === 'happy'
        ? '#1D8A46'
        : '#E8730C';

  const bgFill =
    mood === 'shield'
      ? '#EAF4F3'
      : '#FFB547';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 108 108"
      className={className}
      role="img"
      aria-label="Saathi companion avatar"
    >
      <circle cx="54" cy="54" r="50" fill={bgFill} stroke={ringColor} strokeWidth="5" />
      <circle cx="54" cy="20" r="9" fill="#2E1C14" />
      <path fill="#2E1C14" d="M30,56a24,26 0 1,1 48,0l0,6l-48,0z" />
      <ellipse cx="54" cy="59" rx="20" ry="23" fill="#C98A5E" />
      {mood === 'happy' ? (
        <>
          <path d="M43,55q3,-3 6,0" fill="none" stroke="#2E1C14" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M59,55q3,-3 6,0" fill="none" stroke="#2E1C14" strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="46" cy="55.4" rx="2.8" ry={mood === 'thinking' ? 2.1 : 3.4} fill="#2E1C14" />
          <ellipse cx="62" cy="55.4" rx="2.8" ry={mood === 'thinking' ? 2.1 : 3.4} fill="#2E1C14" />
        </>
      )}
      <circle cx="54" cy="46" r="2.2" fill="#C8102E" />
      {mood === 'speaking' ? (
        <ellipse cx="54" cy="68" rx="5.5" ry="4.2" fill="#7A2E1D" />
      ) : mood === 'shield' ? (
        <path d="M47,67h14" fill="none" stroke="#7A2E1D" strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M46,66q8,8 16,0" fill="none" stroke="#7A2E1D" strokeWidth="2.8" strokeLinecap="round" />
      )}
    </svg>
  );
}
