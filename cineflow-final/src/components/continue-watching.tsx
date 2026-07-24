'use client';
import { useMemo } from 'react';
import { useLibrary } from '@/stores/library';
import { MediaRow } from './media-card';
import type { Media } from '@/types';

export function ContinueWatching() {
  const entries = useLibrary(s => s.entries);
  const items = useMemo<Media[]>(() => entries.filter(e => e.status === 'watching').slice(0, 12).map(e => ({
    id: e.mediaId,
    source: e.source,
    type: e.mediaType,
    title: e.title,
    overview: '',
    poster: e.poster ?? null,
    backdrop: null,
  })), [entries]);
  if (!items.length) return null;
  return <MediaRow title="متابعة المشاهدة" items={items}/>;
}
