'use client';
import {useTheme} from 'next-themes';
import {Bell,Download,LogOut,Moon,RotateCcw,Sun,Upload} from 'lucide-react';
import {toast} from 'sonner';
import {useLibrary} from '@/stores/library';

export default function SettingsPage(){
  const{theme,setTheme}=useTheme();
  const entries=useLibrary(s=>s.entries);
  const exportJson=()=>{const b=new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),library:entries},null,2)],{type:'application/json'});download(b,'cineflow-backup.json')};
  const exportCsv=()=>{const rows=[['title','type','status','progress','rating'],...entries.map(x=>[x.title,x.mediaType,x.status,String(x.progress),String(x.rating??'')])];download(new Blob(['\ufeff'+rows.map(r=>r.map(v=>`"${v.replaceAll('"','""')}"`).join(',')).join('\n')],{type:'text/csv'}),'cineflow-library.csv')};
  const importJson=async(file?:File)=>{if(!file)return;try{const data=JSON.parse(await file.text());if(!Array.isArray(data.library))throw Error();for(const entry of data.library){await fetch('/api/library',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(entry)})}localStorage.setItem('cineflow-library',JSON.stringify(data.library));toast.success('تم استيراد النسخة');setTimeout(()=>location.reload(),700)}catch{toast.error('ملف النسخة غير صالح')}};
  const notifications=async()=>{if(!('Notification'in window))return toast.error('المتصفح لا يدعم الإشعارات');const r=await Notification.requestPermission();r==='granted'?toast.success('تم السماح بالإشعارات'):toast.error('لم يتم السماح بالإشعارات')};
  const logout=async()=>{await fetch('/api/logout',{method:'POST'});location.href='/unlock'};
  const reset=async()=>{if(!confirm('سيتم حذف مكتبتك نهائيًا. هل أنت متأكد؟'))return;await fetch('/api/reset',{method:'DELETE'});localStorage.removeItem('cineflow-library');location.reload()};
  return <div className="page narrow"><h1>الإعدادات</h1>
    <section className="panel settings"><h2>المظهر</h2><div className="segmented"><button className={theme==='light'?'active':''} onClick={()=>setTheme('light')}><Sun/> فاتح</button><button className={theme==='dark'?'active':''} onClick={()=>setTheme('dark')}><Moon/> داكن</button><button className={theme==='system'?'active':''} onClick={()=>setTheme('system')}>تلقائي</button></div></section>
    <section className="panel settings"><h2>التطبيق</h2><button className="setting-row" onClick={notifications}><Bell/> السماح بالإشعارات</button><button className="setting-row" onClick={logout}><LogOut/> قفل التطبيق</button></section>
    <section className="panel settings"><h2>النسخ الاحتياطي</h2><button className="setting-row" onClick={exportJson}><Download/> تصدير JSON</button><button className="setting-row" onClick={exportCsv}><Download/> تصدير CSV</button><label className="setting-row"><Upload/> استيراد نسخة<input hidden type="file" accept="application/json" onChange={e=>importJson(e.target.files?.[0])}/></label></section>
    <section className="panel settings danger"><h2>إعادة الضبط</h2><button className="setting-row" onClick={reset}><RotateCcw/> حذف جميع بيانات المشاهدة</button></section>
  </div>
}
function download(blob:Blob,name:string){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
