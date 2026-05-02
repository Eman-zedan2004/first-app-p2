import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Basic from './pages/Basic';
import Framework from './pages/Framework';
import Tips from './pages/Tips';
import { useContext } from "react";
import Data from './context/Data';
import SignUp from './pages/SignUp';
import Signin from './pages/Signin';

const router = createBrowserRouter([
    {
    path: "/Signin",
    element: <Signin />,
    errorElement: <h1>Not Found</h1>,
  },
    {
    path: "/Signup",
    element: <SignUp />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Basic",
    element: <Basic />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Framework",
    element: <Framework />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Tips",
    element: <Tips />,
    errorElement: <h1>Not Found</h1>,
  }
]);

function App() {
  const {theme} = useContext(Data);
  return (
    <div className={`${theme}`}>
      <RouterProvider router = {router} />
    </div>
  );
}

export default App;
