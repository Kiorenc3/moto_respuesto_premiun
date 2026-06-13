package com.motorepuestos.premium.model;

public class PresupuestoItem {

    private Long id;
    private String nombre;
    private Double valor;
    private String categoria;
    private Boolean popular;
    private String sku;
    private String imagen;
    private String descripcion;
    private String compatibilidad;
    private String marca;
    private Boolean disponible = true; // Valor predeterminado en Stock (true)

    // Constructor vacío
    public PresupuestoItem() {}

    // Constructor completo
    public PresupuestoItem(Long id, String nombre, Double valor, String categoria, Boolean popular, String sku, String imagen, String descripcion, String compatibilidad, String marca, Boolean disponible) {
        this.id = id;
        this.nombre = nombre;
        this.valor = valor;
        this.categoria = categoria;
        this.popular = popular;
        this.sku = sku;
        this.imagen = imagen;
        this.descripcion = descripcion;
        this.compatibilidad = compatibilidad;
        this.marca = marca;
        this.disponible = disponible != null ? disponible : true;
    }

    // Getters y Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Double getValor() {
        return valor;
    }

    public void setValor(Double valor) {
        this.valor = valor;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public Boolean getPopular() {
        return popular;
    }

    public void setPopular(Boolean popular) {
        this.popular = popular;
    }

    public String getSku() {
        return sku;
    }

    public void setSku(String sku) {
        this.sku = sku;
    }

    public String getImagen() {
        return imagen;
    }

    public void setImagen(String imagen) {
        this.imagen = imagen;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getCompatibilidad() {
        return compatibilidad;
    }

    public void setCompatibilidad(String compatibilidad) {
        this.compatibilidad = compatibilidad;
    }

    public String getMarca() {
        return marca;
    }

    public void setMarca(String marca) {
        this.marca = marca;
    }

    public Boolean getDisponible() {
        return disponible;
    }

    public void setDisponible(Boolean disponible) {
        this.disponible = disponible;
    }
}
