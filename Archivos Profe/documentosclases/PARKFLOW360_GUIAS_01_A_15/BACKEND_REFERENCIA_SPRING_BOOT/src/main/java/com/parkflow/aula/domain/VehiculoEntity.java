package com.parkflow.aula.domain;
import jakarta.persistence.*;
@Entity @Table(name="vehiculos", uniqueConstraints = @UniqueConstraint(columnNames="placa"))
public class VehiculoEntity {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY, optional=false)
    @JoinColumn(name="cliente_id", nullable=false) private ClienteEntity cliente;
    @Column(nullable=false, length=14) private String placa;
    @Column(nullable=false, length=100) private String marca;
    @Column(nullable=false, length=100) private String modelo;
    @Version private Long version;
    protected VehiculoEntity() { }
    public VehiculoEntity(ClienteEntity cliente, String placa, String marca, String modelo) {
        this.cliente=cliente; this.placa=placa; this.marca=marca; this.modelo=modelo;
    }
    public Long getId() { return id; }
    public ClienteEntity getCliente() { return cliente; }
    public String getPlaca() { return placa; }
    public String getMarca() { return marca; }
    public String getModelo() { return modelo; }
    public Long getVersion() { return version; }
    public void actualizar(ClienteEntity cliente, String placa, String marca, String modelo) {
        this.cliente=cliente; this.placa=placa; this.marca=marca; this.modelo=modelo;
    }
}
