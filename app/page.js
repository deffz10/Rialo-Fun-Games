"use client";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#020617] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent blur-3xl pointer-events-none"></div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-cyan-500/20 bg-[#020617]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

          {/* LEFT SIDE */}
          <div className="flex items-center gap-8">

            {/* Logo */}
            <div className="flex items-center gap-3 font-bold text-lg">
              <img
                src="https://pbs.twimg.com/profile_images/1950265537784926208/qbjSWMDP_400x400.jpg"
                alt="Rialo Logo"
                className="w-8 h-8 rounded-md"
              />
              Rialo
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-5 text-gray-400">

              {/* X */}
              <a href="https://x.com/RialoHQ" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5 fill-current hover:text-cyan-400 transition"
                  viewBox="0 0 24 24">
                  <path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.828l-5.34-6.993L4.75 22H1.5l8.02-9.165L1 2h6.914l4.826 6.32L18.244 2z"/>
                </svg>
              </a>

              {/* Discord */}
              <a href="https://discord.com/invite/RialoProtocol" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5 fill-current hover:text-cyan-400 transition"
                  viewBox="0 0 24 24">
                  <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.211.375-.444.864-.608 1.249a18.27 18.27 0 00-5.487 0c-.164-.385-.397-.874-.608-1.249a.077.077 0 00-.079-.037 19.736 19.736 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.045-.32 13.579.099 18.057a.082.082 0 00.031.056 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.027c.462-.63.873-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128c.125-.094.25-.192.37-.291a.074.074 0 01.077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 01.078.01c.12.099.245.197.37.291a.077.077 0 01-.006.128 12.299 12.299 0 01-1.873.892.077.077 0 00-.04.107c.36.698.77 1.363 1.225 1.993a.076.076 0 00.084.028 19.876 19.876 0 005.993-3.03.077.077 0 00.031-.055c.5-5.177-.838-9.674-3.548-13.66a.061.061 0 00-.031-.028z"/>
                </svg>
              </a>

              {/* Telegram */}
              <a href="https://t.me/rialoprotocol" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5 fill-current hover:text-cyan-400 transition"
                  viewBox="0 0 24 24">
                  <path d="M9.993 15.675l-.396 4.457c.567 0 .813-.244 1.108-.537l2.664-2.546 5.522 4.041c1.013.56 1.733.266 2.005-.939L23.82 3.47c.352-1.607-.58-2.236-1.565-1.869L1.61 9.66c-1.56.607-1.536 1.479-.265 1.873l5.61 1.753 13.026-8.217c.614-.372 1.172-.166.712.207"/>
                </svg>
              </a>

            </div>

          </div>

          {/* RIGHT MENU */}
          <div className="hidden md:flex gap-8 text-sm tracking-widest text-gray-300">
            <a href="/" className="hover:text-cyan-400 transition">HOME</a>
            <a href="https://www.rialo.io/docs" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">DOCS</a>
            <a href="https://www.rialo.io/blog" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">BLOG</a>
            <a href="https://learn.rialo.io/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">LEARN</a>
            <a href="https://www.rialo.io/news" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">NEWS</a>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 min-h-screen relative z-10">

        <h1 className="text-6xl md:text-7xl font-extrabold text-cyan-400 drop-shadow-[0_0_25px_cyan]">
          RIALO ECOSYSTEM
        </h1>

        <p className="mt-6 max-w-xl text-gray-400 mx-auto">
          Choose your experience.  
          Play a simple game for fun or go onchain and flip the coin.
        </p>

        <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center">

          <a
            href="https://rialo-drops.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300 shadow-[0_0_20px_cyan]"
          >
            🎮 Launch Drop Bomb
          </a>

          <a
            href="https://junior-rialo-flip-lw3e.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black transition duration-300 shadow-[0_0_20px_pink]"
          >
            🎰 Launch CoinFlip
          </a>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="absolute bottom-4 w-full text-center text-gray-500 text-sm">
        Created By Juniorrr1945
      </footer>

    </div>
  );
}