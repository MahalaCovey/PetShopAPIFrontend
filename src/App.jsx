import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GeneralPets from "./pages/GeneralPets";
import SpecificPets from "./pages/SpecificPets";
import Customers from "./pages/Customers";
import Bookmarks from "./pages/Bookmarks";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App(){
  const [currentPage, setCurrentPage] = useState("home");
  const [token, setToken] = useState("");
  const [customer, setCustomer] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin(loginData) {
    console.log("From handleLogin: ", loginData.token);
    console.log("loginData: ", loginData);
    console.log(".customer: ", loginData.customer)
    setToken(loginData.token);
    setCustomer(loginData.customer);
    setIsLoggedIn(true);
    setCurrentPage("home");
  }

  function handleLogout() {
    setToken("");
    setCustomer(null);
    setIsLoggedIn(false);
    setCurrentPage("home");
  }

  function renderPage(){
    if (currentPage === "home") 
      return <Home customer={customer} isLoggedIn={isLoggedIn} />;
    if (currentPage === "generalPets") {
      if (!isLoggedIn) {
        return <Login onNavigate={setCurrentPage} onLogin={handleLogin}/>
      }
      return <GeneralPets token={token} customer={customer}/>;
    }
    if (currentPage === "specificPets") {
      if (!isLoggedIn) {
        return <Login onNavigate={setCurrentPage} onLogin={handleLogin}/>
      }
      return <SpecificPets token={token} customer={customer}/>;
    }
    if (currentPage === "customers") {
      if (!isLoggedIn) {
        return <Login onNavigate={setCurrentPage} onLogin={handleLogin}/>
      }
      return <Customers token={token} customer={customer}/>;
    }
    if (currentPage === "bookmarks") {
      if (!isLoggedIn) {
        return <Login onNavigate={setCurrentPage} onLogin={handleLogin}/>
      }
      return <Bookmarks token={token} customer={customer}/>;
    }
    if (currentPage === "about") return <About />;
    if (currentPage === "login")
      return <Login onNavigate={setCurrentPage} onLogin={handleLogin} />;
    if (currentPage == "register")
      return <Register onNavigate={setCurrentPage} />
    return <Home custoemr={customer} isLoggedIn={isLoggedIn}/>;
  }

  return (
    <div className="app">
      <Navbar 
      currentPage={currentPage} 
      onNavigate={setCurrentPage}
      isLoggedIn={isLoggedIn}
      customer={customer}
      onLogout={handleLogout}
      customerRole={customer?.role} 
      />
      <main className="content">{renderPage()}</main>
    </div>
  );

}