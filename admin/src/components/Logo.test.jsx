import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Logo from './Logo';

describe('Admin Logo', () => { it('links to the admin dashboard', () => { render(<MemoryRouter><Logo /></MemoryRouter>); expect(screen.getByLabelText('GenerationsFix admin home')).toHaveAttribute('href', '/'); }); });
