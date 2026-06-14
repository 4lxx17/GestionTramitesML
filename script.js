const formulario = document.getElementById("formulario");
const tablaTramites = document.getElementById("tablaTramites");
const bitacora = document.getElementById("bitacora");

let tramites = JSON.parse(localStorage.getItem("tramites")) || [];

mostrarTramites();

formulario.addEventListener("submit", function(e) {

    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let tramite = document.getElementById("tramite").value;
    let descripcion = document.getElementById("descripcion").value;

    let codigo = "EXP-" + (tramites.length + 1);
    let prioridad = Math.floor(Math.random() * 101);
    let nuevoTramite = {
        codigo: codigo,
        nombre: nombre,
        tramite: tramite,
        descripcion: descripcion,
        prioridad: prioridad + "%",
        estado: "Pendiente"
    };

    tramites.push(nuevoTramite);
    registrarBitacora("Se registró el expediente " + codigo);
    localStorage.setItem("tramites", JSON.stringify(tramites));
    mostrarTramites();
    formulario.reset();

});

function mostrarTramites(){

    tablaTramites.innerHTML = "";

    for(let i = 0; i < tramites.length; i++){

        tablaTramites.innerHTML += `
            <tr>
                <td>${tramites[i].codigo}</td>
                <td>${tramites[i].nombre}</td>
                <td>${tramites[i].tramite}</td>
                <td>${tramites[i].descripcion}</td>
                <td>${tramites[i].prioridad}</td>
                <td>${tramites[i].estado}</td>
                <td>
                    <button onclick="cambiarEstado(${i})">
                    Cambiar Estado
                    </button>
                </td>

            </tr>
        `;

    }

}

function consultarTramite() {

    let codigoBuscado = document.getElementById("buscarCodigo").value;
    let resultado = document.getElementById("resultadoBusqueda");

    let encontrado = tramites.find(tramite => tramite.codigo === codigoBuscado);

    if (encontrado) {

        resultado.innerHTML =
        "Ciudadano: " + encontrado.nombre +
        "<br>Trámite: " + encontrado.tramite +
        "<br>Estado: " + encontrado.estado +
        "<br>Prioridad: " + encontrado.prioridad;

    } else {

        resultado.innerHTML = "Expediente no encontrado";

    }

}

function cambiarEstado(indice){
    if(tramites[indice].estado == "Pendiente"){

        tramites[indice].estado = "En proceso";
    }
    else if(tramites[indice].estado == "En proceso"){

        tramites[indice].estado = "Finalizado";
    }
    else{
        tramites[indice].estado = "Pendiente";

    }
    registrarBitacora(
    "El expediente " +
    tramites[indice].codigo +
    " cambió a estado " +
    tramites[indice].estado
    );
    localStorage.setItem("tramites", JSON.stringify(tramites));
    mostrarTramites();
}

function registrarBitacora(mensaje){

    let elemento = document.createElement("li");

    elemento.textContent = mensaje;

    bitacora.appendChild(elemento);

}

function exportarCSV(){

    let csv = "Codigo,Ciudadano,Tramite,Descripcion,Prioridad,Estado\n";
    for(let i = 0; i < tramites.length; i++){

        csv +=
        tramites[i].codigo + "," +
        tramites[i].nombre + "," +
        tramites[i].tramite + "," +
        tramites[i].descripcion + "," +
        tramites[i].prioridad + "," +
        tramites[i].estado + "\n";

    }
    let enlace = document.createElement("a");
    enlace.href = "data:text/csv;charset=utf-8," + encodeURI(csv);
    enlace.download = "tramites.csv";
    enlace.click();
}

function filtrarEstado(){
    let filtro = document.getElementById("filtroEstado").value;
    tablaTramites.innerHTML = "";
    for(let i = 0; i < tramites.length; i++){
        if(filtro == "Todos" || tramites[i].estado == filtro){
            tablaTramites.innerHTML += `
                <tr>
                    <td>${tramites[i].codigo}</td>
                    <td>${tramites[i].nombre}</td>
                    <td>${tramites[i].tramite}</td>
                    <td>${tramites[i].descripcion}</td>
                    <td>${tramites[i].prioridad}</td>
                    <td>${tramites[i].estado}</td>
                    <td>
                        <button onclick="cambiarEstado(${i})">
                            Cambiar Estado
                        </button>
                    </td>
                </tr>
            `;
        }
    }
}