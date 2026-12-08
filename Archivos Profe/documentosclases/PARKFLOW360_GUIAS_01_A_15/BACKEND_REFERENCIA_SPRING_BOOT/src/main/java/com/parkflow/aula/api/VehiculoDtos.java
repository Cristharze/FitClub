package com.parkflow.aula.api;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import com.parkflow.aula.domain.VehiculoEntity;
public final class VehiculoDtos {
    private VehiculoDtos() { }
    public record Create(@NotNull Long clienteId,
        @NotBlank @Pattern(regexp="[A-Za-z]{2,4}-[0-9]{3,5}") String placa,
        @NotBlank @Size(min=2,max=100) String marca,
        @NotBlank @Size(min=2,max=100) String modelo) { }
    public record Update(@NotNull Long clienteId,
        @NotBlank @Pattern(regexp="[A-Za-z]{2,4}-[0-9]{3,5}") String placa,
        @NotBlank @Size(min=2,max=100) String marca,
        @NotBlank @Size(min=2,max=100) String modelo, @NotNull Long version) { }
    public record Response(Long id, Long clienteId, String placa, String marca, String modelo, Long version) {
        public static Response of(VehiculoEntity v) {
            return new Response(v.getId(),v.getCliente().getId(),v.getPlaca(),v.getMarca(),v.getModelo(),v.getVersion());
        }
    }
}
