package com.parkflow.aula.domain;
import jakarta.persistence.*;
@Entity @Table(name="clientes", uniqueConstraints = @UniqueConstraint(columnNames="correo"))
public class ClienteEntity {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=120) private String nombre;
    @Column(nullable=false, length=160) private String correo;
    @Column(nullable=false) private boolean activo = true;
    @Version private Long version;
    protected ClienteEntity() { }
    public ClienteEntity(String nombre, String correo, boolean activo) {
        this.nombre=nombre; this.correo=correo; this.activo=activo;
    }
    public Long getId() { return id; }
    public String getNombre() { return nombre; }
    public String getCorreo() { return correo; }
    public boolean isActivo() { return activo; }
    public Long getVersion() { return version; }
    public void actualizar(String nombre, String correo, boolean activo) {
        this.nombre=nombre; this.correo=correo; this.activo=activo;
    }
}
