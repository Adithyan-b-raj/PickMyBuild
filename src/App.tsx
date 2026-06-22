import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LenisProvider, useLenis } from "./hooks/useLenis";
import { ShopifyProductsProvider } from "./hooks/useShopifyProducts";
import { GrainOverlay } from "./components/layout/GrainOverlay";
import { Nav } from "./components/layout/Nav";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { CollectionDetailPage } from "./pages/CollectionDetailPage";
import { AllBuildsPage } from "./pages/AllBuildsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsPage } from "./pages/TermsPage";
import { RefundPolicyPage } from "./pages/RefundPolicyPage";
import { ShippingPolicyPage } from "./pages/ShippingPolicyPage";
import { ContactPage } from "./pages/ContactPage";

function ScrollResetOnNavigate() {
  const location = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [location.pathname, lenis]);

  return null;
}

function AppShell() {
  return (
    <>
      <GrainOverlay />
      <Nav />
      <ScrollResetOnNavigate />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/:slug" element={<CollectionDetailPage />} />
          <Route path="/builds" element={<AllBuildsPage />} />
          <Route path="/builds/:item" element={<ProductDetailPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ShopifyProductsProvider>
      <LenisProvider>
        <AppShell />
      </LenisProvider>
    </ShopifyProductsProvider>
  );
}

export default App;
