import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export function BlogList() {
  return (
    <div className="flex flex-col gap-6 font-sans text-sm">
      <div className="border border-neutral-800 bg-neutral-900/40 shadow-sm">
         <div className="bg-neutral-800/80 border-b border-neutral-800 px-3 py-1.5 flex gap-2 text-white font-bold text-sm tracking-wide">
          <span>Writing</span>
        </div>
        <div className="p-4 sm:p-6 flex flex-col gap-4">
          {posts.map((post) => {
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
        </div>
      </div>
    </div>
  );
}
