// ============================================================================
// ARGHYA Component Template with Tailwind CSS Best Practices
// ============================================================================

// Example 1: Section Component with Responsive Container
// ============================================================================

'use client';

export function ExampleSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      {/* Centered container with max-width and responsive padding */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1727] text-center mb-12">
          Our Premium Collection
        </h2>

        {/* Responsive Grid - 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              {/* Image placeholder */}
              <div className="w-full h-48 sm:h-56 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Image {item}</span>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-[#0A1727] mb-2">
                  Product {item}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Beautiful description of your product goes here.
                </p>
                <button className="btn-primary w-full">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Example 2: Feature Cards with Icons
// ============================================================================

export function FeatureCardsExample() {
  const features = [
    {
      title: 'Premium Quality',
      description: 'Highest quality products curated for you',
      icon: '✨',
    },
    {
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping worldwide',
      icon: '🚀',
    },
    {
      title: '24/7 Support',
      description: 'Always here to help you',
      icon: '💬',
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1727] mb-4">
            Why Choose ARGHYA
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the difference with our premium gifting solutions
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-[#0A1727] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Example 3: Hero Section with Background
// ============================================================================

export function HeroSectionExample() {
  return (
    <section className="w-full bg-gradient-to-r from-[#F47D31] to-[#6F1F70] py-20 sm:py-28 lg:py-40 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Premium Gifts for Every Occasion
          </h1>
          <p className="text-lg sm:text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Discover our exclusive collection of personalized and corporate gifts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#F47D31] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
              Shop Now
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-[#F47D31] px-8 py-3 rounded-lg font-semibold transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Example 4: Testimonials with Carousel-like Layout
// ============================================================================

export function TestimonialsExample() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      company: 'Tech Startup',
      text: 'ARGHYA transformed our corporate gifting strategy. Excellent quality!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      company: 'Creative Agency',
      text: 'The personalization options are amazing. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      company: 'Manufacturing Co.',
      text: 'Best prices and fastest delivery in the industry.',
      rating: 5,
    },
  ];

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#0A1727] mb-12">
          What Our Clients Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating).fill('⭐').map((star, i) => (
                  <span key={i}>{star}</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-[#0A1727]">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Example 5: Form Input Component
// ============================================================================

export function FormExample() {
  return (
    <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-bold text-[#0A1727] text-center mb-8">
          Get in Touch
        </h2>

        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#0A1727] mb-2">
              Full Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0A1727] mb-2">
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0A1727] mb-2">
              Message
            </label>
            <textarea
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31] resize-none"
              placeholder="Write your message here"
            />
          </div>

          <button type="submit" className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

// ============================================================================
// Spacing Reference - Use these values for consistency
// ============================================================================
/*
  Padding/Margin Guide:
  
  Mobile (default):   p-4 (16px)
  Tablet (sm:):       sm:p-6 (24px)
  Desktop (lg:):      lg:p-8 (32px)
  
  Sections (mobile):  py-12 (48px vertical)
  Sections (sm:):     sm:py-16 (64px vertical)
  Sections (lg:):     lg:py-20 (80px vertical)
  
  Gaps (mobile):      gap-6 (24px)
  Gaps (lg:):         lg:gap-8 (32px)
  
  Use these consistently across components!
*/

// ============================================================================
// Color Usage Reference
// ============================================================================
/*
  Primary Actions:      bg-brand-orange or bg-primary-500
  Secondary Actions:    bg-brand-purple or bg-secondary-500
  Text/Headers:         text-accent-900 (Navy)
  Subtext:              text-accent-600
  Backgrounds:          bg-neutral-50 or bg-brand-cream
  Borders:              border-neutral-200
  
  Hover States:         hover:opacity-90 or hover:shadow-lg
  Focus States:         focus:outline-none focus:ring-2 focus:ring-primary-500
*/

// ============================================================================
// DEFAULT EXPORT - Use as template
// ============================================================================

export default function ExampleSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1727] text-center mb-12">
          Our Premium Collection
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <div className="w-full h-48 sm:h-56 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Image {item}</span>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-[#0A1727] mb-2">
                  Product {item}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Beautiful description of your product goes here.
                </p>
                <button className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
