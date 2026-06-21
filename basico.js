function registrar() 
{
    const pasajero = {
        dni: document.getElementById("dni").value,
        nombres: document.getElementById("nombres").value,
        apellidos: document.getElementById("apellidos").value,
        direccion: document.getElementById("direccion").value,
        razonSocial: document.getElementById("razonSocial").value,
        ruc: document.getElementById("ruc").value
    };

    const empleado = {
        dni: "30123456",
        nombres: "Carlos",
        apellidos: "Pérez"
    };

    const boleto = {
        numero: "B001",
        fechaEmision: "21/06/2026",
        fechaViaje: "25/06/2026",
        horaViaje: "08:30",
        asiento: "15",
        origen: "Buenos Aires",
        destino: "Mar del Plata",
        valor: "$25000"
    };

    document.getElementById("resultado").innerHTML = `
        <h2>Boleto Emitido</h2>
        <h3>Pasajero</h3>
        <p>DNI: ${pasajero.dni}</p>
        <p>Nombre: ${pasajero.nombres} ${pasajero.apellidos}</p>
        <p>Dirección: ${pasajero.direccion}</p>
        <p>Razón Social: ${pasajero.razonSocial}</p>
        <p>RUC: ${pasajero.ruc}</p>
        <h3>Datos del Boleto</h3>
        <p>Número: ${boleto.numero}</p>
        <p>Fecha de Emisión: ${boleto.fechaEmision}</p>
        <p>Fecha de Viaje: ${boleto.fechaViaje}</p>
        <p>Hora: ${boleto.horaViaje}</p>
        <p>Asiento: ${boleto.asiento}</p>
        <p>Origen: ${boleto.origen}</p>
        <p>Destino: ${boleto.destino}</p>
        <p>Valor: ${boleto.valor}</p>
        <h3>Empleado Emisor</h3>
        <p>DNI: ${empleado.dni}</p>
        <p>Nombre: ${empleado.nombres} ${empleado.apellidos}</p>
    `;
}