import { createBrowserRouter, RouterProvider } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { Suspense, lazy, useState, useEffect } from "react";

// Components
import Layout from "./components/Layout";
import LoadingSpinner from "./components/LoadingSpinner";

// Lazy-loaded components for better performance
const Homepage = lazy(() => import("./pages/Homepage"));
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Listings = lazy(() => import("./pages/Listings"));
const Notfound = lazy(() => import("./pages/Notfound"));
const SingleProperty = lazy(() => import("./pages/SingleProperty"));

// Create router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/listings",
        element: <Listings />,
      },
      {
        path: "/listings/:id",
        element: <SingleProperty />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
  {
    path: "/terms-and-conditions",
    element: <Terms />,
  },
  {
    path: "/privacy-and-policy",
    element: <Privacy />,
  },
  {
    path: "*",
    element: <Notfound />,
  },
]);

const App = () => {
  const [loading, setLoading] = useState(true);

  // Simulate initial app loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // Simulate 1s loading time

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-content">
          <LoadingSpinner size="large" />
          <p>Loading application...</p>
        </div>
      </div>
    );
  }

  return (
    <HelmetProvider>
      <Suspense
        fallback={
          <div className="page-loading">
            <LoadingSpinner />
          </div>
        }
      >
        <RouterProvider router={router} />
      </Suspense>
    </HelmetProvider>
  );
};

export default App;
