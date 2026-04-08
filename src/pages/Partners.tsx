import { useState } from 'react';
import { videos, type Video } from '@/data/demoData';
import { Upload, Eye, CheckCircle, Clock, XCircle } from 'lucide-react';

const PARTNER_EMAIL = 'partner@efastream.com';
const PARTNER_PASS = 'partner123';

const Partners = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const partnerVideos = videos.filter(v => v.uploader === PARTNER_EMAIL);
  const approved = partnerVideos.filter(v => v.status === 'approved').length;
  const pending = partnerVideos.filter(v => v.status === 'pending').length;
  const totalViews = partnerVideos.reduce((sum, v) => sum + parseInt(v.views.replace('K', '000').replace('M', '000000')) || 0, 0);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === PARTNER_EMAIL && password === PARTNER_PASS) {
      setLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  if (!loggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-xl border border-border bg-card p-8">
          <h1 className="mb-2 font-heading text-2xl font-bold text-foreground">Partner Login</h1>
          <p className="mb-6 text-sm text-muted-foreground">Upload and manage your content on Efa Stream</p>
          {error && <p className="mb-4 text-sm text-destructive">{error}</p>}
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="mb-3 w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" className="mb-6 w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
          <button type="submit" className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-all hover:shadow-[var(--shadow-gold)]">Sign In</button>
          <p className="mt-4 text-center text-xs text-muted-foreground">Demo: partner@efastream.com / partner123</p>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Partner Dashboard</h1>
          <p className="text-sm text-muted-foreground">Manage your uploads</p>
        </div>
        <button onClick={() => setLoggedIn(false)} className="rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground">Logout</button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Upload className="h-5 w-5" />} label="Total Uploads" value={partnerVideos.length.toString()} />
        <StatCard icon={<CheckCircle className="h-5 w-5" />} label="Approved" value={approved.toString()} />
        <StatCard icon={<Eye className="h-5 w-5" />} label="Total Views" value={`${(totalViews / 1000).toFixed(0)}K`} />
      </div>

      <div className="mb-8 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 font-heading text-lg font-bold text-foreground">Upload New Content</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <input placeholder="Video Title" className="rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
          <select className="rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
            <option>Entertainment</option><option>Education</option><option>Health</option><option>Culture</option><option>Business</option><option>Sports</option>
          </select>
          <textarea placeholder="Description" rows={3} className="rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary md:col-span-2" />
          <div className="flex items-center gap-4 md:col-span-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border px-6 py-3 text-sm text-muted-foreground hover:border-primary">
              <Upload className="h-4 w-4" /> Upload Thumbnail
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border px-6 py-3 text-sm text-muted-foreground hover:border-primary">
              <Upload className="h-4 w-4" /> Upload Video
            </label>
          </div>
        </div>
        <button className="mt-4 rounded-lg bg-primary px-6 py-2.5 font-semibold text-primary-foreground hover:shadow-[var(--shadow-gold)]">Submit for Review</button>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <h2 className="border-b border-border p-4 font-heading text-lg font-bold text-foreground">Your Content</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-border text-muted-foreground"><th className="p-4">Title</th><th className="p-4">Category</th><th className="p-4">Status</th><th className="p-4">Views</th></tr></thead>
            <tbody>
              {partnerVideos.map(v => (
                <tr key={v.id} className="border-b border-border/50 transition-colors hover:bg-secondary/50">
                  <td className="p-4 font-medium text-foreground">{v.title}</td>
                  <td className="p-4 text-muted-foreground">{v.category}</td>
                  <td className="p-4"><StatusBadge status={v.status} /></td>
                  <td className="p-4 text-muted-foreground">{v.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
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

export default Partners;
