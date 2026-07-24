'use client';

import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import type { Media, Season } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { useLibrary } from '@/stores/library';

export function SeasonList({ media, seasons }: { media: Media; seasons: Season[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return <div className="season-list">{seasons.map(season => <SeasonPanel key={season.id} media={media} season={season} open={open === season.seasonNumber} onToggle={() => setOpen(open === season.seasonNumber ? null : season.seasonNumber)} />)}</div>;
}

function SeasonPanel({ media, season, open, onToggle }: { media: Media; season: Season; open: boolean; onToggle: () => void }) {
  const toggleEpisode = useLibrary(s => s.toggleEpisode);
  const entry = useLibrary(s => s.entries.find(x => x.mediaId === media.id && x.source === media.source));
  const { data, isFetching } = useQuery<Season>({
    queryKey: ['season', media.id, season.seasonNumber],
    queryFn: async () => {
      const response = await fetch(`/api/season?type=${media.type === 'anime' ? 'tv' : media.type}&id=${media.id}&season=${season.seasonNumber}`);
      if (!response.ok) throw new Error('تعذر تحميل الموسم');
      return response.json();
    },
    enabled: open && media.source === 'tmdb',
  });
  const episodes = data?.episodes ?? season.episodes ?? [];
  return <section className="panel season-panel">
    <button className="season-toggle" onClick={onToggle}><span><b>{season.title}</b><small>{season.episodeCount} حلقة</small></span><ChevronDown className={open ? 'rotated' : ''}/></button>
    {open && <div className="episodes">{isFetching ? <p className="muted">جارٍ تحميل الحلقات…</p> : episodes.length ? episodes.map(ep => {
      const watched = entry?.watchedEpisodes.includes(ep.id) ?? false;
      return <button key={ep.id} className={watched ? 'episode watched' : 'episode'} onClick={() => toggleEpisode(media, ep.id, media.episodeCount)}>
        <span className="episode-number">{watched ? <Check size={16}/> : ep.episodeNumber}</span>
        <span><b>{ep.title}</b><small>{ep.airDate ?? ''}{ep.runtime ? ` • ${ep.runtime} دقيقة` : ''}</small></span>
      </button>;
    }) : <p className="muted">تفاصيل الحلقات غير متوفرة لهذا الموسم.</p>}</div>}
  </section>;
}
