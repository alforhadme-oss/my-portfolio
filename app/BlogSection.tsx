'use client';

import { useState } from 'react';
import { PortableText } from '@portabletext/react';

export default function BlogSection({ blogs }: { blogs: any[] }) {
  const [selectedBlog, setSelectedBlog] = useState<any | null>(null);

  if (!blogs || blogs.length === 0) return null;

  return (
    <section id="articles" className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white">Blog & Articles</h2>
        <p className="text-slate-400">Thoughts, tutorials, and recent writings.</p>
      </div>

      {/* Article Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog: any) => (
          <article
            key={blog._id}
            onClick={() => setSelectedBlog(blog)}
            className="cursor-pointer flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-cyan-500/50 hover:bg-slate-900"
          >
            <div className="space-y-3">
              {blog.publishedAt && (
                <p className="text-xs text-slate-400">
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              )}
              <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
              {blog.excerpt && (
                <p className="text-sm text-slate-400 line-clamp-3">{blog.excerpt}</p>
              )}
            </div>
            <div className="pt-4 mt-4 border-t border-slate-800/80 text-sm font-medium text-cyan-400">
              Read Full Article →
            </div>
          </article>
        ))}
      </div>

      {/* Full Article Modal */}
      {selectedBlog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 md:p-8 text-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBlog(null)}
              className="sticky top-0 float-right rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              ✕ Close
            </button>

            {selectedBlog.publishedAt && (
              <p className="text-xs text-cyan-400 mb-2">
                {new Date(selectedBlog.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            )}

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              {selectedBlog.title}
            </h2>

            <div className="space-y-4 text-slate-300 leading-relaxed">
              {selectedBlog.body ? (
                <PortableText value={selectedBlog.body} />
              ) : (
                <p>{selectedBlog.excerpt}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}