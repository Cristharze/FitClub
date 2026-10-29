ALTER TABLE fitclub.reserva_clase
    ADD COLUMN usuario_registro VARCHAR(255)
        NOT NULL DEFAULT 'SISTEMA',
    ADD COLUMN usuario_cancelacion VARCHAR(255);

ALTER TABLE fitclub.asistencia
    ADD COLUMN usuario_registro VARCHAR(255)
        NOT NULL DEFAULT 'SISTEMA';