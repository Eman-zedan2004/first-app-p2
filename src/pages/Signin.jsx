import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase/Config';
import { useState } from "react";
import { useNavigate } from "react-router";
import "./Signin.css";

export default function Signin () {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [messageError, setMessageError] = useState("");
  let navigate = useNavigate();
  return (
    <div>
      <Helmet>
        <title>Sign In Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input onChange={(eo) => {
            setEmail(eo.target.value)
          }} type="email" required placeholder="Enter Your Email" />
          <input onChange={(eo) => {
            setPassword(eo.target.value)
          }} type="password" required placeholder="Password" />
          <button onClick={(eo) => {
            eo.preventDefault();
            signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
              // Signed in 
              const user = userCredential.user;
              navigate("/");
            })
            
            .catch((error) => {
              const errorCode = error.code;
              const errorMessage = error.message;
              setError(true);
              switch(errorCode) {
                case "auth/invalid-email":
                  setMessageError("wrong email");
                break;
                case "auth/invalid-credential":
                  setMessageError("wrong password");
                break;
                case "auth/missing-password":
                  setMessageError("enter password");
                break;
                case "auth/too-many-requests":
                  setMessageError("try later!");
                break;
                default: 
                setMessageError("error");
              }
            });

          }}>Sign in</button>
          <p className="account">If you don't have account<Link to="/Signup">Sign up</Link> now</p>
          {error && <p>{messageError}</p>}
        </form>
        <form className="reset-password">
          <div className="close">X</div>
          <input type="email" placeholder="Email" required />
          <button>Reset Password</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}


