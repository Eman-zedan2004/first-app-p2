import Content from "../components/Content";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';

export default function Tips() {
  return (
    <>
    <Helmet>
      <title>Tips Page</title>
    </Helmet>
    <Header />
    <Content data="Tips"/>
    <Footer />
    </>
  );
}

