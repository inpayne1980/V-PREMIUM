import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

async function getProfile(handle: string) {
  const { data } = await supabase.from('profiles').select('*').eq('handle', handle).limit(1).single();
  return data;
}

async function getLinks(profileId: string) {
  const { data } = await supabase.from('links').select('*').eq('profile_id', profileId).order('position', { ascending: true });
  return data || [];
}

export default async function ProfilePage({ params }: { params: { handle: string } }) {
  const profile = await getProfile(params.handle);
  if (!profile) return <div className="p-8">Profile not found</div>;
  const links = await getLinks(profile.id);
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-lg text-center">
        <img src={profile.avatar_url || '/placeholder-avatar.png'} alt="avatar" className="mx-auto rounded-full w-28 h-28" />
        <h2 className="mt-4 text-2xl font-semibold">{profile.display_name || profile.handle}</h2>
        <p className="mt-2 text-slate-600">{profile.bio}</p>
        <div className="mt-6 space-y-3">
          {links.map((l: any) => (
            <a key={l.id} href={l.url} className="block px-4 py-3 rounded-xl border hover:shadow" target="_blank" rel="noreferrer">
              {l.title}
            </a>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/owner" className="text-sm underline">Owner Console</Link>
        </div>
      </div>
    </main>
  );
}
