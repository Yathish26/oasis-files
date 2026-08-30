import Link from "next/link";
import { formatDistanceToNow } from 'date-fns';
import AdBanner from '../components/Adbanner';
import { SafeCoverImage, SafeAvatar } from '../components/SafeImage';

export default function BlogContent({ post }) {
    const imageUrl = post.coverImage;
    const profileImage = post.userId?.profileImage;
    const authorName = post.userId?.name || "Unknown Author";
    const createdAt = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-fuchsia-50 to-amber-50 py-10 px-4">
            <div className="max-w-3xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors mb-6"
                >
                    ← Back to Articles
                </Link>

                <article className="bg-gradient-to-br from-white to-fuchsia-50 shadow-md rounded-2xl border border-indigo-100 overflow-hidden">
                    <div className="overflow-hidden">
                        <SafeCoverImage
                            src={imageUrl}
                            alt={post.title}
                            className="w-full h-80 object-cover"
                        />
                    </div>

                    <div className="p-6 md:p-8">
                        {post.category && (
                            <span className="inline-block text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-4 bg-indigo-100 text-indigo-700">
                                {post.category}
                            </span>
                        )}

                        <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-950 mb-5 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center pb-6 mb-6 border-b border-indigo-50">
                            <SafeAvatar
                                src={profileImage}
                                alt={authorName}
                                className="w-10 h-10 rounded-full mr-3 object-cover ring-2 ring-fuchsia-100"
                            />
                            <div>
                                <p className="text-sm font-semibold text-gray-800">{authorName}</p>
                                <p className="text-xs text-gray-500">{createdAt}</p>
                            </div>
                        </div>

                        <div
                            className="text-gray-700 leading-relaxed space-y-4"
                            dangerouslySetInnerHTML={{ __html: post.description || "" }}
                        />

                        <div className="mt-8">
                            <AdBanner />
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
}
