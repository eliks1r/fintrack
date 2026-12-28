import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppProviders from '../context/AppProviders.jsx';
import AppRoutes from '../routes/AppRoutes.jsx';
export function renderApp(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><AppProviders><AppRoutes /></AppProviders></MemoryRouter>);
}
