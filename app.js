let listaFiados = JSON.parse(localStorage.getItem('misFiadosApp')) || [];
let montoTotal = 0.00;

const btnInicio = document.getElementById('btn-inicio');
const btnRegistro = document.getElementById('btn-registro');

const vistaDashboard = document.getElementById('vista-dashboard');
const vistaCrud = document.getElementById('vista-crud');

//funciones para cambiar de vista
function mostrarDashboard() {
    vistaDashboard.classList.remove('oculto');
    vistaCrud.classList.add('oculto');

    btnInicio.classList.add('activo');
    btnRegistro.classList.remove('activo');
}

function mostrarRegistro() {
    vistaDashboard.classList.add('oculto');
    vistaCrud.classList.remove('oculto');
    
    btnRegistro.classList.add('activo');
    btnInicio.classList.remove('activo');
}


btnInicio.addEventListener('click', mostrarDashboard);
btnRegistro.addEventListener('click', mostrarRegistro);


const formulario = document.getElementById('formulario-fiado');

const inputProducto = document.getElementById('producto');
const inputPrecio = document.getElementById('precio');
const inputFecha = document.getElementById('fecha');

function guardarFiado(evento) {
    event.preventDefault();
    let producto = {
        id: Date.now(),
        nombre: inputProducto.value,
        precio: parseFloat(inputPrecio.value),
        fecha: inputFecha.value
    };

    listaFiados.push(producto);
    console.log("Producto guardado con exito. Lista Actual:", listaFiados);

    formulario.reset();
    actualizarInterfaz();
}

formulario.addEventListener('submit', guardarFiado);


const contenedorTotal = document.getElementById('monto-total'); 
const contenedorHistorial = document.getElementById('lista-historial');
const contenedorRecientes = document.getElementById('lista-recientes');

function actualizarInterfaz() {
    montoTotal = listaFiados.reduce(function (acumulador, producto) {
        return acumulador + producto.precio;
    } ,0);

    contenedorTotal.innerHTML = montoTotal.toFixed(2) + " Bs";
    contenedorHistorial.innerHTML = "";

    for (let item of listaFiados) {
        let estructuraFila = `
            <li>
                <div class="info-producto">
                    <span class="nombre">${item.nombre}</span>
                    <span class="fecha">${item.fecha}</span>
                </div>
                <div class="precio-delete">
                    <span class="monto-item">${item.precio.toFixed(2)} Bs</span>
                    <button class="btn-eliminar" data-id="${item.id}">
                        <i class='bx bx-trash'></i>
                    </button>
                </div>
            </li>  
        `;

        contenedorHistorial.innerHTML += estructuraFila;
        localStorage.setItem('misFiadosApp', JSON.stringify(listaFiados));
    }

    contenedorRecientes.innerHTML = "";

    if(listaFiados.length === 0) {
        contenedorRecientes.innerHTML = `<li class="vacio">No hay registros recientes</li>`;
    }
    else {
        let recientes = listaFiados.slice(-5).reverse();
        for (let item of recientes) {
            let filaReciente = `
                <li>
                    <div class="info-producto">
                        <span class="nombre">${item.nombre}</span>
                        <span class="fecha">${item.fecha}</span>
                    </div>
                    <span class="monto-item">${item.precio.toFixed(2)} Bs</span>
                </li>
            `;
            contenedorRecientes.innerHTML += filaReciente;
        }
    }
}


function eliminarFiados(evento) {
    const boton = evento.target.closest('.btn-eliminar');
    
    if(!boton)
        return;
    
    const idEliminar = parseInt(boton.getAttribute('data-id'));
    
    listaFiados = listaFiados.filter(function (producto) {
        return producto.id !== idEliminar;
    });

    actualizarInterfaz();
}

contenedorHistorial.addEventListener('click', eliminarFiados);
actualizarInterfaz();
mostrarDashboard();