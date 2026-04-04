export default function NavBar({ currentPage, onNavigate }) {
    return (
        <nav className="navbar">
            <h1>Pet Shop App</h1>
            <div className="nav-links">
                <a className={currentPage === "home" ? "active" : ""} onClick={() => onNavigate("home")}>Home</a>
                <a className={currentPage === "generalPets" ? "active" : ""} onClick={() => onNavigate("generalPets")}>General Pets</a>
                <a className={currentPage === "specficPets" ? "active" : ""} onClick={() => onNavigate("specificPets")}>Specific Pets</a>
                <a className={currentPage === "customers" ? "active" : ""} onClick={() => onNavigate("customers")}>General Pets</a>
                <a className={currentPage === "bookmarks" ? "active" : ""} onClick={() => onNavigate("bookmarks")}>General Pets</a>
                <a className={currentPage === "about" ? "active" : ""} onClick={() => onNavigate("about")}>About</a>
                <a className={currentPage === "logout" ? "active" : ""} onClick={() => onNavigate("logout")}>Log Out</a>
            </div>
        </nav>
    );
}