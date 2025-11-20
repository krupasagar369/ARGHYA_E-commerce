'use client'

import TopbarSlider from '@/components/home/TopbarSlider'
import Header from '@/components/layout/Header'
import Navbar from '@/components/layout/Navbar'
import CarouselSection from '@/components/home/CarouselSection'
import FeaturesSection from '@/components/home/FeaturesSection'
import ProductShowcaseSection from '@/components/home/ProductShowcaseSection'
import OccasionsSection from '@/components/home/OccasionsSection'
import PromotionalSection from '@/components/home/PromotionalSection'
import ContactSection from '@/components/home/ContactSection'
import FAQSection from '@/components/home/FAQSection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  // ✅ NO useEffect
  // ✅ NO useRouter
  // ✅ NO authentication checks
  // ✅ Homepage is PUBLIC - anyone can view it

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Topbar - Sticky at top */}
      <div className="w-full sticky top-0 z-50">
        <TopbarSlider />
      </div>

      {/* Header & Navigation - Sticky below topbar */}
      <div className="sticky top-8 z-40 w-full bg-white shadow-sm">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <Header />
        </div>
        <nav className="border-t border-gray-200">
          <div className="mx-auto px-4 sm:px-6 lg:px-8">
            <Navbar />
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className="w-full">
        {/* Carousel Section */}
        <section className="w-full bg-white py-4 sm:py-6">
          <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <CarouselSection />
          </div>
        </section>

        {/* Features Section - Dark Navy Background */}
        <section className="w-full bg-brand-navy py-12 sm:py-16 lg:py-20">
          <FeaturesSection />
        </section>

        {/* Product Showcase - Light Gray Background */}
        <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <ProductShowcaseSection />
          </div>
        </section>

        {/* Occasions Section - White Background */}
        <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <OccasionsSection />
          </div>
        </section>

        {/* Promotional Section - Brand Gradient */}
        <section className="w-full bg-gradient-to-r from-brand-orange to-brand-purple py-12 sm:py-16 lg:py-20">
          <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <PromotionalSection />
          </div>
        </section>

        {/* Contact Section - Light Gray Background */}
        <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <ContactSection />
          </div>
        </section>

        {/* FAQ Section - White Background */}
        <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <FAQSection />
          </div>
        </section>
      </main>

      {/* Footer - Dark Navy Background */}
      <footer className="w-full bg-brand-navy text-white">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Footer />
        </div>
      </footer>
    </div>
  )
}
