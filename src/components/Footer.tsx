import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';

const Footer = () => (
  <footer className="border-t border-border bg-card/50 px-6 py-12">
    <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
      <div>
        <img src={logo} alt="Efa Stream" className="mb-4 h-10" />
        <p className="text-sm text-muted-foreground">Namibia's premier streaming platform. Entertainment, education, and more — for every Namibian.</p>
      </div>
      <div>
        <h4 className="mb-3 font-heading text-sm font-bold text-foreground">Content</h4>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <Link to="/entertainment" className="hover:text-primary">Entertainment</Link>
          <Link to="/education" className="hover:text-primary">Education</Link>
          <Link to="/government" className="hover:text-primary">Government</Link>
          <Link to="/sports" className="hover:text-primary">Sports</Link>
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-heading text-sm font-bold text-foreground">More</h4>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <Link to="/kids" className="hover:text-primary">Kids & Family</Link>
          <Link to="/health" className="hover:text-primary">Health</Link>
          <Link to="/culture" className="hover:text-primary">Culture</Link>
          <Link to="/business" className="hover:text-primary">Business</Link>
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-heading text-sm font-bold text-foreground">Partners</h4>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <Link to="/partners" className="hover:text-primary">Partner Portal</Link>
          <Link to="/admin" className="hover:text-primary">Admin</Link>
        </div>
      </div>
    </div>
    <div className="mx-auto mt-8 max-w-7xl border-t border-border pt-6 text-center text-xs text-muted-foreground">
      © 2026 Efa Stream. All rights reserved. Made in Namibia 🇳🇦
    </div>
  </footer>
);

export default Footer;
