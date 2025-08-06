
export async function login(email: string, password: string):Promise<IAuth> {
  const response = await fetch("http://localhost:3000/api/auth/login", {
    method: "POST",

    body: JSON.stringify({ 
        email,
        password,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}

export async function register(
  email: string,
  password: string,
  username: string,
  confirmationPassword: string
):Promise<IAuth> {
  const response = await fetch( "http://localhost:3000/api/auth/register", {
    method: "POST",

    body: JSON.stringify({
      email,
      password,
      username,
      confirmationPassword,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}

interface IUser {
    username: string;
    email: string;
    password: string;
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IAuth {
    token: string;
    user: IUser;
}

export interface Transaction {
    _id: string;
    amount: number;
    name: string;
    startDate: Date;
}