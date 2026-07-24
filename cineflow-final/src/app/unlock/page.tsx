'use client';
import { FormEvent, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { LockKeyhole } from 'lucide-react';

export default function UnlockPage() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  async function submit(event: FormEvent) {
    event.preventDefault(); setLoading(true); setError('');
    const response = await fetch('/api/unlock', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pin }) });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) { setError(body.error || 'رمز الدخول غير صحيح'); setLoading(false); return; }
    router.replace(params.get('next') || '/'); router.refresh();
  }
  return <main className="unlock-page"><motion.form initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} onSubmit={submit} className="unlock-card">
    <div className="app-mark"><LockKeyhole size={28}/></div><span className="eyebrow">CINEFLOW</span><h1>مكتبتك الخاصة</h1><p>أدخل رمزك الشخصي للمتابعة. لا توجد حسابات أو تسجيل دخول.</p>
    <label><span>رمز الدخول</span><input inputMode="numeric" autoComplete="current-password" value={pin} onChange={e=>setPin(e.target.value)} placeholder="••••••" autoFocus/></label>
    {error && <p className="form-error">{error}</p>}<button disabled={loading || pin.length < 4}>{loading?'جارٍ الفتح…':'فتح المكتبة'}</button>
  </motion.form></main>;
}
