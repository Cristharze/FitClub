import {
    render,
    screen
} from "@testing-library/react";

import userEvent
    from "@testing-library/user-event";

import {
    describe,
    expect,
    it,
    vi
} from "vitest";

import UsuarioForm
    from "./UsuarioForm";

const socios = [
    {
        id: 3,
        nombre: "Juan Socio",
        email:
            "juan.socio@fitclub.com",
        telefono:
            "70000003",
        fechaRegistro:
            "2026-10-01"
    }
];

const instructores = [
    {
        id: 7,
        nombre:
            "Ana Instructora",

        email:
            "ana.instructora@fitclub.com",

        telefono:
            "70000007",

        especialidad:
            "Spinning"
    }
];

describe(
    "UsuarioForm",
    () => {

        it(
            "crea un usuario SOCIO enviando solamente socioId",
            async () => {

                const user =
                    userEvent.setup();

                const onGuardar =
                    vi.fn(
                        async () => {}
                    );

                render(
                    <UsuarioForm
                        socios={
                            socios
                        }
                        instructores={
                            instructores
                        }
                        onGuardar={
                            onGuardar
                        }
                        onCancelar={
                            vi.fn()
                        }
                    />
                );

                await user.type(
                    screen.getByLabelText(
                        /nombre/i
                    ),
                    "Juan Perez"
                );

                await user.type(
                    screen.getByLabelText(
                        /correo/i
                    ),
                    "juan@gmail.com"
                );

                await user.type(
                    screen.getByLabelText(
                        /contraseña/i
                    ),
                    "Password123*"
                );

                await user.selectOptions(
                    screen.getByLabelText(
                        /socio asociado/i
                    ),
                    "3"
                );

                await user.click(
                    screen.getByRole(
                        "button",
                        {
                            name:
                                /guardar usuario/i
                        }
                    )
                );

                expect(
                    onGuardar
                ).toHaveBeenCalledWith({

                    nombre:
                        "Juan Perez",

                    email:
                        "juan@gmail.com",

                    password:
                        "Password123*",

                    rol:
                        "SOCIO",

                    socioId:
                        3
                });
            }
        );

        it(
            "al editar y dejar contraseña vacía envía password null",
            async () => {

                const user =
                    userEvent.setup();

                const onGuardar =
                    vi.fn(
                        async () => {}
                    );

                render(
                    <UsuarioForm
                        socios={
                            socios
                        }
                        instructores={
                            instructores
                        }
                        usuarioEditar={{
                            id: 20,

                            nombre:
                                "Recepcion",

                            email:
                                "recepcion@fitclub.com",

                            rol:
                                "RECEPCION",

                            activo:
                                true,

                            socioId:
                                null,

                            instructorId:
                                null
                        }}
                        onGuardar={
                            onGuardar
                        }
                        onCancelar={
                            vi.fn()
                        }
                    />
                );

                await user.click(
                    screen.getByRole(
                        "button",
                        {
                            name:
                                /guardar cambios/i
                        }
                    )
                );

                expect(
                    onGuardar
                ).toHaveBeenCalledWith({

                    nombre:
                        "Recepcion",

                    email:
                        "recepcion@fitclub.com",

                    password:
                        null,

                    rol:
                        "RECEPCION",

                    activo:
                        true
                });
            }
        );
    }
);