import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SiteImage from './SiteImage';
import { siteImages } from '../data/images';

describe('SiteImage', () => {
  it.each(Object.entries(siteImages))('renders accurate metadata for %s', (src, metadata) => {
    render(<SiteImage src={src} />);
    const image = screen.getByRole('img', { name: metadata.alt });
    expect(image).toHaveAttribute('width', String(metadata.width));
    expect(image).toHaveAttribute('height', String(metadata.height));
  });
});
