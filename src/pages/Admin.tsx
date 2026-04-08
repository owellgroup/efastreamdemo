import { useState } from 'react';
import { videos, demoAnalytics, type Video } from '@/data/demoData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Eye, Upload, CheckCircle, Clock, XCircle, TrendingUp } from 'lucide-react';

const ADMIN_EMAIL = 'admin@efastream.com';
const ADMIN_PASS = 'admin123';

const Admin = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [contentList, setContentList] = useState(videos);
  const [tab, setTab] = useState<'overview' | 'content' | 'upload'>('overview');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      setLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  const updateStatus = (id: string, status: Video['status']) => {
    setContentList(prev => prev.map(v => v.id === id ? { ...v, status } : v));
  };

  if (!loggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-xl border border-border bg-card p-8">
          <h1 className="mb-2 font-heading text-2xl font-bold text-foreground">Admin Login</h1>
          <p className="mb-6 text-sm text-muted-foreground">Manage the Efa Stream platform</p>
          {error && <p className="mb-4 text-sm text-destructive">{error}</p>}
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="mb-3 w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" className="mb-6 w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
          <button type="submit" className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground hover:shadow-[var(--shadow-gold)]">Sign In</button>
          <p className="mt-4 text-center text-xs text-muted-foreground">Demo: admin@efastream.com / admin123</p>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <button onClick={() => setLoggedIn(false)} className="rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground">Logout</button>
      </div>

      <div className="mb-6 flex gap-2">
        {(['overview', 'content', 'upload'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${tab === t ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}>{t}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminStat icon={<Users className="h-5 w-5" />} label="Total Users" value={demoAnalytics.totalUsers.toLocaleString()} />
            <AdminStat icon={<Eye className="h-5 w-5" />} label="Total Views" value={`${(demoAnalytics.totalViews / 1000000).toFixed(1)}M`} />
            <AdminStat icon={<Upload className="h-5 w-5" />} label="Total Uploads" value={demoAnalytics.totalUploads.toString()} />
            <AdminStat icon={<TrendingUp className="h-5 w-5" />} label="Approved" value={demoAnalytics.approvedContent.toString()} />
          </div>

          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 font-heading text-lg font-bold text-foreground">Views by Category</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={demoAnalytics.topCategories}>
                  <XAxis dataKey="name" tick={{ fill: 'hsl(0,0%,55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(0,0%,55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(0,0%,8%)', border: '1px solid hsl(0,0%,16%)', borderRadius: 8, color: '#fff' }} />
                  <Bar dataKey="views" fill="hsl(42,100%,50%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 font-heading text-lg font-bold text-foreground">Monthly Views</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={demoAnalytics.monthlyViews}>
                  <XAxis dataKey="month" tick={{ fill: 'hsl(0,0%,55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(0,0%,55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(0,0%,8%)', border: '1px solid hsl(0,0%,16%)', borderRadius: 8, color: '#fff' }} />
                  <Line type="monotone" dataKey="views" stroke="hsl(42,100%,50%)" strokeWidth={3} dot={{ fill: 'hsl(42,100%,50%)', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {tab === 'content' && (
        <div className="rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b border-border text-muted-foreground"><th className="p-4">Title</th><th className="p-4">Category</th><th className="p-4">Uploader</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
              <tbody>
                {contentList.map(v => (
                  <tr key={v.id} className="border-b border-border/50 transition-colors hover:bg-secondary/50">
                    <td className="p-4 font-medium text-foreground">{v.title}</td>
                    <td className="p-4 capitalize text-muted-foreground">{v.category}</td>
                    <td className="p-4 text-muted-foreground">{v.uploader}</td>
                    <td className="p-4"><StatusBadge status={v.status} /></td>
                    <td className="flex gap-2 p-4">
                      <button onClick={() => updateStatus(v.id, 'approved')} className="rounded bg-green-500/15 px-2 py-1 text-xs text-green-400 hover:bg-green-500/25"><CheckCircle className="inline h-3 w-3" /> Approve</button>
                      <button onClick={() => updateStatus(v.id, 'rejected')} className="rounded bg-red-500/15 px-2 py-1 text-xs text-red-400 hover:bg-red-500/25"><XCircle className="inline h-3 w-3" /> Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'upload' && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-heading text-lg font-bold text-foreground">Upload Content (Admin)</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <input placeholder="Video Title" className="rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
            <select className="rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
              <option>Entertainment</option><option>Education</option><option>Government</option><option>Kids & Family</option><option>Health</option><option>Culture</option><option>Business</option><option>Sports</option>
            </select>
            <textarea placeholder="Description" rows={3} className="rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary md:col-span-2" />
          </div>
          <button className="mt-4 rounded-lg bg-primary px-6 py-2.5 font-semibold text-primary-foreground hover:shadow-[var(--shadow-gold)]">Upload & Publish</button>
        </div>
      )}
    </div>
  );
};

const AdminStat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="rounded-xl border border-border bg-card p-6">
    <div className="mb-2 text-primary">{icon}</div>
    <p className="text-2xl font-bold text-foreground">{value}</p>
    <p className="text-sm text-muted-foreground">{label}</p>
  </div>
);

const StatusBadge = ({ status }: { status: Video['status'] }) => {
  const styles = { approved: 'bg-green-500/15 text-green-400', pending: 'bg-yellow-500/15 text-yellow-400', rejected: 'bg-red-500/15 text-red-400' };
  const icons = { approved: <CheckCircle className="h-3.5 w-3.5" />, pending: <Clock className="h-3.5 w-3.5" />, rejected: <XCircle className="h-3.5 w-3.5" /> };
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}>{icons[status]} {status}</span>;
};

export default Admin;
