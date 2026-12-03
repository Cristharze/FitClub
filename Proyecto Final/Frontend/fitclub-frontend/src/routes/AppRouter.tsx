import NotFoundPage from "../pages/NotFoundPage";
import AcercaPage from "../pages/AcercaPage";
import {
    Navigate,
    Route,
    Routes
} from "react-router-dom";

import {
    useAuth
} from "../features/auth/context/AuthContext";

import ProtectedRoute
    from "../features/auth/components/ProtectedRoute";

import {
    PERMISOS_RUTA
} from "../features/auth/config/permissions";

import MainLayout
    from "../layouts/MainLayout";

import LoginPage
    from "../features/auth/pages/LoginPage";

import DashboardPage
    from "../pages/DashboardPage";

import UsuariosPage
    from "../features/usuarios/pages/UsuariosPage";

import SociosPage
    from "../features/socios/pages/SociosPage";

import PlanesPage
    from "../features/planes/pages/PlanesPage";

import MembresiasPage
    from "../features/membresias/pages/MembresiasPage";

import InstructoresPage
    from "../features/instructores/pages/InstructoresPage";

import ClasesPage
    from "../features/clases/pages/ClasesPage";

import HorariosPage
    from "../features/horarios/pages/HorariosPage";

import ReservasPage
    from "../features/reservas/pages/ReservasPage";

import AsistenciasPage
    from "../features/asistencias/pages/AsistenciasPage";

import NotificacionesPage
    from "../features/notificaciones/pages/NotificacionesPage";

import ReportesPage
    from "../features/reportes/pages/ReportesPage";

import ForbiddenPage
    from "../pages/ForbiddenPage";

function LoginRoute() {

    const {
        usuario,
        cargandoSesion
    } = useAuth();

    if (
        cargandoSesion
    ) {

        return (
            <main
                style={{
                    padding: 32
                }}
            >
                Verificando sesión...
            </main>
        );
    }

    if (
        usuario
    ) {

        return (
            <Navigate
                to="/"
                replace
            />
        );
    }

    return (
        <LoginPage />
    );
}

export default function AppRouter() {

    return (

            <Routes>

                <Route
                    path="/login"
                    element={
                        <LoginRoute />
                    }
                />

                <Route
                    element={
                        <ProtectedRoute />
                    }
                >

                    <Route
                        element={
                            <MainLayout />
                        }
                    >

                        <Route
                            index
                            element={
                                <DashboardPage />
                            }
                        />

                        <Route
                            path="sin-permiso"
                            element={
                                <ForbiddenPage />
                            }
                        />

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.usuarios
                                    }
                                />
                            }
                        >
                            <Route
                                path="usuarios"
                                element={
                                    <UsuariosPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.socios
                                    }
                                />
                            }
                        >
                            <Route
                                path="socios"
                                element={
                                    <SociosPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.planes
                                    }
                                />
                            }
                        >
                            <Route
                                path="planes"
                                element={
                                    <PlanesPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.membresias
                                    }
                                />
                            }
                        >
                            <Route
                                path="membresias"
                                element={
                                    <MembresiasPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.instructores
                                    }
                                />
                            }
                        >
                            <Route
                                path="instructores"
                                element={
                                    <InstructoresPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.clases
                                    }
                                />
                            }
                        >
                            <Route
                                path="clases"
                                element={
                                    <ClasesPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.horarios
                                    }
                                />
                            }
                        >
                            <Route
                                path="horarios"
                                element={
                                    <HorariosPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.reservas
                                    }
                                />
                            }
                        >
                            <Route
                                path="reservas"
                                element={
                                    <ReservasPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.asistencias
                                    }
                                />
                            }
                        >
                            <Route
                                path="asistencias"
                                element={
                                    <AsistenciasPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.notificaciones
                                    }
                                />
                            }
                        >
                            <Route
                                path="notificaciones"
                                element={
                                    <NotificacionesPage />
                                }
                            />
                        </Route>

                        <Route
                            element={
                                <ProtectedRoute
                                    roles={
                                        PERMISOS_RUTA.reportes
                                    }
                                />
                            }
                        >
                            <Route
                                path="reportes"
                                element={
                                    <ReportesPage />
                                }
                            />
                        </Route>

                        <Route
                            path="acerca"
                            element={<AcercaPage />}
                        />

                        <Route
                            path="*"
                            element={
                                <NotFoundPage />
                            }
                        />

                    </Route>

                </Route>

            </Routes>

    );
}