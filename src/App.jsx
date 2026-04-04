import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GeneralPets from "./pages/GeneralPets";
import SpecificPets from "./pages/SpecificPets";
import Customers from "./pages/Customers";
import Bookmarks from "./pages/Bookmarks";
import About from "./pages/About";

export default function App(){
  const [currentPage, setCurrentPage] = useState("home");

  function renderPage(){
    if (currentPage === "home") return <Home />;
    if (currentPage === "generalPets") return <GeneralPets />;
    if (currentPage === "specificPets") return <SpecificPets />;
    if (currentPage === "customers") return <Customers />;
    if (currentPage === "bookmarks") return <Bookmarks />;
    if (currentPage === "about") return <About />;
    return <Home />;

  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage}/>
      <main className="content">{renderPage()}</main>
    </div>
  );

}