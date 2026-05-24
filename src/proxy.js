import { NextResponse } from 'next/server'
import { auth } from './lib/auth'
import { headers } from 'next/headers'
 
// Using export default allows you to keep the name 'proxy' without Next.js breaking the build
export default async function proxy(request) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (session?.user?.email) {
    
    return NextResponse.next();
  } else {
    return NextResponse.redirect(new URL('/register', request.url))
  }
}
 
export const config = {
  // Keeps the main /products catalog public, but intercepts /products/[id]
  matcher: ['/products/:path+'],
}