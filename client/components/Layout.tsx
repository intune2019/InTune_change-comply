import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import MobileViewLink from "./MobileViewLink";

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <NavLink
      to={to}
      className={cn(
        "px-3 py-2 text-sm font-medium text-white/80 hover:text-white transition",
        active && "text-white",
      )}
    >
      {children}
    </NavLink>
  );
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex items-center justify-between h-16">
          <Link
            to="/security"
            className="font-extrabold tracking-tight text-xl"
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F8bc89232e7814ef9ad3abdef1e9005e5%2F0c00d3651e074713ba516c1bba2d3507?format=webp&width=800"
              alt="In.Tune"
              className="h-8 w-auto"
            />
          </Link>
          <nav className="flex items-center gap-1">
            <a
              href="https://trustintune.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-sm font-medium text-white/80 hover:text-white transition"
              aria-label="Home"
            >
              Home
            </a>
            <NavItem to="/security">Security</NavItem>
            <NavItem to="/trust">Trust Center</NavItem>
            <NavItem to="/legal/overview">Legal</NavItem>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border/60">
        <div className="container mx-auto py-6 text-sm text-white/60 flex flex-col sm:flex-row gap-2 sm:gap-6 items-center justify-between">
          <p>© {new Date().getFullYear()} In.Tune & Associates Inc.</p>
          <div className="flex flex-wrap gap-4">
            <Link className="hover:text-white" to="/legal/privacy">
              Privacy Policy
            </Link>
            <Link className="hover:text-white" to="/legal/terms">
              Terms of Service
            </Link>
            <Link className="hover:text-white" to="/legal/cookies">
              Cookie Policy
            </Link>
            <Link className="hover:text-white" to="/legal/dpa">
              DPA
            </Link>
            <Link className="hover:text-white" to="/legal/sla">
              SLA
            </Link>
            <Link className="hover:text-white" to="/legal/acceptable-use">
              Acceptable Use
            </Link>
            <Link className="hover:text-white" to="/disclaimer">
              Disclaimer
            </Link>
            <Link className="hover:text-white" to="/accessibility">
              Accessibility
            </Link>
            <Link className="hover:text-white" to="/copyright">
              Copyright
            </Link>
          </div>
        </div>
      </footer>
      <MobileViewLink />
    </div>
  );
}
