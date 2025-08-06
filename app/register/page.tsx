'use client';
import cashImages from "../assets/cash.png";
import hsoubLogo from "../assets/hsoub.png";
import Link from "next/link";
import { useState } from "react";
import classes from './register.module.css';
import Image from "next/image";
import React from 'react';

type Props = {};

export default function RegisterPage({ }: Props) {
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    return (
        <div className={classes["login-container"]}>
            <div className={classes["image-login"]}>
                <Image alt="Login Image" src={cashImages} />
            </div>
            <div className={classes["form-container"]}>
                <div className={classes["image-container"]}>
                    <Image width={150} height={47} alt="Login Image" src={hsoubLogo} />
                </div>
                <h1>Expense Tracker</h1>
                <p>
                    expense tracker is a tool designed to help individuals or businesses
                    keep track of their financial transactions and expeditures. It allows users
                    to record various expenses , such as purchases,bills , and other
                    costs,in an organized and systematic manner.
                </p>
                <form className={classes["form"]}>
                    <div className={classes["form-group"]}>
                        <p>
                            Already have an account ?
                            <Link href='/'>Login</Link>
                        </p>
                    </div>
                    <div className={classes["form-group"]}>
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className={classes["form-group"]}>
                        <label htmlFor="email">Emai</label>
                        <input
                            type="email"
                            id="email"
                            value={ email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className={classes["form-group"]}>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className={classes["form-group"]}>
                        <label htmlFor="confirmPassword">ConfirmPassword</label>
                        <input
                            type="confirmPassword"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <div className={classes[ "form-group"]}>
    <button type="submit" className={classes[ "form-button"]}>
        register
    </button>
</div>
                </form>
            </div>
        </div>
    );
};