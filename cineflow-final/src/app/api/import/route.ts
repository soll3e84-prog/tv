import {NextResponse} from 'next/server';
import {adminDb} from '@/lib/supabase';
import {z} from 'zod';
const item=z.object({mediaId:z.string(),source:z.enum(['tmdb','anilist']),mediaType:z.enum(['movie','tv','anime']),title:z.string(),poster:z.string().nullable().optional(),status:z.enum(['watching','completed','plan','favorite','dropped','paused','hidden']),progress:z.number().default(0),rating:z.number().nullable().optional(),notes:z.string().optional(),startedAt:z.string().nullable().optional(),finishedAt:z.string().nullable().optional(),rewatchCount:z.number().int().default(0),watchedEpisodes:z.array(z.string()).default([])});
export async function POST(req:Request){
  try{
    const body=await req.json();const rows=z.array(item).parse(Array.isArray(body)?body:body.library);
    const db=adminDb();
    if(db&&rows.length){const payload=rows.map(b=>({media_id:b.mediaId,source:b.source,media_type:b.mediaType,title:b.title,poster:b.poster,status:b.status,progress:b.progress,rating:b.rating,notes:b.notes??'',started_at:b.startedAt,finished_at:b.finishedAt,rewatch_count:b.rewatchCount,watched_episodes:b.watchedEpisodes,updated_at:new Date().toISOString()}));const {error}=await db.from('library_entries').upsert(payload,{onConflict:'media_id,source'});if(error)throw error;}
    return NextResponse.json({ok:true,count:rows.length});
  }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Import failed'},{status:400})}
}
