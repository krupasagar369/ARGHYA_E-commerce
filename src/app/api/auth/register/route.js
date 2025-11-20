export async function POST(request) {
  try {
    const { username, password, name } = await request.json()

    if (!username || !password || !name) {
      return Response.json({
        message: 'Missing required fields'
      }, { status: 400 })
    }

    if (password.length < 6) {
      return Response.json({
        message: 'Password must be at least 6 characters long'
      }, { status: 400 })
    }

    // Mock registration - return a regular user token
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIjVVNFUiMiLCJyb2xlcyI6WyJST0xFX1VTRVIiXSwiZXhwIjo5OTk5OTk5OTk5fQ.mock'
    
    return Response.json({
      token: mockToken,
      user: {
        id: Math.random(),
        email: username,
        name: name,
        role: 'USER'
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Registration error:', error)
    return Response.json({
      message: 'An error occurred during registration'
    }, { status: 500 })
  }
}
