const Dashboard = () => {
  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-10 space-y-8 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-text-main">
              Hello, Farok! 👋
            </h1>
            <p className="text-text-muted font-medium">
              Your financial summary is looking great today.
            </p>
          </div>
          <div className="flex items-center gap-4">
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
            <div className="flex items-center gap-3">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Farok"
                alt="Avatar"
                className="w-10 h-10 rounded-full border-2 border-brand-primary bg-white shadow-sm"
              />
            </div>
          </div>
        </header>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Balance Card */}
          <div className="balance-gradient p-8 rounded-[2.5rem] text-white shadow-2xl shadow-brand-primary/40 relative overflow-hidden group">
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
                <div className="space-y-1">
                  <p className="text-white/60 text-[10px] uppercase tracking-[0.3em] font-bold">
                    Card Holder
                  </p>
                  <p className="font-bold tracking-wider text-sm">
                    FAROK AHMED
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-white/60 text-[10px] uppercase tracking-[0.3em] font-bold">
                    Expires
                  </p>
                  <p className="font-bold text-sm">09/28</p>
                </div>
              </div>
            </div>
            {/* Animated decorative blobs */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-brand-secondary/40 rounded-full blur-2xl" />
          </div>
          {/* Income */}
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
              <h3 className="text-3xl font-black text-text-main">$7,240.00</h3>
            </div>
          </div>
          {/* Expenses */}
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
              <h3 className="text-3xl font-black text-text-main">$3,120.45</h3>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Container */}
          <div className="lg:col-span-2 glass-card rounded-[2.5rem] p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-text-main uppercase tracking-tight">
                Cash Flow
              </h3>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button className="px-5 py-2 rounded-lg bg-white dark:bg-slate-900 text-xs font-bold shadow-sm text-text-main">
                  Weekly
                </button>
                <button className="px-5 py-2 rounded-lg text-xs font-bold text-text-muted">
                  Monthly
                </button>
              </div>
            </div>
            <div className="h-64">
              <canvas id="activityChart" />
            </div>
          </div>
          {/* Quick Actions */}
          <div className="glass-card rounded-[2.5rem] p-8">
            <h3 className="text-xl font-black text-text-main uppercase tracking-tight mb-8">
              Send Money
            </h3>
            <div className="flex gap-5 overflow-x-auto no-scrollbar mb-10">
              <div className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center group-hover:bg-slate-50 transition-colors">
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
                    className="text-text-muted"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </div>
                <span className="text-[10px] font-black text-text-muted">
                  ADD
                </span>
              </div>
              {/* Mock Contacts */}
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sami"
                  className="w-14 h-14 rounded-full ring-2 ring-transparent hover:ring-brand-primary transition-all shadow-sm"
                />
                <span className="text-[10px] font-black text-text-muted">
                  SAMI
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
                  className="w-14 h-14 rounded-full ring-2 ring-transparent hover:ring-brand-primary transition-all shadow-sm"
                />
                <span className="text-[10px] font-black text-text-muted">
                  JOHN
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mila"
                  className="w-14 h-14 rounded-full ring-2 ring-transparent hover:ring-brand-primary transition-all shadow-sm"
                />
                <span className="text-[10px] font-black text-text-muted">
                  MILA
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.0"
                  className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl py-4.5 px-6 font-black text-2xl outline-none border-2 border-transparent focus:border-brand-primary/20 transition-all text-text-main"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-text-muted/50 text-sm tracking-widest">
                  USD
                </span>
              </div>
              <button className="w-full balance-gradient py-4.5 rounded-2xl text-white font-black shadow-xl shadow-brand-primary/30 active:scale-95 transition-all text-sm tracking-widest uppercase">
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
        {/* Recent Transactions */}
        <div className="glass-card rounded-[2.5rem] p-8 overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-text-main uppercase tracking-tight">
              Recent Activity
            </h3>
            <button className="text-sm font-black text-brand-primary hover:underline">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-text-muted text-[10px] uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">
                  <th className="pb-5 font-black">Description</th>
                  <th className="pb-5 font-black text-center">Date</th>
                  <th className="pb-5 font-black text-center">Status</th>
                  <th className="pb-5 font-black text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                <tr className="group">
                  <td className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-brand-primary shadow-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={20}
                          height={20}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 2v20" />
                          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-black text-sm text-text-main">
                          Adobe Creative Cloud
                        </p>
                        <p className="text-[11px] text-text-muted font-bold">
                          Monthly Plan
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 text-center text-sm font-bold text-text-main">
                    Feb 24, 2026
                  </td>
                  <td className="py-6 text-center">
                    <span className="px-3 py-1 bg-success/10 text-success text-[10px] font-black rounded-lg">
                      DONE
                    </span>
                  </td>
                  <td className="py-6 text-right font-black text-danger">
                    -$52.99
                  </td>
                </tr>
                <tr className="group">
                  <td className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-success shadow-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={20}
                          height={20}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-black text-sm text-text-main">
                          Upwork Payout
                        </p>
                        <p className="text-[11px] text-text-muted font-bold">
                          Withdrawal
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 text-center text-sm font-bold text-text-main">
                    Feb 22, 2026
                  </td>
                  <td className="py-6 text-center">
                    <span className="px-3 py-1 bg-success/10 text-success text-[10px] font-black rounded-lg">
                      DONE
                    </span>
                  </td>
                  <td className="py-6 text-right font-black text-success">
                    +$1,850.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default Dashboard;
