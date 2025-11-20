// Redirect to user dashboard
import { redirect } from 'next/navigation'

export default function DashboardPage() {
  redirect('/user/dashboard')
}
