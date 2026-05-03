import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase/Config';
import { useState } from "react";
import { useNavigate } from "react-router";

export default function SignUp () {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [messageError, setMessageError] = useState("");
  let navigate = useNavigate();
  return (
    <div>
      <Helmet>
        <title>Sign Up Page</title>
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
            createUserWithEmailAndPassword(auth, email, password)
              .then((userCredential) => {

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
                case "auth/weak-password":
                  setMessageError("weak password");
                break;
                default: 
                  setMessageError("error");
                }
              });
          }}>Sign up</button>
          <p className="account">If you have account<Link to="/Signin">Sign in</Link> now</p>
          {error && <p>{messageError}</p>}
        </form>
      </main>
      <Footer />
    </div>
  );
}


