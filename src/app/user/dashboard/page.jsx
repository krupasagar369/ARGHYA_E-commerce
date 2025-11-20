'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { PersonCircle, Bag, Heart, GearFill } from 'react-bootstrap-icons'

const userStats = [
  { label: 'Total Orders', value: '12', icon: <Bag />, color: 'text-primary-500' },
  { label: 'Wishlist Items', value: '8', icon: <Heart />, color: 'text-secondary-500' },
  { label: 'Saved Addresses', value: '3', icon: <GearFill />, color: 'text-accent-500' },
]

export default function UserDashboardPage() {
  const router = useRouter()

  // AUTH CHECK: Ensure user is logged in, redirect if not
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      // No token found, redirect to login
      router.replace('/login')
      return
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      // Check if token is expired
      if (payload.exp * 1000 < Date.now()) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.replace('/login')
        return
      }
    } catch (e) {
      console.warn('Invalid token, redirecting to login')
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.replace('/login')
    }
  }, [])
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-10">
          <PersonCircle size={48} className="text-[#F47D31]" />
          <div>
            <h1 className="text-3xl font-heading text-[#0A1727] font-bold">Welcome, User!</h1>
            <p className="text-gray-600">Manage your profile, orders, and preferences</p>
          </div>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {userStats.map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center">
              <div className={`${stat.color} text-3xl mb-3`}>{stat.icon}</div>
              <div className="font-semibold text-center text-[#0A1727]">{stat.label}</div>
              <div className="text-2xl font-bold text-[#F47D31] mt-2">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow p-6 mb-10">
          <h2 className="text-xl font-bold text-[#0A1727] mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="py-2 px-4 text-left">Order ID</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={4} className="py-6 text-center text-gray-500">No orders yet</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="px-6 py-2 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors text-center">View Orders</button>
          <button className="px-6 py-2 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors text-center">My Wishlist</button>
          <button className="px-6 py-2 bg-[#6F1F70] hover:bg-[#5b1859] text-white font-semibold rounded-lg transition-colors text-center">My Profile</button>
          <button className="px-6 py-2 bg-[#6F1F70] hover:bg-[#5b1859] text-white font-semibold rounded-lg transition-colors text-center">Settings</button>
        </div>
      </div>
    </div>
  )
}