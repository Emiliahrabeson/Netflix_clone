import React, { useState } from "react";
import './login.css'
import logo from '../../assets/logo.png'
// import {login, signup} from '../../firebase'

const Login = () => {

    const [signState,setSignState] = useState("Sign In");

    return (
        <div className="login">
            <img src={logo} alt=""  className="login_logo"/>
            <div className="login_cadre">
                <h1>{signState}</h1>
                <form>
                    {signState==="Sign Up"}
                   
                    <input type="email"  placeholder="Your email" />
                    <input type="password" placeholder="Password" />
                    <button type='submit' >{signState}</button>
                    <div className="form-help"> 
                        <div className="remember">
                            <input type="checkbox"/>
                            <label htmlFor="">Remember me</label>
                        </div>
                        <p>Need help?</p>
                    </div>
                </form>
                <div className="change-form">
                    {signState==="Sign In"?
                        <p>New to Netflix? <span onClick={()=> {setSignState("Sign Up")}}>Sign Up Now</span></p>
                        :<p>Already have an account <span onClick={()=> {setSignState("Sign In")}} >Sign in</span></p>
                } 
                </div>
            </div>
        </div>
    )
}

export default Login
