import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

interface TabDef {
  to: string;
  label: string;
  icon: IconName;
}

const tabs: TabDef[] = [
  { to: '/', label: 'Workout', icon: 'dumbbell' },
  { to: '/history', label: 'History', icon: 'clock' },
  { to: '/progress', label: 'Progress', icon: 'trend' },
  { to: '/exercises', label: 'Exercises', icon: 'list' },
];

export function TabBar() {
  return (
    <nav
      aria-label="Main"
      data-hide-on-keyboard
      className="pb-safe pl-safe pr-safe fixed inset-x-0 bottom-0 z-20 border-t border-border/60 bg-surface/80 backdrop-blur-xl"
    >
      <ul className="flex">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex-1">
            <NavLink
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-caption transition-colors motion-safe:duration-fast ${
                  isActive ? 'font-semibold text-accent' : 'font-medium text-secondary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`relative flex h-8 w-14 items-center justify-center rounded-full transition-colors motion-safe:duration-base ${
                      isActive ? 'bg-accent-tint shadow-glow-sm' : ''
                    }`}
                  >
                    <Icon name={tab.icon} strokeWidth={isActive ? 2.25 : 1.75} />
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      />
                    ) : null}
                  </span>
                  <span>{tab.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
