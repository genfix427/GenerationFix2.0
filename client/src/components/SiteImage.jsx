import { getSiteImage } from '../data/images';

export default function SiteImage({ src, alt, ...props }) {
  const metadata = getSiteImage(src);
  return <img
    src={src}
    alt={alt ?? metadata?.alt ?? ''}
    width={metadata?.width}
    height={metadata?.height}
    {...props}
  />;
}
