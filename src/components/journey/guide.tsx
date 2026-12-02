import wave from '@/assets/guide-full-wave.asset.json';
import clipboard from '@/assets/guide-full-clipboard.asset.json';
import notebook from '@/assets/guide-full-notebook.asset.json';
import microphone from '@/assets/guide-full-microphone.asset.json';
const poses = [wave, clipboard, notebook, microphone];
export function Guide({ pose = 0, className = '', decorative = false }: { pose?: number; className?: string; decorative?: boolean }) {
  const asset = poses[pose] ?? wave;
  return <img className={`journey-guide ${className}`} src={asset.url} alt={decorative ? '' : 'Your journey guide: a raccoon in a red SFU hoodie'} />;
}
