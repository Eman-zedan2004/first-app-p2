import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { Link } from "react-router-dom";

export default function Signin () {
  return (
    <div>
      <Helmet>
        <title>Sign In Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input type="email" required placeholder="Enter Your Email" />
          <input type="password" required placeholder="Password" />
          <button>Sign in</button>
          <p className="account">If you don't have account<Link to="/Signup">Sign up</Link> now</p>
        </form>
      </main>
      <Footer />
    </div>
  );
}


