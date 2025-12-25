class Comentario {
    constructor(titular, comentario) {
        this.titular = titular;
        this.comentario = comentario;
         this.fecha = new Date();
    }
}

let comentarios = [];

let formComentario = document.getElementById('formComentario');
let listaComentarios = document.getElementById('listaComentarios');
let totalComentarios = document.getElementById('totalComentarios');

formComentario.addEventListener('submit', function(e) {
    e.preventDefault();

    let titular = document.getElementById('nombre').value;
    let mensaje = document.getElementById('comentario').value;
    
    if (titular.trim() === '' || mensaje.trim() === '') {
        alert('Por favor completa todos los campos');
        return;
    }

    let comentario = new Comentario(titular, mensaje);
    comentarios.push(comentario);

    renderizarComentarios();
    actualizarContador();

    document.getElementById('nombre').value = '';
    document.getElementById('comentario').value = '';
})

function formatearFecha(fecha) {
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    return fecha.toLocaleDateString('es-ES', opciones);
}

const eliminarComentario = (indice) => {
    comentarios.splice(indice, 1);
    renderizarComentarios();
    actualizarContador();
}

function actualizarContador() {
    totalComentarios.textContent = comentarios.length;
}

const renderizarComentarios = () => {
    listaComentarios.innerHTML = '';

    if (comentarios.length === 0) {
        listaComentarios.innerHTML = `
            <div class="sin-comentarios">
                <p>No hay comentarios...</p>
            </div>
        `;
        return
    }

    for (let i = comentarios.length - 1; i >= 0; i--) {
        const element = comentarios[i];
        
        const inicial = element.titular;
        const fecha = formatearFecha(element.fecha);

        const comentarioDiv = document.createElement('div');
        comentarioDiv.className = 'comentario';
        comentarioDiv.innerHTML = `
            <div class="comentario-header">
                <div class="comentario-usuario">
                    <div class="usuario-icono">${inicial}</div>
                    <span class="usuario-nombre">${element.titular}</span>
                </div>
                <span class="comentario-fecha">${fecha}</span>
            </div>
            <p class="comentario-texto">${element.comentario}</p>
            <button class="btn-eliminar" onclick="eliminarComentario(${i})">
                Eliminar
            </button>
        `;
    
        listaComentarios.appendChild(comentarioDiv);
    }
}

renderizarComentarios();
actualizarContador();