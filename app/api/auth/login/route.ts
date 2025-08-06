
import createToken from "@/app/libs/createToken";
import User from '@/app/models/User';
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/app/libs/connectDB";

interface Body {
    email: string;
    password: string;
};

export async function POST(request : NextRequest) {

    const {email , password} : Body = await request.json();
    connectDB();

    const user = await User.findOne({ email });
    if (!user) {
        return NextResponse.json(
            {
                message: 'User mot found',
            },
            {
                status: 400
            }
        );
    }
const isPasswordMatch = await bcrypt.compare(password, user.password);

if (!isPasswordMatch) {
    return NextResponse.json(
        { message : "Password is incorrect"},
        { status : 400}
    );
}
 const token = await createToken(user._id.toString())

    return NextResponse.json({ user , token });
}
