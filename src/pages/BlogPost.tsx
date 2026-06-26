import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { blogs } from "../data/blogs";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { id } = useParams();
  const post = blogs.find((p) => p.id === id);

  if (!post) return <NotFound />;

  return (
    <article className="bg-white min-h-screen py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-6">
        <Link to="/blog" className="inline-flex items-center text-sm font-semibold text-slate hover:text-moss mb-10">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
        </Link>

        <span className="text-xs font-bold text-moss uppercase tracking-widest">{post.tag}</span>
        <h1 className="text-3xl md:text-4xl font-bold text-ink mt-4 mb-4 leading-tight">{post.title}</h1>
        <p className="text-sm text-slate/60 mb-10">
          {post.date} &middot; {post.readTime}
        </p>

        <div className="space-y-6 text-slate text-lg leading-relaxed">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-ink/[0.06] flex justify-between">
          <Link to="/blog" className="text-sm font-semibold text-ink hover:text-moss">
            More Insights
          </Link>
          <Link to="/contact" className="text-sm font-semibold text-moss hover:text-moss-deep">
            Ask our technical team &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
