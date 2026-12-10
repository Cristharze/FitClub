import { useAuth } from "../../features/auth/context/AuthContext";
import { Button } from "../ui/Button";

export default function Header() {
    const { usuario, cerrarSesion } = useAuth();

    if (!usuario) {
        return null;
    }

    return (
        <header className="topbar">
            <div>
                <h3>Sistema de Gestión FitClub</h3>
                <span className="topbar-session">{usuario.email}</span>
            </div>
            <Button type="button" variant="secondary" onClick={cerrarSesion}>
                Cerrar sesión
            </Button>
        </header>
    );
}
