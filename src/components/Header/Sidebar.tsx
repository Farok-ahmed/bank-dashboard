import { NavLink } from "react-router";

const Sidebar = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors
     ${
       isActive
         ? "bg-brand-primary/10 text-brand-primary font-bold"
         : "text-text-muted hover:bg-slate-100 dark:hover:bg-slate-800"
     }`;

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 glass-card border-r border-slate-200 dark:border-slate-800 p-6">
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 balance-gradient rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-brand-primary/20">
          N
        </div>
        <span className="text-xl font-bold tracking-tight text-text-main">
          NexusBank
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {/* Dashboard */}
        <NavLink to="/" end className={navClass}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width={7} height={9} x={3} y={3} rx={1} />
            <rect width={7} height={5} x={14} y={3} rx={1} />
            <rect width={7} height={9} x={14} y={12} rx={1} />
            <rect width={7} height={5} x={3} y={16} rx={1} />
          </svg>
          Dashboard
        </NavLink>

        {/* Transactions */}
        <NavLink to="/transactions" className={navClass}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v20" />
            <path d="m17 5-5-3-5 3" />
            <path d="m17 19-5 3-5-3" />
            <rect width={20} height={12} x={2} y={6} rx={2} />
          </svg>
          Transactions
        </NavLink>

        {/* Add Money */}
        <NavLink to="/add-money" className={navClass}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width={20} height={14} x={2} y={5} rx={2} />
            <line x1={2} x2={22} y1={10} y2={10} />
          </svg>
          Add Money
        </NavLink>

        {/* Savings */}
        <NavLink to="/savings" className={navClass}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          Savings
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
        <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] font-bold text-brand-primary mb-1 tracking-widest">
            PRO PLAN
          </p>
          <p className="text-xs text-text-muted mb-3 leading-tight">
            Get unlimited transfers and higher limits.
          </p>
          <button className="w-full py-2 bg-white dark:bg-slate-900 text-text-main rounded-lg text-xs font-bold shadow-sm hover:shadow-md transition-shadow">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
