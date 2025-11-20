export async function POST(request) {
  try {
    const { username, password } = await request.json()

    // Mock authentication - accept the test credentials
    if (username === 'admin@arghyacg.com' && password === 'Adminarghya@123') {
      // Generate a mock JWT token with admin role
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbkBhcmdoeWFjZy5jb20iLCJyb2xlcyI6WyJST0xFX0FETUlOIl0sImV4cCI6OTk5OTk5OTk5OX0.mock'
      
      return Response.json({
        token: mockToken,
        user: {
          id: 1,
          email: username,
          name: 'Admin User',
          role: 'ADMIN'
        }
      }, { status: 200 })
    }

    // For any other credentials, treat as regular user
    if (username && password) {
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIjVVNFUiMiLCJyb2xlcyI6WyJST0xFX1VTRVIiXSwiZXhwIjo5OTk5OTk5OTk5fQ.mock'
      
      return Response.json({
        token: mockToken,
        user: {
          id: 2,
          email: username,
          name: 'Regular User',
          role: 'USER'
        }
      }, { status: 200 })
    }

    return Response.json({
      message: 'Invalid credentials'
    }, { status: 401 })

  } catch (error) {
    console.error('Login error:', error)
    return Response.json({
      message: 'An error occurred during login'
    }, { status: 500 })
  }
}
