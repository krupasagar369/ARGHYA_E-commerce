'use client';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-[#0A1727] text-center mb-4">
          Contact Us
        </h1>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Get in touch with ARGHYA for any inquiries or support
        </p>

        <div className="max-w-2xl mx-auto bg-gray-50 rounded-lg p-8">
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
                Subject
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0A1727] mb-2">
                Message
              </label>
              <textarea
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31] resize-none"
                placeholder="Write your message here"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
