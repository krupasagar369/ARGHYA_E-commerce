'use client';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">Tailwind CSS Test</h1>
        
        <div className="space-y-6">
          {/* Test 1: Basic Colors */}
          <div className="bg-green-100 border-2 border-green-500 p-4 rounded">
            <p className="text-green-800 font-semibold">
              ✓ If you see a green box, Tailwind is working!
            </p>
          </div>

          {/* Test 2: ARGHYA Brand Colors */}
          <div className="space-y-2">
            <div className="bg-[#F47D31] text-white p-4 rounded font-bold">
              Orange (#F47D31) - Primary
            </div>
            <div className="bg-[#0A1727] text-white p-4 rounded font-bold">
              Navy (#0A1727) - Text
            </div>
            <div className="bg-[#6F1F70] text-white p-4 rounded font-bold">
              Purple (#6F1F70) - Secondary
            </div>
            <div className="bg-[#E7D9AE] text-[#0A1727] p-4 rounded font-bold">
              Cream (#E7D9AE) - Background
            </div>
          </div>

          {/* Test 3: Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-blue-100 border-2 border-blue-500 p-4 rounded text-center">
                <p className="font-bold text-blue-800">Box {i}</p>
                <p className="text-sm text-blue-600">Resize browser to test responsive</p>
              </div>
            ))}
          </div>

          {/* Test 4: Button Styles */}
          <div className="flex gap-4 flex-wrap">
            <button className="bg-[#F47D31] hover:bg-[#e06a1f] text-white font-bold py-2 px-6 rounded transition">
              CTA Button
            </button>
            <button className="bg-[#6F1F70] hover:bg-[#5f1860] text-white font-bold py-2 px-6 rounded transition">
              Secondary
            </button>
            <button className="border-2 border-[#F47D31] text-[#F47D31] hover:bg-[#F47D31] hover:text-white font-bold py-2 px-6 rounded transition">
              Outline
            </button>
          </div>

          {/* Test 5: Typography */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#0A1727]">Heading (Poppins)</h2>
            <p className="text-lg text-gray-700">Body text (Inter) - If you see this with proper font rendering, typography is working!</p>
          </div>

          {/* Instruction */}
          <div className="bg-yellow-100 border-2 border-yellow-500 p-4 rounded">
            <p className="text-yellow-800 font-semibold">
              📝 Instructions: If all colors, buttons, and layout above display correctly, <strong>Tailwind CSS is fully operational!</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
