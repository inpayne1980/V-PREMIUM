import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const profileId = url.searchParams.get('profile_id');
  if (!profileId) return NextResponse.json({ error: 'missing profile_id' }, { status: 400 });
  const { data } = await supabase.from('links').select('*').eq('profile_id', profileId).order('position', { ascending: true });
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { profile_id, title, url } = body;
  if (!profile_id || !title || !url) return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  const { data, error } = await supabase.from('links').insert([{ profile_id, title, url }]).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
