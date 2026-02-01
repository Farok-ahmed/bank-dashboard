const NavBar = () => {
  return (
    <>
      <div className="md:hidden flex items-center justify-between p-4 glass-card sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 balance-gradient rounded-lg flex items-center justify-center text-white font-bold">
            N
          </div>
          <span className="font-bold text-text-main">NexusBank</span>
        </div>
        <button className="p-2 text-text-main">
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
            <line x1={4} x2={20} y1={12} y2={12} />
            <line x1={4} x2={20} y1={6} y2={6} />
            <line x1={4} x2={20} y1={18} y2={18} />
          </svg>
        </button>
      </div>
    </>
  )
}

export default NavBar
