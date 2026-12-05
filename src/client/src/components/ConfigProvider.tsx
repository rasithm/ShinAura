import { useEffect, useState, type ReactNode } from 'react';
import { config, ConfigContext } from '../config';
import { api } from '../lib/api';
export function ConfigProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState(config);
  useEffect(() => {
    const controller = new AbortController();
    api<Partial<typeof config>>('config', { signal: controller.signal })
      .then((data) => {
        const next = { ...config };
        for (const key of Object.keys(next) as (keyof typeof config)[])
          if (typeof data[key] === 'string') next[key] = data[key]!;
        setValue(next);
      })
      .catch(() => {
        /* Public contact defaults remain available offline. */
      });
    return () => controller.abort();
  }, []);
  return (
    <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
  );
}
