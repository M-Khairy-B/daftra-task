import { useEffect, useRef } from 'react';

interface UseIntersectionObserverOptions {
  enabled?: boolean;
  onIntersect: () => void;
  rootMargin?: string;
}

// Fires `onIntersect` when the returned ref's element scrolls into view.
export function useIntersectionObserver<T extends Element>({
  enabled = true,
  onIntersect,
  rootMargin = '200px',
}: UseIntersectionObserverOptions) {
  const targetRef = useRef<T>(null);
  // Keep the latest callback without re-subscribing the observer on every render.
  const onIntersectRef = useRef(onIntersect);
  useEffect(() => {
    onIntersectRef.current = onIntersect;
  }, [onIntersect]);

  useEffect(() => {
    const target = targetRef.current;
    if (!enabled || !target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onIntersectRef.current();
        }
      },
      { rootMargin },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [enabled, rootMargin]);

  return targetRef;
}
