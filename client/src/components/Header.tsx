import { Activity, Database, Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-griseus-card border-b border-griseus-border sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-griseus-accent" />
              <span className="font-bold text-lg text-white">Griseus</span>
            </div>
            <span className="text-griseus-muted text-xs hidden sm:inline">Connecting Data Center Professionals</span>
          </div>

          <nav className="flex items-center gap-1">
            <NavItem active label="Ürün İstihbaratı" icon={<Activity className="w-4 h-4" />} />
            <NavItem label="Ontoloji" icon={<Zap className="w-4 h-4" />} />
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-400 font-medium">CANLI</span>
            </div>
            <span className="text-sm text-griseus-text">Gurkan Durak</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavItem({ label, icon, active }: { label: string; icon: React.ReactNode; active?: boolean }) {
  return (
    <button
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-all ${
        active
          ? 'bg-griseus-accent/20 text-griseus-accent font-medium'
          : 'text-griseus-muted hover:text-griseus-text hover:bg-griseus-border/50'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
