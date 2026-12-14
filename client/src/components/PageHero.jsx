import Seo from './Seo';

export default function PageHero({ eyebrow, title, description, seoTitle, seoDescription, keywords, exactTitle, path, image, imageAlt, type, noIndex, schemas, article }) {
  return <><Seo title={seoTitle} description={seoDescription} keywords={keywords} exactTitle={exactTitle} path={path} image={image} imageAlt={imageAlt} type={type} noIndex={noIndex} schemas={schemas} article={article} /><section className="page-hero"><div className="orb orb-a" /><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section></>;
}
