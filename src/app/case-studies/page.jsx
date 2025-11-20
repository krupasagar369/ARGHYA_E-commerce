export default function CaseStudiesPage() {
  return (
    <section className="min-h-screen bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-heading text-brand-navy mb-8 text-center">Case Studies</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Case Study Card */}
          <div className="bg-brand-cream rounded-xl shadow p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl text-brand-navy mb-2">IT MNC: Employee Onboarding Gifts</h3>
              <p className="mb-3 text-brand-navy">Curated personalized kits for 1000+ new joiners across India, featuring tech gadgets and wellness goods, branded packaging, delivered in 4 cities in 10 days.</p>
            </div>
            <span className="font-medium text-brand-gold">Success: 100% on-time delivery, amazing feedback!</span>
          </div>
          <div className="bg-brand-cream rounded-xl shadow p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl text-brand-navy mb-2">FinTech: CXO Festive Hampers</h3>
              <p className="mb-3 text-brand-navy">High-end luxury Diwali gift boxes for top execs—includes artisanal snacks, tech, elegant keepsakes. Fully personalized, shipped globally.</p>
            </div>
            <span className="font-medium text-brand-gold">Result: Elevated brand perception, viral on LinkedIn</span>
          </div>
        </div>
      </div>
    </section>
  )
}