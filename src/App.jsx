import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/layout/ScrollToTop'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import FounderMessage from './pages/FounderMessage'
import VisionMission from './pages/VisionMission'
import Category from './pages/Category'
import ProductDetail from './pages/ProductDetail'
import Search from './pages/Search'
import PolicyPage from './pages/PolicyPage'
import { ProductsProvider } from './context/ProductsContext'

function App() {
  return (
    <ProductsProvider>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/founder-message" element={<FounderMessage />} />
            <Route path="/vision-mission" element={<VisionMission />} />
            <Route path="/category/:categoryName" element={<Category />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/search" element={<Search />} />

            {/* Policy Pages */}
            <Route path="/privacy-policy" element={<PolicyPage title="Privacy Policy" />} />
            <Route path="/refund-policy" element={<PolicyPage title="Refund Policy" />} />
            <Route path="/shipping-policy" element={<PolicyPage title="Shipping Policy" />} />
            <Route path="/terms-of-service" element={<PolicyPage title="Terms of Service" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ProductsProvider>
  )
}

export default App
