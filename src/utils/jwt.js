// A simple utility for JWT handling
export function generateJWT(payload) {
  // In a real app, this would use a proper JWT library with a secret
  const header = { alg: 'HS256', typ: 'JWT' };
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  
  // This is a simplified version for demonstration
  // Normally we'd sign with a secure key
  const signature = btoa(encodedHeader + encodedPayload + 'secret_key');
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export function verifyJWT(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = JSON.parse(atob(parts[1]));
    // Check expiration
    if (payload.exp && payload.exp < Date.now() / 1000) return null;
    
    return payload;
  } catch (error) {
    console.error('JWT verification error:', error);
    return null;
  }
}