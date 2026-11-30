import { Link } from 'react-router-dom';
import { Icon } from '../../components/ui/Icon';

export function BackLink({ to }: { to: string }) {
  return (
    <Link
      to={to}
      aria-label="Back"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent active:bg-surface-2"
    >
      <Icon name="chevron-left" />
    </Link>
  );
}
