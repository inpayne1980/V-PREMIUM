import Link from 'next/link';
export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full text-center">
        <h1 className="text-3xl font-bold">Vendo.Bio — Premium Demo</h1>
        <p className="mt-3 text-slate-600">Public demo profile: <Link href="/u/demo" className="text-accent underline">/u/demo</Link></p>
        <div className="mt-8 flex gap-3 justify-center">
          <Link href="/u/demo" className="px-4 py-2 rounded-md bg-accent text-white">Open Demo Profile</Link>
          <Link href="/owner" className="px-4 py-2 rounded-md border">Owner Console</Link>
        </div>
      </div>
    </main>
  );
}
