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
      <style type="text/css">{`
        .page-content {
          align-items: center;
          text-shadow: -5px -5px 2px #19a8e3;
        }
      `}</style>
    </Helmet>
    <Header />
    <Content data="Basic"/>
    <Footer />
    </>
  );
}


