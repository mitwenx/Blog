import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export function Home() {
  return (
    <div className="flex flex-col gap-6 font-sans text-sm">
      <div className="border border-neutral-800 bg-neutral-900/40 shadow-sm">
        <div className="bg-neutral-800/80 border-b border-neutral-800 px-3 py-1.5 flex flex-wrap gap-2 text-white font-bold text-sm tracking-wide">
          <span>My Portfolio</span>
          <span className="text-neutral-500 ml-auto hidden sm:inline font-mono text-xs font-normal mt-0.5">No.1000000</span>
        </div>
        <div className="p-4 sm:p-6 text-neutral-300 leading-relaxed flex flex-col sm:flex-row gap-6">
          <div className="shrink-0 flex flex-col items-center">
             <div className="w-32 h-32 bg-neutral-800 border border-neutral-700 flex items-center justify-center text-4xl font-bold text-neutral-600">
               S
             </div>
             <div className="text-xs text-neutral-500 mt-2 font-mono">sam.jpg</div>
          </div>
          <div>
            <p className="mb-4 font-mono text-sm">
              <span className="text-[#789922]">{">be me"}</span><br />
              <span className="text-[#789922]">{">vim enthusiast"}</span><br />
              <span className="text-[#789922]">{">tab advocate"}</span>
            </p>
            <p>
              Finding unmatched efficiency in Vim's keystroke commands and tabs' flexibility for personal viewing preferences. This extends to my support for static typing, where its early error detection ensures cleaner code, and my preference for dark mode, which eases long coding sessions by reducing eye strain.
            </p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-800 bg-neutral-900/40 shadow-sm">
        <div className="bg-neutral-800/80 border-b border-neutral-800 px-3 py-1.5 flex gap-2 text-white font-bold text-sm tracking-wide">
          <span>Recent Writing</span>
        </div>
        <div className="p-4 sm:p-6 flex flex-col gap-4">
          {posts.slice(0, 3).map((post) => {
            const words = post.content.split(' ').length;
            const readingTime = Math.ceil(words / 200);
            return (
              <div key={post.id} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-neutral-800/50 pb-4 last:border-0 last:pb-0">
                 <span className="text-neutral-500 font-mono text-xs whitespace-nowrap">{post.date}</span>
                 <Link to={`/blog/${post.id}`} className="text-[#5c6bc0] hover:text-[#7986cb] hover:underline flex-1 font-medium">
                   {post.title}
                 </Link>
                 <span className="text-[#789922] font-mono text-xs whitespace-nowrap">({readingTime} min read)</span>
              </div>
            );
          })}
          <div className="mt-2 font-mono">
            <Link to="/blog" className="text-[#5c6bc0] hover:text-[#7986cb] hover:underline text-sm">[ View all posts ]</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
