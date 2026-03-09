import React from 'react';
import { RouterProvider } from 'react-router-dom';
import router from '@/app/router';

function App() {
    return (
        // Here you would wrap the app in Providers (e.g., Redux, Theme, QueryClient)
        // <AppProviders>
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
        // </AppProviders>
    );
}

export default App;
