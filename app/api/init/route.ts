import { NextResponse } from 'next/server'
import { v4 as uuid } from 'uuid';
import { chatSessionName } from "@/app/constant";
import { cookies } from 'next/headers';
import { createUser, getUser } from '@/lib/db/user-service';

async function createNewUserResponse() {
    const id = uuid();
    await createUser(id);
    const response = NextResponse.json({});
    response.cookies.set({
        name: chatSessionName,
        value: id,
        httpOnly: true,
        path: '/'
    });
    return response;
}

export async function GET() {
    const cookieStore = await cookies();
    const cookie = cookieStore.get(chatSessionName)?.value;
    if (cookie) {
        const user = await getUser(cookie);
        if (!user) {
            return await createNewUserResponse();
        }
        return NextResponse.json({ message: 'Session valid' });
    }
    return await createNewUserResponse();
}