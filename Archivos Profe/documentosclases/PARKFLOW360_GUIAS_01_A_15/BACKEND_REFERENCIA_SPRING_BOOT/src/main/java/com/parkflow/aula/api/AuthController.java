package com.parkflow.aula.api;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
@RestController @RequestMapping("/api/auth")
public class AuthController {
    public record Login(String username, String password) { }
    private final JwtEncoder encoder;
    private final String user, password;
    public AuthController(JwtEncoder encoder,
        @Value("${parkflow.demo.user}") String user,
        @Value("${parkflow.demo.password}") String password) {
        this.encoder=encoder; this.user=user; this.password=password;
    }
    @PostMapping("/login") public Map<String,Object> login(@RequestBody Login login) {
        if (login==null || !user.equals(login.username()) || !password.equals(login.password()))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Credenciales incorrectas");
        Instant ahora=Instant.now();
        JwtClaimsSet claims=JwtClaimsSet.builder().issuer("parkflow-aula")
            .subject(user).issuedAt(ahora).expiresAt(ahora.plus(30,ChronoUnit.MINUTES))
            .claim("scope","read write").build();
        JwsHeader header=JwsHeader.with(MacAlgorithm.HS256).build();
        return Map.of("accessToken",encoder.encode(JwtEncoderParameters.from(header,claims)).getTokenValue(),
            "expiresIn",1800);
    }
}
