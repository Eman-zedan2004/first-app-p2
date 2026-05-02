import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { Link } from "react-router-dom";

export default function SignUp () {
  return (
    <div>
      <Helmet>
        <title>Sign Up Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input type="email" required placeholder="Enter Your Email" />
          <input type="password" required placeholder="Password" />
          <button>Sign up</button>
          <p className="account">If you have account<Link to="/Signin">Sign in</Link> now</p>
        </form>
      </main>
      <Footer />
    </div>
  );
}


