import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from '../auth/PrivateRoute.jsx';
import { renderAs } from './helpers.jsx';

const routes = (
  <Routes>
    <Route path="/signin" element={<p>Sign in page</p>} />
    <Route path="/messages" element={<PrivateRoute adminOnly><p>Secret messages</p></PrivateRoute>} />
  </Routes>
);

describe('Admin-only route', () => {
  it.each([
    [null, 'Sign in page'],
    ['user', 'Access denied'],
    ['admin', 'Secret messages'],
  ])('role %s sees "%s"', (role, text) => {
    renderAs(role, routes, { route: '/messages' });
    expect(screen.getByText(text)).toBeInTheDocument();
  });
});
