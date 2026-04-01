import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { About } from "./pages/About";
import { Cart } from "./pages/Cart";
import { Catalogue } from "./pages/Catalogue";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { ProductDetail } from "./pages/ProductDetail";

const rootRoute = createRootRoute({
  component: () => (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const catalogueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/catalogue",
  component: Catalogue,
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string; q?: string } => ({
    category: search.category as string | undefined,
    q: search.q as string | undefined,
  }),
});
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product/$id",
  component: ProductDetail,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: Cart,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  catalogueRoute,
  productRoute,
  aboutRoute,
  contactRoute,
  cartRoute,
]);
