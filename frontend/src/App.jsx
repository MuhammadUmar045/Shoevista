import React, { useEffect, useMemo, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import Header from '../Header.jsx';
import About from '../About.jsx';
import { CartProvider, useCart } from '../context/CartContext.jsx';
import { WishListProvider, useWishList } from '../context/WishListContext.jsx';
import { api } from './lib/api.js';
import { backendUrl, formatCount, formatCurrency, productPlaceholder } from './lib/backend.js';

function pageTitleForPath(pathname) {
  if (pathname === '/') {
    return 'Curated footwear collection';
  }

  if (pathname === '/about-us') {
    return 'About ShoeVista';
  }

  if (pathname === '/wishlist') {
    return 'Your wishlist';
  }

  if (pathname === '/cart') {
    return 'Your cart';
  }

  return 'Catalog';
}

function Shell() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <span className="pill mb-3">Live catalog</span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {pageTitleForPath(location.pathname)}
            </h1>
          </div>
          <Link to="/" className="btn-secondary hidden md:inline-flex">
            Refresh catalog
          </Link>
        </div>

        <Outlet />
      </main>
    </div>
  );
}

function ProductCard({ product }) {
  const { toggleWishList, isWishListed } = useWishList();
  const { addToCart } = useCart();
  const [imageSrc, setImageSrc] = useState(backendUrl(product.img));

  useEffect(() => {
    setImageSrc(backendUrl(product.img));
  }, [product.img]);

  const wishlistActive = isWishListed(product.id);

  return (
    <article className="surface-card group overflow-hidden">
      <Link to={`/product/${product.id}`} className="block bg-gradient-to-br from-slate-100 to-white p-4">
        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <img
            src={imageSrc}
            alt={product.title}
            onError={(event) => {
              event.currentTarget.src = productPlaceholder;
            }}
            className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="pill">{product.brand}</span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            {product.rating} rating
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold leading-snug text-slate-900">{product.title}</h3>
        </Link>
        <p className="text-sm text-slate-500">{product.category}</p>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(product.sellPrice)}</p>
            <p className="text-sm text-slate-500 line-through">{formatCurrency(product.mrp)}</p>
          </div>
          <p className="text-right text-sm text-slate-500">{formatCount(product.orders)} orders</p>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => toggleWishList(product)}
            className={`btn-secondary ${wishlistActive ? 'border-rose-300 bg-rose-50 text-rose-700' : ''}`}
          >
            {wishlistActive ? 'Saved' : 'Wishlist'}
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="btn-primary"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductGrid({ products, loading, error, emptyMessage = 'No products found.' }) {
  if (loading) {
    return <div className="surface-card p-8 text-sm text-slate-500">Loading products from Laravel...</div>;
  }

  if (error) {
    return <div className="surface-card p-8 text-sm text-rose-600">{error}</div>;
  }

  if (!products.length) {
    return <div className="surface-card p-8 text-sm text-slate-500">{emptyMessage}</div>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function HomePage() {
  const [products, setProducts] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const [allProducts, topRated] = await Promise.all([api.getProducts(), api.getTopRated()]);

        if (!active) {
          return;
        }

        setProducts(allProducts);
        setFeatured(topRated.slice(0, 3));
      } catch (exception) {
        if (!active) {
          return;
        }

        setError(exception instanceof Error ? exception.message : 'Unable to load catalog.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <section className="surface-card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-12">
            <span className="pill">New season drop</span>
            <h2 className="mt-5 max-w-2xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Premium shoes for every day, every run, every step.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              A clean, fast storefront with live inventory from Laravel and a refined shopping experience.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/shoes/men" className="btn-primary">
                Shop men
              </Link>
              <Link to="/shoes/women" className="btn-secondary">
                Shop women
              </Link>
              <Link to="/about-us" className="btn-secondary">
                Brand story
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Fast delivery</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">Across India</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Trusted brands</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">Adidas, Puma, more</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Easy returns</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">30-day policy</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-950 p-8 text-white sm:p-10 lg:p-12">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Featured picks</p>
            <div className="mt-6 space-y-4">
              {featured.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-slate-200">{item.brand}</p>
                  <p className="mt-1 text-lg font-bold leading-snug">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-300">{formatCurrency(item.sellPrice)} · {item.rating} rating</p>
                </div>
              ))}
              {!featured.length && <p className="text-sm text-slate-300">Top rated products will appear here.</p>}
            </div>
          </div>
        </div>
      </section>

      <ProductGrid products={products} loading={loading} error={error} emptyMessage="No products were returned from the backend." />
    </div>
  );
}

