import { useState } from "react";
import "./App.css";
import myLogo from "./assets/logo.png";
import Navbar from "./components/Navbar";
import Banner1 from "./components/Banner1";
import Aboutus from "./components/Aboutus";
import Joinus from "./components/Joinus";
import Footer from "./components/Footer";
function App() {
  const [count, setCount] = useState(0);

  const themechanger = function () {
    const theme = document.querySelector("button");
    theme.addEventListener("click", function () {
      if (document.body.style.backgroundColor == "white") {
        document.body.style.backgroundColor = "#171717";
        document.body.style.color = "white";
      } else {
        document.body.style.backgroundColor = "white";
        
        document.body.style.color = "black";
      }
    });
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-between m-3">
          {/* Logo left */}
          <img src={myLogo} alt="Logo" width="200" />

          {/* Buttons right */}
          <div className="flex">
            <button
              onClick={themechanger}
              className="px-4 rounded-xl py-3 m-2 bg-amber-500 cursor-pointer text-white font-semibold"
            >
              Theme
            </button>
            <button className="px-4 rounded-xl py-3 m-2 bg-red-500 cursor-pointer text-white font-semibold">
              Login
            </button>
          </div>
        </div>
        <Navbar />
        <Banner1 />
        
      <Aboutus />
      <Joinus />
      <Footer />
      </div>
    </>
  );
}

export default App;
