import '@presentation/index.scss';

import { routeConfig } from '@presentation/shared/configs/routerConfig';
import { tanstackQueryClient } from '@presentation/shared/configs/tanstackQueryConfig';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

function AppRoutes() {
  return useRoutes(Object.values(routeConfig));
}

function App() {
  return (
    <QueryClientProvider client={tanstackQueryClient}>
      <BrowserRouter>
        <AppRoutes />
        <ToastContainer />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
