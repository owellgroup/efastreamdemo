import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import logo from '@/assets/logo.png';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Entertainment', path: '/entertainment' },
  { label: 'Education', path: '/education' },
  { label: 'Government', path: '/government' },
  { label: 'Kids & Family', path: '/kids' },
  { label: 'Health', path: '/health' },
  { label: 'Culture', path: '/culture' },
  { label: 'Business', path: '/business' },
  { label: 'Sports', path: '/sports' },
];

const Header = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="glass-strong sticky top-0 z-50 relative">
      <div className="mx-auto flex min-h-[5.25rem] max-w-[1440px] items-center gap-3 px-4 py-2 sm:min-h-[5.75rem] sm:gap-4 sm:px-5 lg:min-h-24 lg:py-2.5">
        <Link
          to="/"
          className="flex flex-shrink-0 items-center rounded-md p-1 ring-2 ring-primary/25 ring-offset-2 ring-offset-background/80 transition-shadow hover:ring-primary/45"
        >
          <img
            src={logo}
            alt="Efa Stream"
            className="h-14 w-auto max-h-[4.5rem] object-contain object-left drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] sm:h-16 sm:max-h-[5rem] lg:h-[4.75rem] lg:max-h-[5.25rem]"
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-2 lg:flex xl:gap-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`whitespace-nowrap rounded-lg px-3.5 py-2.5 text-base font-semibold tracking-tight transition-colors xl:px-4 xl:py-3 xl:text-lg ${
                location.pathname === item.path
                  ? 'bg-primary/15 text-primary shadow-sm'
                  : 'text-foreground/85 hover:bg-primary/10 hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {searchOpen ? (
            <div className="flex items-center">
              <input
                autoFocus
                placeholder="Search..."
                className="w-40 rounded-l-full border border-border bg-secondary px-4 py-1.5 text-sm text-foreground outline-none focus:border-primary"
              />
              <button onClick={() => setSearchOpen(false)} className="rounded-r-full border border-l-0 border-border bg-secondary px-3 py-1.5 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="rounded-full p-2.5 text-muted-foreground hover:text-primary">
              <Search className="h-6 w-6" />
            </button>
          )}
          <Link
            to="/partners"
            className="hidden shrink-0 whitespace-nowrap rounded-none bg-primary px-3 py-1.5 text-sm font-semibold leading-none text-primary-foreground transition-all hover:shadow-[var(--shadow-gold)] sm:inline-flex sm:items-center"
          >
            Sign In
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-full p-2.5 text-muted-foreground lg:hidden">
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="glass-strong absolute left-0 top-full w-full border-t border-border py-2 pb-5 shadow-lg lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-6 py-3.5 text-lg font-semibold ${
                location.pathname === item.path ? 'bg-primary/10 text-primary' : 'text-foreground/90'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
