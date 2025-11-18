'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function OwnerPage() {
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [links, setLinks] = useState<any[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(r => setSession(r.data.session)).catch(()=>null);
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => {
      authListener?.subscription.unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    (async () => {
      const { data: p } = await supabase.from('profiles').select('*').eq('owner_id', session.user?.id).limit(1).single();
      setProfile(p);
      if (p) {
        const { data: ls } = await supabase.from('links').select('*').eq('profile_id', p.id).order('position', { ascending: true });
        setLinks(ls || []);
      }
    })();
  }, [session]);

  async function addLink() {
    if (!profile) return;
    await fetch('/api/links', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ profile_id: profile.id, title: newTitle, url: newUrl }) });
    // refresh
    const { data: ls } = await supabase.from('links').select('*').eq('profile_id', profile.id).order('position', { ascending: true });
    setLinks(ls || []);
    setNewTitle(''); setNewUrl('');
  }

  if (!session) return (<div className="p-8">Please sign in via Supabase Auth to manage your demo profile.</div>);
  if (!profile) return (<div className="p-8">No profile found for your account. Create one via SQL or contact admin.</div>);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Owner Console — Demo</h1>
      <div className="mt-4">
        <h2 className="font-semibold">Profile</h2>
        <p>{profile.display_name || profile.handle}</p>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold">Links</h3>
        <ul className="mt-2 space-y-2">
          {links.map(l => <li key={l.id} className="flex justify-between"><span>{l.title}</span><a href={l.url} target="_blank">open</a></li>)}
        </ul>
        <div className="mt-4 flex gap-2">
          <input value={newTitle} onChange={e=>setNewTitle(e.target.value)} placeholder="Title" className="border rounded p-2" />
          <input value={newUrl} onChange={e=>setNewUrl(e.target.value)} placeholder="https://" className="border rounded p-2" />
          <button onClick={addLink} className="px-3 py-2 bg-accent text-white rounded">Add</button>
        </div>
      </div>
    </div>
  );
}
