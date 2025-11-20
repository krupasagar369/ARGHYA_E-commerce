export default function PromotionalGiftsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-heading text-brand-orange mb-8 text-center">Promotional Gifts</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Example promotional product */}
          <div className="bg-brand-cream rounded-xl shadow-md p-6 flex flex-col items-center">
            <img src="/promo1.png" className="h-32 w-auto mb-3 rounded-lg" alt="Desk Essentials" />
            <h2 className="font-heading text-lg font-bold text-brand-navy mb-1">Desk Essentials</h2>
            <span className="text-brand-purple text-sm mb-2">Clever, useful gifts for the workspace</span>
            <button className="btn-primary mt-2 text-sm">Shop Desk Gifts</button>
          </div>
          {/* Add more cards: Journal, Pens, Stationery, etc. */}
        </div>
      </div>
    </div>
  )
}