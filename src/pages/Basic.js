import Content from "../components/Content";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';

export default function Basic() {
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


