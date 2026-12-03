import { screen } from '@testing-library/react';
import Navbar from '../components/Navbar.jsx';
import { renderAs } from './helpers.jsx';

describe('Navbar', () => {
  it('shows Sign In and Sign Up to visitors', () => {
    renderAs(null, <Navbar />);
    expect(screen.getByRole('link', { name: 'Sign In' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sign Up' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument();
  });

  it('shows the user role but hides the Messages link from regular users', () => {
    renderAs('user', <Navbar />);
    expect(screen.getByText('user')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign Out' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument();
  });

  it('shows the Messages link to the admin', () => {
    renderAs('admin', <Navbar />);
    expect(screen.getByRole('link', { name: 'Messages' })).toBeInTheDocument();
  });
});
