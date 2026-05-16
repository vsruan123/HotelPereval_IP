import { NavLink } from "react-router-dom";

export const Header = () => {
    return (
        <header className="header p-2">
            <NavLink end className="nav-link" to="/">Главная</NavLink>
            <nav className="d-flex flex-grow-1 justify-content-end gap-2">
                <NavLink className="nav-link" to="/catalog">Каталог отелей</NavLink>
            </nav>
        </header>
    );
};