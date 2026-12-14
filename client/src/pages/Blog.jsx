import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight,Clock3 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { api } from '../lib';

export default function Blog({ initialPosts = null }) {
  const hasInitialPosts = Array.isArray(initialPosts);
  const [posts, setPosts] = useState(hasInitialPosts ? initialPosts : []);
  const [loading, setLoading] = useState(!hasInitialPosts);
  useEffect(() => {
    let active=true;
    api.get('/blog').then((response) => {if(active)setPosts(response.data.data || []);}).catch(() => {if(active&&!hasInitialPosts)setPosts([]);}).finally(() => {if(active)setLoading(false);});
    return()=>{active=false;};
  }, [hasInitialPosts]);
  return <><PageHero eyebrow="Insights" title="Useful thinking for better growth decisions." description="Perspectives on brand, demand, digital experience, and the systems that connect them." path="/blog" /><section className="section blog-index-section"><div className="container post-grid">{loading ? [1, 2, 3].map((item) => <div className="skeleton post-skeleton" key={item} />) : posts.length ? posts.map((post) => <article className="post-card" key={post._id || post.slug}>{post.featuredImage?.url && <Link className="post-image-link" to={`/blog/${post.slug}/`} aria-label={`Read ${post.title}`}><img src={post.featuredImage.url} alt={post.featuredImage.alt || post.title} width={post.featuredImage.width} height={post.featuredImage.height} loading="lazy" /></Link>}<div className="post-card-meta"><small>{post.category || 'Growth strategy'}</small><span><Clock3/>{post.readingMinutes||1} min read</span></div><h2><Link to={`/blog/${post.slug}/`}>{post.title}</Link></h2><p>{post.excerpt}</p><Link className="inline-link" to={`/blog/${post.slug}/`}>Read article <ArrowRight /></Link></article>) : <div className="empty-state"><h2>Fresh thinking is on the way.</h2><p>Articles can be drafted, reviewed, and published from the admin workspace.</p></div>}</div></section></>;
}
