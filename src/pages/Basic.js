import { useEffect } from "react";
import Content from "../components/Content";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { useNavigate } from "react-router-dom";
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/Config';

export default function Basic() {
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();

  useEffect(() => {
    if(!user){
    navigate("/")
    }
  });
  return (
    <>
    <Helmet>
      <title>Basic Page</title>
      <meta
      name="description"
      content="Basic Page"
      />
    </Helmet>
    <Header />
    <main className="page-content">Welcome {user.displayName}</main>
    {/* <Content data="Basic"/> */}
    <Footer />
    </>
  );
}


