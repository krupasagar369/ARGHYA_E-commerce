export default function BulkGiftingPage() {
  return (
    <section className="min-h-screen bg-brand-cream flex items-center py-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 px-4">
        {/* Image Left */}
        <div className="md:w-1/2 flex items-center">
          <img
            src="/bulk-gifting-hero.jpg"
            alt="Bulk Gifting"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
        {/* Content Right */}
        <div className="md:w-1/2">
          <h1 className="text-4xl font-heading text-brand-navy mb-6">Bulk Corporate Gifting, Done Beautifully</h1>
          <p className="mb-4 text-lg text-brand-navy">
            ARGHYA specializes in premium bulk gifting for businesses: delight your team, clients, or event guests with bespoke gift hampers delivered at scale. Custom branding, fast logistics & seamless process—pan-India.
          </p>
          <ul className="list-disc list-inside mb-6 text-brand-purple">
            <li>End-to-end curation of luxury gift boxes</li>
            <li>Brand & festive theme customization</li>
            <li>Onboarding, appreciation, festive & milestone gifting</li>
            <li>Bulk discounts, GST invoicing & PO fulfilment</li>
          </ul>
          <a
            href="/#contact"
            className="btn-primary mt-4 inline-block"
          >
            Get Your Bulk Quote
          </a>
        </div>
      </div>
    </section>
  )
}