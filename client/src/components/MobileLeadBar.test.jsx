import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import MobileLeadBar from './MobileLeadBar';

describe('MobileLeadBar', () => {
  it('keeps the phone and consultation actions available', () => {
    render(<MemoryRouter><MobileLeadBar /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /call now/i })).toHaveAttribute('href', 'tel:+17865056525');
    expect(screen.getByRole('link', { name: /free consultation/i })).toHaveAttribute('href', '/consultation/');
  });
});