function CategoryPage() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const data = await api.getCategory(category);

        if (active) {
          setProducts(data);
        }
      } catch (exception) {
        if (active) {
          setError(exception instanceof Error ? exception.message : 'Unable to load category.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [category]);

  return <ProductGrid products={products} loading={loading} error={error} emptyMessage={`No products found for ${category}.`} />;
}

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(Boolean(query));
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    if (!query.trim()) {
      setProducts([]);
      setLoading(false);
      return () => {
        active = false;
      };
    }

    async function load() {
      try {
        setLoading(true);
        setError('');
        const data = await api.search(query);

        if (active) {
          setProducts(data);
        }
      } catch (exception) {
        if (active) {
          setError(exception instanceof Error ? exception.message : 'Unable to search products.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="surface-card p-6">
        <p className="pill">Search results</p>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
          {query ? `Results for “${query}”` : 'Search the catalog'}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Searches are executed against the Laravel backend endpoint `/api/products/search`.
        </p>
      </div>
      <ProductGrid products={products} loading={loading} error={error} emptyMessage="No products matched your search." />
    </div>
  );
}

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const data = await api.getProduct(id);

        if (active) {
          setProduct(data);
        }
      } catch (exception) {
        if (active) {
          setError(exception instanceof Error ? exception.message : 'Unable to load product.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="surface-card p-8 text-sm text-slate-500">Loading product details...</div>;
  }

  if (error) {
    return <div className="surface-card p-8 text-sm text-rose-600">{error}</div>;
  }

  if (!product) {
    return <div className="surface-card p-8 text-sm text-slate-500">Product not found.</div>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div className="surface-card overflow-hidden p-5">
        <img
          src={backendUrl(product.img)}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.src = productPlaceholder;
          }}
          className="h-full w-full rounded-[1.5rem] object-cover"
        />
      </div>
      <div className="surface-card space-y-5 p-8">
        <span className="pill">{product.brand}</span>
        <h2 className="text-3xl font-black tracking-tight text-slate-900">{product.title}</h2>
        <p className="text-sm text-slate-500">Category: {product.category}</p>
        <div className="flex flex-wrap items-end gap-4">
          <p className="text-3xl font-extrabold text-slate-900">{formatCurrency(product.sellPrice)}</p>
          <p className="text-sm text-slate-500 line-through">{formatCurrency(product.mrp)}</p>
        </div>
        <p className="text-sm text-slate-600">Rating: {product.rating} · Reviews: {formatCount(product.reviews)}</p>
        <p className="text-sm text-slate-600">Orders: {formatCount(product.orders)} · Discount: {product.discount}%</p>
      </div>
    </div>
  );
}

function WishListPage() {
  const { list, removeFromWishList, clearWishList } = useWishList();

  return (
    <div className="space-y-6">
      <div className="surface-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="pill">Wishlist</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">Saved products</h2>
          </div>
          <button type="button" onClick={clearWishList} className="btn-secondary">
            Clear wishlist
          </button>
        </div>
      </div>

      {!list.length ? (
        <div className="surface-card p-8 text-sm text-slate-500">Your wishlist is empty.</div>
      ) : (
        <div className="grid gap-4">
          {list.map((product) => (
            <div key={product.id} className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{product.title}</p>
                <p className="text-sm text-slate-500">{product.brand} · {formatCurrency(product.sellPrice)}</p>
              </div>
              <button type="button" onClick={() => removeFromWishList(product.id)} className="btn-secondary">
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CartPage() {
  const { cartList, removeFromCart, updateQuantity, clearCart } = useCart();
  const total = useMemo(
    () => cartList.reduce((sum, item) => sum + Number(item.sellPrice ?? 0) * item.quantity, 0),
    [cartList],
  );

  return (
    <div className="space-y-6">
      <div className="surface-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="pill">Cart</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">Selected products</h2>
          </div>
          <button type="button" onClick={clearCart} className="btn-secondary">
            Clear cart
          </button>
        </div>
      </div>

      {!cartList.length ? (
        <div className="surface-card p-8 text-sm text-slate-500">Your cart is empty.</div>
      ) : (
        <div className="space-y-4">
          {cartList.map((item) => (
            <div key={item.id} className="surface-card flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{item.title}</p>
                <p className="text-sm text-slate-500">{item.brand} · {formatCurrency(item.sellPrice)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-sm text-slate-500">
                  Qty
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item.id, event.target.value)}
                    className="ml-2 w-20 rounded-full border border-slate-200 px-3 py-2"
                  />
                </label>
                <button type="button" onClick={() => removeFromCart(item.id)} className="btn-secondary">
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="surface-card flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-slate-500">Order total</p>
              <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(total)}</p>
            </div>
            <button type="button" className="btn-primary">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="surface-card p-8 text-center">
      <p className="pill mx-auto">404</p>
      <h2 className="mt-4 text-2xl font-extrabold text-slate-900">Page not found</h2>
      <Link to="/" className="btn-primary mt-6">
        Return home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <WishListProvider>
        <CartProvider>
          <Routes>
            <Route element={<Shell />}>
              <Route index element={<HomePage />} />
              <Route path="shoes/:category" element={<CategoryPage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="product/:id" element={<ProductDetailPage />} />
              <Route path="wishlist" element={<WishListPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="about-us" element={<About />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            <Route path="legacy-about" element={<Navigate to="/about-us" replace />} />
          </Routes>
        </CartProvider>
      </WishListProvider>
    </BrowserRouter>
  );
}