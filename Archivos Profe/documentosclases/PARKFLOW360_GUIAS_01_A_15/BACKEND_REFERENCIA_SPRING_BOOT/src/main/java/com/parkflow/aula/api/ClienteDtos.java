package com.parkflow.aula.api;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import com.parkflow.aula.domain.ClienteEntity;
public final class ClienteDtos {
    private ClienteDtos() { }
    public record Create(@NotBlank @Size(min=3,max=120) String nombre,
        @NotBlank @Email String correo, boolean activo) { }
    public record Update(@NotBlank @Size(min=3,max=120) String nombre,
        @NotBlank @Email String correo, boolean activo, @NotNull Long version) { }
    public record Response(Long id, String nombre, String correo, boolean activo, Long version) {
        public static Response of(ClienteEntity c) {
            return new Response(c.getId(),c.getNombre(),c.getCorreo(),c.isActivo(),c.getVersion());
        }
    }
}
