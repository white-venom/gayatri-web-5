import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { blogs } from "../data/blogs";

export default function Blog() {
  return (
    <div className="bg-paper min-h-screen py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-moss font-bold tracking-widest uppercase text-xs mb-5">
            <Sparkles className="w-4 h-4" /> AI-assisted Insights
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Lab Procurement Insights</h1>
          <p className="text-lg text-slate">
            Practical notes on reagent grades, traceability, and procurement — drafted with AI
            assistance and reviewed by our technical team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="bg-white rounded-2xl border border-ink/[0.06] p-8 flex flex-col hover:shadow-lg hover:border-moss/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-bold text-moss uppercase tracking-widest">{post.tag}</span>
                <span className="text-xs text-slate/60">{post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold text-ink mb-3 leading-snug group-hover:text-moss transition-colors">
                {post.title}
              </h3>
              <p className="text-slate text-sm mb-6 flex-grow">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-4 border-t border-ink/[0.05]">
                <span className="text-xs text-slate/60">{post.date}</span>
                <ArrowRight className="w-4 h-4 text-ink group-hover:text-moss group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
