import { useState } from "react"
import NavBar from '../components/NavBar'
import Footer from "../components/Footer";
import "./Register.css"
import Header from "../components/Header";


export default function Register(){
    const[name,setname]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[message,setMessage]=useState('');
    const[nameError,setnameError]=useState('');

    function register(event){
        event.preventDefault();
        if(name.trim()==='')
        {
            setnameError("Name is required");
            setMessage('');
        }
        else if(!email.includes("@"))
        {
            setMessage("Please enter valid email")
        }
        else if(password.trim().length <6)
        {
            setMessage("Password must be atleast 6 character");

        }
        else
        {
            setMessage(`Register successfully.....":${name.trim()}`);
        }
    }
    return (
        <div className="register-page">
            <Header />

            <main className="register-main">
                <section className="register-card" aria-labelledby="register-title">
                    <div className="register-heading">
                        <span>Welcome to ShopKart</span>
                        <h1 id="register-title">Create your account</h1>
                        <p>Join us and start shopping in seconds.</p>
                    </div>

                    <form className="register-form" onSubmit={register} noValidate>
                        <div className="register-field">
                            <label htmlFor="register-name">Name</label>
                            <input
                                id="register-name"
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                aria-invalid={Boolean(nameError)}
                                onChange={(event)=>{
                                    setname(event.target.value);
                                    setnameError('');
                                }}
                            />
                            {nameError && (
                                <p className="register-error" role="alert">
                                    {nameError}
                                </p>
                            )}
                        </div>

                        <div className="register-field">
                            <label htmlFor="register-email">Email</label>
                            <input
                                id="register-email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(event)=>{
                                    setEmail(event.target.value);
                                }}
                            />
                        </div>

                        <div className="register-field">
                            <label htmlFor="register-password">Password</label>
                            <input
                                id="register-password"
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(event)=>{
                                    setPassword(event.target.value);
                                }}
                            />
                        </div>

                        <button className="register-button" type="submit">Create account</button>
                        <p className="login-text">
                            Already have an account? <a href="/login">Login</a>
                        </p>
                    </form>

                    {message && (
                        <p className="register-message" role="status" aria-live="polite">
                            {message}
                        </p>
                    )}
                </section>
            </main>
                
            <Footer/>

        </div>
    )
}