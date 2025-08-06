
'use client';
import cashImages from './assets/cash.png';
import hsoubLogo from './assets/hsoub.png';
import Image from 'next/image';
import Link from 'next/link';
import { ChangeEvent, useState} from 'react';
import classes from './login.module.css';
import { useRouter } from 'next/navigation';
import { login } from "./libs/request";
import { useAppContext } from './AppContext';

export default function LoginPage() {
  
  const [email, setEmail] =useState<string>('');
  const [password, setPassword] =useState<string>('');

  const router = useRouter();

  const globalState = useAppContext();
  
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)  => {
  e.preventDefault();
   console.log("response");
  const response = await login(email, password);
   console.log("response");

   if(response.token) {
    globalState?.authenticate({
      user: response?.user,
      token: response?.token,
    });
    router.push('/dashboard');
   }
};

  return (
    <div className={classes['login-container']}>
      <div className={classes['image-login']}>
        <Image alt='Login Image' src={cashImages} />
      </div>
      <div className={classes['form-container']}>
        <div className={classes['image-container']}>
          <Image width={150} height={47} alt='Login Image' src={hsoubLogo} />
        </div>
        <h1 className={classes['form-title']}>Expense Tracker</h1>
        <p className={classes['form-subtitle']}>
          expense tracker is a tool designed to help individuals or businesses
        keep track of their financial transactions and expeditures. It allows users
        to record various expenses , such as purchases,bills , and other
        costs,in an organized and systematic manner.
        </p>
        <form className={classes['form']} onSubmit={handleSubmit}>
          <div className={classes['form-group']}>
            <p className={classes['form-subtitle']}>

              Don't have account?

             <Link href={`/register`} className={classes['form-link']}>

                Register
              </Link>
            </p>
          </div>

          <div className={classes['form-group']}>
            <label htmlFor='email'>Email</label>
            <input
              type='email'
              id='email'
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className={classes['form-group']}>
            <label htmlFor='password'>Password</label>
            <input type='password' id='password' value={password}
            onChange={e => setPassword(e.target.value)} />
          </div>
          
          <div className={classes['form-group']}>
            <button type='submit' className={classes['form-button']}>
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}