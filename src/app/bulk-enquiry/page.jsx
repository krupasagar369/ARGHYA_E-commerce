export default function BulkEnquiryPage() {
  return (
    <section className="min-h-screen bg-brand-cream flex flex-col items-center justify-center py-16">
      <div className="max-w-xl w-full bg-white rounded-xl shadow p-10">
        <h1 className="text-3xl font-heading text-brand-navy mb-6 text-center">Bulk Enquiry</h1>
        <form className="space-y-6">
          <input className="w-full p-3 border border-brand-navy rounded-lg" placeholder="Your Name" required />
          <input type="email" className="w-full p-3 border border-brand-navy rounded-lg" placeholder="Company Email" required />
          <input className="w-full p-3 border border-brand-navy rounded-lg" placeholder="Phone Number" required />
          <textarea className="w-full p-3 border border-brand-navy rounded-lg" rows={4} placeholder="Describe your requirement…" required />
          <button type="submit" className="btn-primary w-full text-lg">Submit Enquiry</button>
        </form>
      </div>
    </section>
  )
}