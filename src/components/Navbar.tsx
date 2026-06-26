import { NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="flex flex-wrap items-center gap-4 py-4 text-sm mb-6 border-b border-neutral-800/50 pb-4 font-mono font-medium">
      {['home', 'blog', 'stats'].map((path) => (
        <NavLink
          key={path}
          to={path === 'home' ? '/' : `/${path}`}
          className={({ isActive }) =>
            `hover:text-[#7986cb] transition-colors ${
              isActive ? 'text-white font-bold' : 'text-[#5c6bc0] underline'
            }`
          }
        >
          [{path}]
        </NavLink>
      ))}
    </nav>
  );
}
