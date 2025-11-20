export default function CorporateGiftsPage() {
  return (
    <section className="min-h-screen bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-heading text-brand-purple mb-8 text-center">Corporate Gifts</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Example corporate gift type */}
          <div className="bg-brand-cream rounded-xl shadow-md p-6 flex flex-col items-center">
            <img src="/gift-welcome-kit.png" className="h-32 w-auto mb-3 rounded-lg" alt="Welcome Kits" />
            <h2 className="font-heading text-lg font-bold text-brand-navy mb-1">Welcome Kits</h2>
            <span className="text-brand-orange text-sm mb-2">Start new journeys with thoughtful onboarding gifts</span>
            <button className="btn-primary mt-2 text-sm">See All Welcome Gifts</button>
          </div>
          {/* Add more cards as per dropdown: Eco Friendly, Thank You Gifts, Tech Gifts, etc. */}
        </div>
      </div>
    </section>
  )
}