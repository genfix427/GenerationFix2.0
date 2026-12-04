import Seo from './Seo';

export default function PageHero({ eyebrow, title, description, seoTitle, path }) {
  return <><Seo title={seoTitle || title} description={description} path={path} /><section className="page-hero"><div className="orb orb-a" /><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section></>;
}
