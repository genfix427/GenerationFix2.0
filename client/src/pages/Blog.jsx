import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { api } from '../lib';

export default function Blog({ initialPosts = null }) {
  const [posts, setPosts] = useState(initialPosts || []);
  const [loading, setLoading] = useState(!initialPosts);
  useEffect(() => {
    if (initialPosts) return;
    api.get('/blog').then((response) => setPosts(response.data.data || [])).catch(() => setPosts([])).finally(() => setLoading(false));
  }, [initialPosts]);
  return <><PageHero eyebrow="Insights" title="Useful thinking for better growth decisions." description="Perspectives on brand, demand, digital experience, and the systems that connect them." path="/blog" /><section className="section"><div className="container post-grid">{loading ? [1, 2, 3].map((item) => <div className="skeleton post-skeleton" key={item} />) : posts.length ? posts.map((post) => <article className="post-card" key={post._id || post.slug}>{post.featuredImage?.url && <img src={post.featuredImage.url} alt={post.featuredImage.alt || post.title} loading="lazy" />}<small>{post.category || 'Growth strategy'}</small><h2>{post.title}</h2><p>{post.excerpt}</p><Link className="inline-link" to={`/blog/${post.slug}/`}>Read article <ArrowRight /></Link></article>) : <div className="empty-state"><h2>Fresh thinking is on the way.</h2><p>Articles can be drafted, reviewed, and published from the admin workspace.</p></div>}</div></section></>;
}
