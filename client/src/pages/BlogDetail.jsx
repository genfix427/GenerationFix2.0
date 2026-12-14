import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { api } from '../lib';
import { articleSchema, pageSchemas } from '../seo/config';
import NotFound from './NotFound';

export default function BlogDetail({ initialPost = null }) {
  const { slug } = useParams();
  const hasMatchingInitialPost = initialPost?.slug === slug;
  const [state, setState] = useState(hasMatchingInitialPost ? { post: initialPost } : { loading: true });
  useEffect(() => {
    if (hasMatchingInitialPost) return;
    setState({ loading: true });
    api.get(`/blog/${slug}`).then((response) => setState({ post: response.data.data })).catch(() => setState({ notFound: true }));
  }, [hasMatchingInitialPost, slug]);
  if (state.post && state.post.slug !== slug) return <div className="page-loader">Loading article...</div>;
  if (state.notFound) return <NotFound />;
  if (!state.post) return <div className="page-loader">Loading article...</div>;
  const post = state.post;
  const path = `/blog/${slug}`;
  const seoTitle = post.seo?.title || post.title;
  const seoDescription = post.seo?.description || post.excerpt;
  const image = post.featuredImage?.url || '/images/growth-system.webp';
  const schemas = [
    ...pageSchemas(path, post.title),
    articleSchema({ title: post.title, description: seoDescription, path, image, datePublished: post.publishedAt || post.createdAt, dateModified: post.updatedAt, author: post.author })
  ];
  const publishedDate=post.publishedAt||post.createdAt;
  const displayDate=publishedDate?new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric'}).format(new Date(publishedDate)):'';
  return <><PageHero eyebrow={post.category || 'Insight'} title={post.title} description={post.excerpt} seoTitle={seoTitle} seoDescription={seoDescription} keywords={post.seo?.keywords} exactTitle={Boolean(post.seo?.title)} path={path} image={image} imageAlt={post.featuredImage?.alt || post.title} type="article" schemas={schemas} article={{ datePublished: publishedDate, dateModified: post.updatedAt }} /><div className="article-byline container"><span>By {post.author?.name||'GenerationsFix'}</span>{displayDate&&<time dateTime={publishedDate}>{displayDate}</time>}<span>{post.readingMinutes||1} min read</span></div>{post.featuredImage?.url && <div className="article-image container"><img src={post.featuredImage.url} alt={post.featuredImage.alt || post.title} width={post.featuredImage.width} height={post.featuredImage.height} fetchPriority="high" /></div>}<article className="article container" dangerouslySetInnerHTML={{ __html: post.content }} /></>;
}
