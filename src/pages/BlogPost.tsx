import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import { getPostById } from '../data/posts';

export function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = getPostById(id || '');

  if (!post) {
    return (
      <div className="flex flex-col gap-4 text-center py-20 font-sans border border-neutral-800 bg-neutral-900/40 shadow-sm">
        <h1 className="text-neutral-300 text-xl font-bold">404 - Post Not Found</h1>
        <Link to="/blog" className="text-[#5c6bc0] hover:underline font-mono">
          [ Return ]
        </Link>
      </div>
    );
  }

  const words = post.content.split(' ').length;
  const readingTime = Math.ceil(words / 200);

  return (
    <div className="flex flex-col gap-6 font-sans text-sm">
      <nav className="mb-2 font-mono">
        <Link 
          to="/blog" 
          className="text-[#5c6bc0] hover:text-[#7986cb] hover:underline text-sm font-bold"
        >
          [ Return to Board ]
        </Link>
      </nav>

      <div className="border border-neutral-800 bg-neutral-900/40 shadow-sm">
        <div className="bg-neutral-800/80 border-b border-neutral-800 px-3 py-1.5 flex flex-wrap items-center gap-3 text-neutral-400 font-bold text-xs sm:text-sm">
          <span className="text-white">{post.title}</span>
          <span className="text-neutral-500 font-normal">{post.date}</span>
          <span className="text-[#789922] font-mono text-xs font-normal">({readingTime} min read)</span>
          <span className="text-neutral-500 ml-auto hidden sm:inline font-mono font-normal">No.{Math.floor(Math.random() * 10000000)}</span>
        </div>
        
        <div className="p-4 sm:p-6 prose prose-invert prose-neutral max-w-none 
          prose-p:leading-normal prose-p:text-neutral-300
          prose-headings:text-white prose-headings:font-bold prose-headings:tracking-normal
          prose-h1:text-xl prose-h1:mt-6 prose-h1:mb-4
          prose-h2:text-lg prose-h2:mt-6 prose-h2:mb-3
          prose-h3:text-base prose-h3:mt-4 prose-h3:mb-2
          prose-a:text-[#5c6bc0] prose-a:underline hover:prose-a:text-[#7986cb]
          prose-strong:text-white prose-strong:font-bold
          prose-code:text-[#789922] prose-code:bg-neutral-800/50 prose-code:px-1 prose-code:border prose-code:border-neutral-800 prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-neutral-900/80 prose-pre:border prose-pre:border-neutral-800 prose-pre:rounded-none prose-pre:text-sm
          prose-blockquote:border-l-4 prose-blockquote:border-[#789922] prose-blockquote:text-[#789922] prose-blockquote:not-italic prose-blockquote:bg-neutral-800/30 prose-blockquote:py-1 prose-blockquote:px-4
          prose-li:text-neutral-300
          prose-img:rounded-none prose-img:border prose-img:border-neutral-800">
          <Markdown>{post.content}</Markdown>
        </div>
      </div>
    </div>
  );
}
