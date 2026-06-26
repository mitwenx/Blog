export function Footer() {
  return (
    <footer className="mt-12 pt-6 border-t border-neutral-800/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
      <div className="flex flex-wrap items-center gap-2 text-[#5c6bc0]">
        [ <a href="https://strava.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#7986cb]">strava</a> ]
        [ <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#7986cb]">instagram</a> ]
        [ <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#7986cb]">youtube</a> ]
      </div>
      <div className="text-neutral-500">
        © {new Date().getFullYear()} MIT
      </div>
    </footer>
  );
}
