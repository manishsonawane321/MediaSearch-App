import Home from "./Components/Home";
import { Routes, Route } from "react-router-dom";
import CollectionPage from "./Pages/CollectionPage";
import NavBar from "./Components/NavBar";
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div className="min-h-screen w-full bg-gray-950 text-white">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
      
    <ToastContainer/>
    </div>

  );
};

export default App;
