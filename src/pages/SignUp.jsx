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
              });
          }}>Sign up</button>
          <p className="account">If you have account<Link to="/Signin">Sign in</Link> now</p>
        </form>
      </main>
      <Footer />
    </div>
  );
}


