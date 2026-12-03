package com.fitclub.socio.infrastructure.adapter.out.file;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

/** Guarda las fotos en una carpeta local. Es didactico: no se registra en la base de datos. */
@Component
public class FotoStorage {

    private static final int MAXIMO_BYTES = 4 * 1024 * 1024;

    private final Path carpeta;

    public FotoStorage(@Value("${fitclub.fotos.carpeta:archivos-dev}") String carpeta) {
        this.carpeta = Path.of(carpeta);
    }

    public record FotoGuardada(String nombre, long tamano) {
    }

    public FotoGuardada guardar(Long socioId, byte[] contenido) throws IOException {
        if (contenido.length > MAXIMO_BYTES) {
            throw new IllegalArgumentException("La foto no puede superar 4 MB");
        }
        // El nombre lo decide el servidor: nunca se usa el que manda el cliente.
        String nombre = "socio-" + socioId + "-" + UUID.randomUUID() + "." + extension(contenido);
        Files.createDirectories(carpeta);
        Files.write(carpeta.resolve(nombre), contenido);
        return new FotoGuardada(nombre, contenido.length);
    }

    /** Se miran los primeros bytes, porque el tipo que declara el cliente se puede falsificar. */
    private static String extension(byte[] c) {
        if (c.length > 3 && (c[0] & 0xFF) == 0xFF && (c[1] & 0xFF) == 0xD8 && (c[2] & 0xFF) == 0xFF) {
            return "jpg";
        }
        if (c.length > 8 && (c[0] & 0xFF) == 0x89 && c[1] == 'P' && c[2] == 'N' && c[3] == 'G') {
            return "png";
        }
        throw new IllegalArgumentException("Solo se aceptan imagenes JPEG o PNG");
    }
}
