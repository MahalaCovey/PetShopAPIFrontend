export default function NavBar({ currentPage, onNavigate, isLoggedIn, onLogout }) {
    return (
        <nav className="navbar">
            <h1>Pet Shop App</h1>
            <div className="nav-links">
                <a className={currentPage === "home" ? "active" : ""} onClick={() => onNavigate("home")}>Home</a>
                <a className={currentPage === "generalPets" ? "active" : ""} onClick={() => onNavigate("generalPets")}>General Pets</a>
                <a className={currentPage === "specificPets" ? "active" : ""} onClick={() => onNavigate("specificPets")}>Specific Pets</a>
                <a className={currentPage === "customers" ? "active" : ""} onClick={() => onNavigate("customers")}>Customers</a>
                <a className={currentPage === "bookmarks" ? "active" : ""} onClick={() => onNavigate("bookmarks")}>Bookmarks</a>
                <a className={currentPage === "about" ? "active" : ""} onClick={() => onNavigate("about")}>About</a>
                {!isLoggedIn && (
                    <a className={currentPage === "logout" ? "active" : ""} onClick={() => onNavigate("login")}>Login</a>
                )}
                {isLoggedIn && (
                    <a className={currentPage === "logout" ? "active" : ""} onClick={() => onLogout("logout")}>Log Out</a>
                )}
            </div>
        </nav>
    );
}