import {NextResponse} from 'next/server';
import {adminDb} from '@/lib/supabase';
export async function GET(){
  const db=adminDb();
  const {data}=db?await db.from('library_entries').select('*').order('updated_at',{ascending:false}):{data:[]};
  const library=(data??[]).map(x=>({mediaId:x.media_id,source:x.source,mediaType:x.media_type,title:x.title,poster:x.poster,status:x.status,progress:x.progress,rating:x.rating,notes:x.notes,startedAt:x.started_at,finishedAt:x.finished_at,rewatchCount:x.rewatch_count,watchedEpisodes:x.watched_episodes??[],updatedAt:x.updated_at}));
  return new NextResponse(JSON.stringify({version:2,exportedAt:new Date().toISOString(),library},null,2),{headers:{'content-type':'application/json','content-disposition':'attachment; filename="cineflow-backup.json"'}})
}
