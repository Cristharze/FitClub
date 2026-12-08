package com.parkflow.aula.api;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
@RestController public class HealthController {
    @GetMapping("/api/health") public Map<String,String> salud() {
        return Map.of("status","UP","application","parkflow-backend-aula");
    }
}
