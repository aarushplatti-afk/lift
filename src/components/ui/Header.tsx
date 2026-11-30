import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface HeaderProps {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
}

const COLLAPSE_AT_PX = 12;

function useCollapsed(enabled: boolean): boolean {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      setCollapsed(window.scrollY > COLLAPSE_AT_PX);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
    };
  }, [enabled]);
  return enabled && collapsed;
}

export function Header({ title, left, right }: HeaderProps) {
  const large = left === undefined;
  const collapsed = useCollapsed(large);
  return (
    <header
      className={`pt-safe pl-safe pr-safe sticky top-0 z-10 border-b bg-bg/80 backdrop-blur-xl transition-colors motion-safe:duration-base ${
        large && !collapsed ? 'border-transparent' : 'border-border/60'
      }`}
    >
      <div className="flex min-h-[60px] items-center gap-2 px-2">
        {large ? (
          <h1
            className={`min-w-0 flex-1 origin-left truncate pl-2 font-display text-display font-bold uppercase leading-none tracking-wide motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-out-expo ${
              collapsed ? 'scale-[0.72]' : ''
            }`}
          >
            {title}
          </h1>
        ) : (
          <>
            <div className="flex min-w-tap justify-start">{left}</div>
            <h1 className="flex-1 truncate text-center font-display text-title font-bold uppercase leading-none tracking-wide">
              {title}
            </h1>
          </>
        )}
        <div className="flex min-w-tap justify-end">{right}</div>
      </div>
    </header>
  );
}
