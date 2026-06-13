package com.motorepuestos.premium.controller;

import com.motorepuestos.premium.model.PresupuestoItem;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@RestController
@RequestMapping("/api/presupuestos")
@CrossOrigin(origins = "http://localhost:4200")
public class PresupuestoController {

    // Lista en memoria RAM (Hilo-segura para peticiones concurrentes)
    private static final List<PresupuestoItem> items = new CopyOnWriteArrayList<>();

    // Inicializador de semilla
    static {
        items.add(new PresupuestoItem(
            1L,
            "Kit de Transmisión Racing (Reforzado)", 
            145000.0, 
            "Transmisión", 
            true, 
            "TX-RACING-01", 
            "images/kit_transmision.png",
            "Kit completo de tracción de paso 520 reforzado con orings de alta densidad. Diseñado para optimizar la aceleración y la durabilidad de la tracción, reduciendo ruidos mecánicos.",
            "Yamaha YZF-R3, Kawasaki Ninja 400, KTM Duke 390",
            "DID / JT Sprockets",
            true // Disponible
        ));
        items.add(new PresupuestoItem(
            2L,
            "Pastillas de Freno Delanteras Brembo", 
            68000.0, 
            "Frenos", 
            true, 
            "BR-PAST-04", 
            "images/pastillas_freno.png",
            "Pastillas con compuesto sinterizado que garantizan una frenada potente y predecible a cualquier temperatura de funcionamiento. Excelente rendimiento en seco y mojado.",
            "Honda CB190R, Suzuki Gixxer 250, Yamaha FZ25, KTM Duke 200",
            "Brembo Italy",
            true // Disponible
        ));
        items.add(new PresupuestoItem(
            3L,
            "Aceite Sintético Motul 7100 4T 10W40", 
            75000.0, 
            "Lubricantes", 
            false, 
            "MT-7100-10W40", 
            "images/aceite_motul.png",
            "Lubricante 100% sintético con ésteres que protege el motor y la caja de velocidades del desgaste extremo. Facilita los cambios de marcha de forma suave.",
            "Motores 4 Tiempos deportivos o de uso diario",
            "Motul France",
            true // Disponible
        ));
        items.add(new PresupuestoItem(
            4L,
            "Llanta Deportiva Michelin Road 6", 
            420000.0, 
            "Llantas", 
            true, 
            "MC-ROAD6-17", 
            "images/llanta_michelin.png",
            "La llanta premium de referencia para lluvia y turismo. Fabricada con tecnología 2CT+ de sílice de última generación que prolonga el kilometraje útil y el agarre.",
            "Medida 120/70 R17 (Motos Sport/Touring de mediano y alto cilindraje)",
            "Michelin",
            true // Disponible
        ));
        items.add(new PresupuestoItem(
            5L,
            "Batería de Gel Yuasa 12V 9Ah", 
            185000.0, 
            "Eléctrico", 
            false, 
            "YS-BAT-12V", 
            "images/bateria_gel.png",
            "Batería sellada de gel sellada VRLA libre de mantenimiento. Alta potencia de arranque en frío (CCA) y resistencia superior a las vibraciones en asfalto y destapados.",
            "Pulsar 200 NS, Suzuki DR650, Yamaha XT660R",
            "Yuasa Japan",
            true // Disponible
        ));
        items.add(new PresupuestoItem(
            6L,
            "Filtro de Aire de Alto Flujo K&N", 
            95000.0, 
            "Filtros", 
            false, 
            "KN-FILT-99", 
            "images/filtro_aire.png",
            "Filtro lavable de alto flujo que incrementa el flujo de aire al motor en un 50% aumentando la potencia y respuesta del acelerador. Garantía millonaria de por vida.",
            "KTM Duke 200/250/390 (Todos los modelos), Husqvarna 401",
            "K&N USA",
            false // Agotado para probar el estado inicial
        ));
    }

    @GetMapping
    public List<PresupuestoItem> getAll() {
        return items;
    }

    @GetMapping("/{id}")
    public ResponseEntity<PresupuestoItem> getById(@PathVariable Long id) {
        return items.stream()
                .filter(item -> item.getId().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public PresupuestoItem create(@RequestBody PresupuestoItem item) {
        // Calcular el ID incremental automático máximo
        long maxId = items.stream().mapToLong(PresupuestoItem::getId).max().orElse(0L);
        item.setId(maxId + 1);
        
        // Cargar imagen por defecto si no se ingresa
        if (item.getImagen() == null || item.getImagen().trim().isEmpty()) {
            item.setImagen("images/placeholder.png");
        }
        
        // Garantizar el valor predeterminado si es nulo
        if (item.getDisponible() == null) {
            item.setDisponible(true);
        }
        
        items.add(item);
        return item;
    }

    @PutMapping("/{id}")
    public ResponseEntity<PresupuestoItem> update(@PathVariable Long id, @RequestBody PresupuestoItem details) {
        for (int i = 0; i < items.size(); i++) {
            PresupuestoItem item = items.get(i);
            if (item.getId().equals(id)) {
                item.setNombre(details.getNombre());
                item.setValor(details.getValor());
                item.setCategoria(details.getCategoria());
                item.setPopular(details.getPopular());
                item.setSku(details.getSku());
                item.setImagen(details.getImagen());
                item.setDescripcion(details.getDescripcion());
                item.setCompatibilidad(details.getCompatibilidad());
                item.setMarca(details.getMarca());
                item.setDisponible(details.getDisponible() != null ? details.getDisponible() : item.getDisponible());
                return ResponseEntity.ok(item);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        boolean removed = items.removeIf(item -> item.getId().equals(id));
        if (removed) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
