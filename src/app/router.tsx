import { createBrowserRouter } from 'react-router-dom';
import { InfiniteListPage } from '../features/pokemon/pages/InfiniteListPage';
import { NotFoundPage } from '../features/pokemon/pages/NotFoundPage';
import { PaginatedListPage } from '../features/pokemon/pages/PaginatedListPage';
import { PokemonDetailPage } from '../features/pokemon/pages/PokemonDetailPage';

export const router = createBrowserRouter([
  { path: '/', element: <PaginatedListPage /> },
  { path: '/infinite', element: <InfiniteListPage /> },
  { path: '/pokemon/:id', element: <PokemonDetailPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
