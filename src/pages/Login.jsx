import {useForm} from "react-hook-form"
import {Link} from "react-router-dom"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer.jsx"
import "./Login.css"
import Header from "../components/Header.jsx"

export default function Login(){
    const{register,handleSubmit,formState:{errors}}=useForm();

    const onSubmit=(data)=>{
        console.log(data);
    }
    
    return (
        <div className="login-page">
            <Header />

            <main className="login-main">
                <section className="login-card" aria-labelledby="login-title">
                    <div className="login-heading">
                        <span>Welcome back</span>
                        <h1 id="login-title">Sign in to ShopKart</h1>
                        <p>Enter your details to continue shopping.</p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                        <div className="login-field">
                            <label htmlFor="login-email">Email</label>
                            <input
                                id="login-email"
                                type="email"
                                placeholder="Enter your email"
                                aria-invalid={Boolean(errors.email)}
                                {...register("email", {
                                    required:"Email is required",
                                    pattern:{
                                        value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message:"Please enter a valid email"
                                    }
                                })}
                            />
                            {errors.email && (
                                <p className="login-error" role="alert">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="login-field">
                            <label htmlFor="login-password">Password</label>
                            <input
                                id="login-password"
                                type="password"
                                placeholder="Enter your password"
                                aria-invalid={Boolean(errors.password)}
                                {...register("password", {
                                    required:"Password is required",
                                    minLength:{
                                        value:6,
                                        message:"Password must be at least 6 characters"
                                    }
                                })}
                            />
                            {errors.password && (
                                <p className="login-error" role="alert">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <button className="login-button" type="submit">Sign in</button>

                        <p className="register-text">
                            New to ShopKart? <Link to="/Register">Create an account</Link>
                        </p>
                    </form>
                </section>
            </main>
                
            <Footer/>

        </div>
    )
}