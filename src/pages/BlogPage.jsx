import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ThumbsUp, Eye, MessageSquare, Send, Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function BlogPage() {
  const { lang, posts, togglePostLike, incrementPostView, addPostComment } = useStore();
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('post') || posts[0]?.id;
  const [selectedId, setSelectedId] = useState(initialId);
  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const param = searchParams.get('post');
    if (param) setSelectedId(param);
  }, [searchParams]);

  const activePost = posts.find((p) => p.id === selectedId) || posts[0];

  const handleSelectPost = (id) => {
    setSelectedId(id);
    incrementPostView(id);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!activePost || !author.trim() || !commentText.trim()) return;
    addPostComment(activePost.id, author, commentText);
    setCommentText('');
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#E2E8F0] pb-6">
        <span className="font-mono text-xs font-semibold text-[#15803D]">
          {lang === 'en'
            ? `TRÀ ĐÁ TECH LAB NOTES · ${posts.length} PUBLISHED GUIDES`
            : `NHẬT KÝ KỸ THUẬT TRÀ ĐÁ TECH · ${posts.length} BÀI VIẾT CHUYÊN SÂU`}
        </span>
        <h1 className="mt-2 text-3xl font-bold text-[#111827]">
          {lang === 'en'
            ? 'Refurbished Hardware Lab Notes & Buyer Guides'
            : 'Nhật ký Kỹ thuật & Cẩm nang Mua Laptop Cũ'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#475569]">
          {lang === 'en'
            ? 'Field notes from our Hanoi diagnostic bench, helping students verify motherboards, SSD health, thermal throttling, and MDM locks.'
            : 'Chia sẻ thực tế từ phòng kỹ thuật Hà Nội giúp sinh viên kiểm tra mainboard, độ bền SSD, tản nhiệt và tránh máy dính MDM.'}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Sidebar: All 5+ Posts */}
        <aside className="space-y-3 lg:col-span-5">
          {posts.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              onClick={() => handleSelectPost(post.id)}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                activePost?.id === post.id
                  ? 'border-[#15803D] bg-white ring-1 ring-[#15803D]'
                  : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[#64748B]">
                <span className="font-semibold text-[#15803D]">
                  #{String(idx + 1).padStart(2, '0')} · {lang === 'en' ? post.categoryEn : post.categoryVi}
                </span>
                <span>{post.date}</span>
              </div>
              <h2 className="mt-1.5 text-sm font-bold text-[#111827]">
                {lang === 'en' ? post.titleEn : post.titleVi}
              </h2>
              <div className="mt-2.5 flex items-center gap-4 font-mono text-[11px] text-[#475569]">
                <span className="inline-flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" /> {post.views}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ThumbsUp className="h-3.5 w-3.5 text-[#15803D]" /> {post.likes}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageSquare className="h-3.5 w-3.5" /> {post.comments.length}
                </span>
              </div>
            </button>
          ))}
        </aside>

        {/* Active Post Reader */}
        {activePost && (
          <article className="rounded-2xl border border-[#CBD5E1] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#64748B]">
              <span className="rounded bg-[#DCFCE7] px-2.5 py-1 font-semibold text-[#166534]">
                {lang === 'en' ? activePost.categoryEn : activePost.categoryVi}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> {activePost.date}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold leading-snug text-[#111827]">
              {lang === 'en' ? activePost.titleEn : activePost.titleVi}
            </h2>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9]">
              <img
                src={activePost.image}
                alt={activePost.titleEn}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-3 whitespace-pre-line text-sm leading-relaxed text-[#334155]">
              {lang === 'en' ? activePost.contentEn : activePost.contentVi}
            </div>

            {/* Interactive Like & Stats Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-[#E2E8F0] py-4">
              <div className="flex items-center gap-4 font-mono text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4" /> {activePost.views} {lang === 'en' ? 'views' : 'lượt xem'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4" /> {activePost.comments.length} {lang === 'en' ? 'comments' : 'bình luận'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => togglePostLike(activePost.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                <ThumbsUp className="h-3.5 w-3.5" />
                <span>
                  {lang === 'en' ? 'Helpful Guide' : 'Hữu ích'} ({activePost.likes})
                </span>
              </button>
            </div>

            {/* Comments Section */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-[#111827]">
                {lang === 'en' ? 'Community Q&A' : 'Hỏi đáp Cộng đồng'}
              </h3>

              <div className="mt-3 space-y-3">
                {activePost.comments.map((c, i) => (
                  <div key={i} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#111827]">{c.author}</span>
                      <span className="font-mono text-[#64748B]">{c.date}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#334155]">{c.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleCommentSubmit} className="mt-4 space-y-2.5">
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={lang === 'en' ? 'Your name / school (e.g. Nam - VNU-IS)' : 'Tên bạn / Trường (VD: Nam - VNU-IS)'}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#15803D]"
                  required
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={lang === 'en' ? 'Ask a hardware question...' : 'Đặt câu hỏi về kiểm định máy...'}
                    className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#15803D]"
                    required
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Post' : 'Gửi'}</span>
                  </button>
                </div>
              </form>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
