package com.parkflow.aula.api;
import java.time.Instant;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;
@RestControllerAdvice
public class RestErrorHandler {
    private ResponseEntity<Map<String,Object>> respuesta(HttpStatus status,String mensaje) {
        return ResponseEntity.status(status).body(Map.of(
            "status",status.value(),"message",mensaje,"timestamp",Instant.now().toString()));
    }
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String,Object>> estado(ResponseStatusException ex) {
        var status=HttpStatus.valueOf(ex.getStatusCode().value());
        return respuesta(status,ex.getReason() == null ? "Error" : ex.getReason());
    }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String,Object>> validacion(MethodArgumentNotValidException ex) {
        return respuesta(HttpStatus.BAD_REQUEST,"Datos invalidos: revisar campos requeridos y formato");
    }
    @ExceptionHandler({DataIntegrityViolationException.class,ObjectOptimisticLockingFailureException.class})
    public ResponseEntity<Map<String,Object>> conflicto(Exception ex) {
        return respuesta(HttpStatus.CONFLICT,"Conflicto de integridad o version del registro");
    }
}
