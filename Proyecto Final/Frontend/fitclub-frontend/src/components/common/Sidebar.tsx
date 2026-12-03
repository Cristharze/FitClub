import { NavLink } from "react-router-dom";
import { useAuth } from "../../features/auth/context/AuthContext";
import { MENU_ITEMS, tienePermiso } from "../../features/auth/config/permissions";

export default function Sidebar() {
    const { usuario } = useAuth();

    if (!usuario) {
        return null;
    }

    const menuVisible = MENU_ITEMS.filter((item) => tienePermiso(usuario.rol, item.roles));

    return (
        <aside className="sidebar">
            <h2>FitClub</h2>
            <div className="sidebar-user">
                <strong>{usuario.nombre}</strong>
                <span>{usuario.rol}</span>
            </div>
            <nav aria-label="Menú principal">
                {menuVisible.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
