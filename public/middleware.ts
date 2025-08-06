
import isAuthenticated from "@/app/libs/isAuthenticated";
import { NextRequest ,NextResponse } from "next/server";

export const config = {
    matcher: ['/api/transaction/'],
};
export async function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname
    if(pathname.startsWith('/api/transaction')) {
       const userId = await isAuthenticated(request);
       if (userId) {
        return NextResponse.next({request})
       }
}
 else {
    return NextResponse.json({
        message: 'You are not authenticated !'
    },{status :401})
 }
}
    
