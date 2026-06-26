import vimPost from '../content/posts/embracing-vim.md?raw';
import tabsPost from '../content/posts/spaces-vs-tabs.md?raw';

export interface Post {
  id: string;
  title: string;
  date: string;
  content: string;
}

export const posts: Post[] = [
  {
    id: 'embracing-vim',
    title: 'Embracing Vim: The Unsung Hero of Code Editors',
    date: 'April 9, 2024',
    content: vimPost,
  },
  {
    id: 'spaces-vs-tabs',
    title: 'Spaces vs. Tabs: The Indentation Debate Continues',
    date: 'April 8, 2024',
    content: tabsPost,
  },
];

export const getPostById = (id: string) => posts.find((post) => post.id === id);
