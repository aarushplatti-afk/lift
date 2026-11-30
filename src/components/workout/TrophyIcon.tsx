import { Icon } from '../ui/Icon';

export function TrophyIcon({ size = 20 }: { size?: number }) {
  return <Icon name="trophy" size={size} strokeWidth={2} className="shrink-0 text-pr-gold" />;
}
