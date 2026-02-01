const AddMony = () => {
  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-10 space-y-8 overflow-y-auto">
        {/* DASHBOARD PAGE */}
        <div id="page-dashboard" className="page-fade space-y-8 hidden">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-text-main">
                Welcome Back! 👋
              </h1>
              <p className="text-text-muted font-medium">
                Here's your latest financial overview.
              </p>
            </div>
            <button className="p-3 rounded-xl glass-card relative hover:bg-slate-50 transition-colors text-text-main">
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
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span className="absolute top-3 right-3 w-2 h-2 bg-danger rounded-full ring-2 ring-white dark:ring-slate-900" />
            </button>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Balance Card (Explicit Fix for the gray box) */}
            <div className="balance-gradient p-8 rounded-[2.5rem] text-white shadow-2xl shadow-brand-primary/40 relative overflow-hidden group min-h-[220px]">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">
                      Total Balance
                    </p>
                    <h2 className="text-4xl font-black tracking-tight">
                      $42,500.80
                    </h2>
                  </div>
                  <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-md border border-white/20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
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
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/60 text-[10px] uppercase tracking-[0.3em] font-bold">
                      FAROK AHMED
                    </p>
                    <p className="font-bold tracking-wider text-sm uppercase">
                      Nexus Premium
                    </p>
                  </div>
                  <p className="font-bold text-sm">09/28</p>
                </div>
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
            </div>
            {/* Stats */}
            <div className="glass-card p-8 rounded-[2rem] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-success/10 rounded-2xl flex items-center justify-center text-success">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m12 19-7-7 7-7" />
                    <path d="M19 12H5" />
                  </svg>
                </div>
                <span className="px-3 py-1 bg-success/10 text-success text-xs font-black rounded-full">
                  +12%
                </span>
              </div>
              <div className="mt-8">
                <p className="text-text-muted text-sm font-bold uppercase tracking-wider mb-1">
                  Monthly Income
                </p>
                <h3 className="text-3xl font-black text-text-main">
                  $7,240.00
                </h3>
              </div>
            </div>
            <div className="glass-card p-8 rounded-[2rem] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-danger/10 rounded-2xl flex items-center justify-center text-danger">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <span className="px-3 py-1 bg-danger/10 text-danger text-xs font-black rounded-full">
                  -3%
                </span>
              </div>
              <div className="mt-8">
                <p className="text-text-muted text-sm font-bold uppercase tracking-wider mb-1">
                  Monthly Expenses
                </p>
                <h3 className="text-3xl font-black text-text-main">
                  $3,120.45
                </h3>
              </div>
            </div>
          </div>
        </div>
        {/* TRANSACTIONS PAGE */}
        <div id="page-transactions" className="page-fade space-y-8 hidden">
          <header>
            <h1 className="text-3xl font-extrabold text-text-main">History</h1>
            <p className="text-text-muted font-medium">
              Review your recent activity across all accounts.
            </p>
          </header>
          <div className="glass-card rounded-[2.5rem] p-8">
            <p className="text-center py-20 text-text-muted italic">
              No new transactions found in the last 24 hours.
            </p>
          </div>
        </div>
        {/* ADD PAGE (New Feature) */}
        <div id="page-add" className="page-fade space-y-8">
          <header>
            <h1 className="text-3xl font-extrabold text-text-main">
              Add New Transaction
            </h1>
            <p className="text-text-muted font-medium">
              Record a payment, income, or deposit to your account.
            </p>
          </header>
          <div className="max-w-2xl mx-auto">
            <div className="glass-card rounded-[2.5rem] p-10 space-y-8 relative overflow-hidden">
              {/* Form Content */}
              <div className="space-y-6 relative z-10">
                <div className="grid grid-cols-2 gap-4">
                  <button className="py-4 rounded-2xl bg-brand-primary text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-brand-primary/20">
                    Expense
                  </button>
                  <button className="py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-text-muted font-black text-xs uppercase tracking-widest">
                    Income
                  </button>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-2">
                    Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-2xl text-text-muted">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="0.0"
                      className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-3xl py-6 px-12 font-black text-4xl outline-none border-2 border-transparent focus:border-brand-primary/20 transition-all text-text-main"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-2">
                      Category
                    </label>
                    <select className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl py-4 px-6 font-bold text-sm outline-none border-2 border-transparent focus:border-brand-primary/20 transition-all text-text-main appearance-none">
                      <option>Shopping</option>
                      <option>Business</option>
                      <option>Entertainment</option>
                      <option>Food &amp; Drinks</option>
                      <option>Internal Transfer</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-2">
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl py-4 px-6 font-bold text-sm outline-none border-2 border-transparent focus:border-brand-primary/20 transition-all text-text-main"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-2">
                    Reference / Note
                  </label>
                  <textarea
                    placeholder="What was this for?"
                    rows={3}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl py-4 px-6 font-bold text-sm outline-none border-2 border-transparent focus:border-brand-primary/20 transition-all text-text-main resize-none"
                    defaultValue={""}
                  />
                </div>
                <button className="w-full balance-gradient py-6 rounded-3xl text-white font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/30 active:scale-95 transition-all">
                  Save Transaction
                </button>
              </div>
              {/* AI Helper Tooltip */}
              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-purple-500/20 transition-colors">
                <div className="w-10 h-10 bg-purple-500 text-white rounded-xl flex items-center justify-center">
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
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">
                    Nexus AI
                  </p>
                  <p className="text-xs text-text-muted font-bold">
                    Auto-fill category using receipt analysis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AddMony;
