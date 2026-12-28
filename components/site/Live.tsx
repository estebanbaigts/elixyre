'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { startLive } from './live-motion';

/** Anime les visuels de la page affichée ; repart à chaque changement de page. */
export function Live() {
  const pathname = usePathname();
  useEffect(() => startLive(document), [pathname]);
  return null;
}
