import createToken from "@/app/libs/createToken";
import User from '@/app/models/User';
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

interface Body {
    email: string;
    password: string;
    confirmPassword?: string;
    username: string;
}

export async function POST(request : NextRequest) {

    const body : Body = await request.json();
     if (body.password !== body.confirmPassword) {
        return NextResponse.json(
            {
                message: "Password dosen't Match"
            },
            {
                status: 400
            }
        );
    }
    delete body.confirmPassword;
    const hashedPassword = await bcrypt.hash(body.password , 12)

    const user = await User.create({ ...body, password: hashedPassword});
    const token = createToken(user._id.toString());

    return NextResponse.json({ user , token });
}

export async function GET(request : NextRequest) {
    return NextResponse.json({ message : 'Hello world!'});
}