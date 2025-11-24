import { NextResponse } from 'next/server'
import { v4 as uuid } from 'uuid';
import { chatSessionName } from "@/app/constant";
import { cookies } from 'next/headers';

export async function GET() {
    const cookieStore = await cookies();
    const cookie = cookieStore.get(chatSessionName)?.value;
    if (cookie) {
        // TODO : 检查 cookie 中的 session 是否有效

        return NextResponse.json({ message: 'Session valid' });
    }
    else {
        const id = uuid();
        // todo : 缓存数据,

        const response = NextResponse.json({});
        response.cookies.set({
            name: chatSessionName,
            value: id,
            httpOnly: true,
            path: '/'
        });
        return response;
    }


}