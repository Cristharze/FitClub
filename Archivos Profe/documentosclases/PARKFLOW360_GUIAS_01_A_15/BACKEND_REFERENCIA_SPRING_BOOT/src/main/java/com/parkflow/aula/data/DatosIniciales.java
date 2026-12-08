package com.parkflow.aula.data;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import com.parkflow.aula.domain.ClienteEntity;
import com.parkflow.aula.domain.VehiculoEntity;
@Configuration public class DatosIniciales {
    @Bean ApplicationRunner semillas(ClienteJpa clientes, VehiculoJpa vehiculos) {
        return args -> {
            if (clientes.count()!=0) return;
            ClienteEntity ana=clientes.save(new ClienteEntity("Ana Rojas","ana@ejemplo.test",true));
            ClienteEntity luis=clientes.save(new ClienteEntity("Luis Perez","luis@ejemplo.test",true));
            ClienteEntity marta=clientes.save(new ClienteEntity("Marta Gomez","marta@ejemplo.test",false));
            clientes.save(new ClienteEntity("Diego Ruiz","diego@ejemplo.test",true));
            vehiculos.save(new VehiculoEntity(ana,"SCZ-1234","Toyota","Corolla"));
            vehiculos.save(new VehiculoEntity(ana,"SCZ-5678","Suzuki","Swift"));
            vehiculos.save(new VehiculoEntity(luis,"SCZ-9012","Kia","Rio"));
            vehiculos.save(new VehiculoEntity(marta,"SCZ-3456","Nissan","Versa"));
            vehiculos.save(new VehiculoEntity(marta,"SCZ-7890","Hyundai","Accent"));
        };
    }
}
