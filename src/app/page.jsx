import Link from "next/link";
import { SafeCoverImage, SafeAvatar } from "./components/SafeImage";

const slugify = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const stripHtml = (html) => html.replace(/<[^>]+>/g, '');

// Rotating accent palette so the article grid doesn't feel monochrome
const ACCENTS = [
  { bar: "bg-violet-500", chip: "bg-violet-100 text-violet-700", ring: "group-hover:text-violet-600", card: "bg-violet-50/70 border-violet-100", hoverBg: "hover:bg-violet-50" },
  { bar: "bg-rose-500", chip: "bg-rose-100 text-rose-700", ring: "group-hover:text-rose-600", card: "bg-rose-50/70 border-rose-100", hoverBg: "hover:bg-rose-50" },
  { bar: "bg-amber-500", chip: "bg-amber-100 text-amber-700", ring: "group-hover:text-amber-600", card: "bg-amber-50/70 border-amber-100", hoverBg: "hover:bg-amber-50" },
  { bar: "bg-emerald-500", chip: "bg-emerald-100 text-emerald-700", ring: "group-hover:text-emerald-600", card: "bg-emerald-50/70 border-emerald-100", hoverBg: "hover:bg-emerald-50" },
  { bar: "bg-sky-500", chip: "bg-sky-100 text-sky-700", ring: "group-hover:text-sky-600", card: "bg-sky-50/70 border-sky-100", hoverBg: "hover:bg-sky-50" },
  { bar: "bg-fuchsia-500", chip: "bg-fuchsia-100 text-fuchsia-700", ring: "group-hover:text-fuchsia-600", card: "bg-fuchsia-50/70 border-fuchsia-100", hoverBg: "hover:bg-fuchsia-50" },
];

export const metadata = {
  title: "Popular Articles",
  description: "Stories Near You and more",
  icons: "/hirearrive.svg",
};

export default async function Blogs() {
  const res = await fetch('https://api.hirearrive.in/api/blogs/popular?count=20', { cache: 'no-store' });
  const posts = await res.json();

  if (!posts || posts.length === 0) {
    return <div className="p-6 text-center text-gray-500">No articles found.</div>;
  }

  const [topArticle, ...otherArticles] = posts;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-fuchsia-50 to-amber-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold tracking-wider text-indigo-600 uppercase bg-indigo-100 px-4 py-1.5 rounded-full mb-4">
            Blog
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-950">
            Top Articles
          </h1>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            The latest stories, insights, and updates worth reading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left - Featured Article */}
          <Link
            href={`/${slugify(topArticle.title)}-${topArticle._id}`}
            className="group md:col-span-2 bg-gradient-to-br from-white to-fuchsia-50 rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-indigo-100"
          >
            <div className="relative overflow-hidden">
              <SafeCoverImage
                src={topArticle.coverImage}
                alt={topArticle.title}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                ✦ Featured
              </span>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-fuchsia-600 transition-colors">
                {topArticle.title}
              </h2>
              <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                {stripHtml(topArticle.description).slice(0, 160)}...
              </p>
              <div className="flex items-center pt-4 border-t border-indigo-50">
                <SafeAvatar
                  src={topArticle.profileImage}
                  alt={topArticle.name}
                  className="w-9 h-9 rounded-full mr-3 object-cover ring-2 ring-fuchsia-100"
                />
                <div>
                  <p className="text-sm font-medium text-gray-800">{topArticle.name}</p>
                  <p className="text-xs text-gray-400">Author</p>
                </div>
              </div>
            </div>
          </Link>

          {/* Right - Other Articles List */}
          <div className="bg-gradient-to-b from-white to-indigo-50 rounded-2xl shadow-md border border-indigo-100 p-5 flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 pb-4 mb-1 border-b border-indigo-50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
              More Articles
            </h3>
            <div className="flex flex-col divide-y divide-indigo-50">
              {otherArticles.slice(0, 5).map((post, i) => {
                const accent = ACCENTS[i % ACCENTS.length];
                return (
                  <Link
                    key={post._id}
                    href={`/${slugify(post.title)}-${post._id}`}
                    className={`group flex items-start gap-3 p-3 rounded-xl -mx-1 transition-colors ${accent.hoverBg}`}
                  >
                    <SafeCoverImage
                      src={post.coverImage}
                      alt={post.title}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className={`font-semibold text-gray-800 ${accent.ring} transition-colors text-sm line-clamp-2`}>
                        {post.title}
                      </p>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                        {stripHtml(post.description).slice(0, 60)}...
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full List Below */}
        <div className="mt-16">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 whitespace-nowrap">All Articles</h2>
            <div className="h-px bg-gradient-to-r from-indigo-200 via-fuchsia-200 to-transparent w-full" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherArticles.map((post, i) => {
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <Link
                  key={post._id}
                  href={`/${slugify(post.title)}-${post._id}`}
                  className={`group ${accent.card} rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border flex flex-col`}
                >
                  <div className={`h-1.5 w-full ${accent.bar}`} />
                  <div className="overflow-hidden">
                    <SafeCoverImage
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className={`inline-block w-fit text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full mb-2 ${accent.chip}`}>
                      Article
                    </span>
                    <h3 className={`text-base font-semibold text-gray-900 ${accent.ring} transition-colors line-clamp-2`}>
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm mt-2 leading-relaxed line-clamp-2 flex-1">
                      {stripHtml(post.description).slice(0, 100)}...
                    </p>
                    <div className="flex items-center mt-4 pt-4 border-t border-gray-100">
                      <SafeAvatar
                        src={post.profileImage}
                        alt={post.name}
                        className="w-6 h-6 rounded-full mr-2 object-cover"
                      />
                      <span className="text-xs text-gray-500">By {post.name}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
