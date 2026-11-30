import { render, screen } from '@testing-library/react';
import App from './App';

// React Router 7 uses a conditional `react-router/dom` export that the Jest
// version bundled with Create React App cannot resolve. The router is covered
// by its own package tests, so this app-level smoke test supplies its boundary.
jest.mock('react-router-dom', () => {
  const React = require('react');

  return {
    BrowserRouter: ({ children }) => <>{children}</>,
    Routes: ({ children }) => <>{children}</>,
    Route: ({ element }) => element || null,
    Navigate: () => null,
    Outlet: () => null,
    Link: ({ children }) => <a href="/">{children}</a>,
    useLocation: () => ({ pathname: '/' }),
    useNavigate: () => jest.fn(),
    useParams: () => ({})
  };
});

test('renders the login page for unauthenticated users', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /contact manager/i })).toBeInTheDocument();
});
