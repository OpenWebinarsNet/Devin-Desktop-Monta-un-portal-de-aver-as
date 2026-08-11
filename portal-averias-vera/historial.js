// Funciones para la vista de historial de clientes

// Verificar autenticación
function verificarAutenticacion() {
    const tecnicoAutenticado = sessionStorage.getItem('tecnicoAutenticado');
    if (!tecnicoAutenticado) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Obtener todas las averías
function obtenerAverias() {
    const averias = localStorage.getItem('averias');
    return averias ? JSON.parse(averias) : [];
}

// Buscar clientes por nombre o teléfono
function buscarCliente() {
    const terminoBusqueda = document.getElementById('buscador').value.trim().toLowerCase();
    
    if (!terminoBusqueda) {
        mostrarMensaje('Por favor, introduzca un nombre o teléfono para buscar');
        return;
    }
    
    const averias = obtenerAverias();
    
    // Agrupar averías por cliente
    const clientes = {};
    
    averias.forEach(averia => {
        const nombre = averia.nombre.toLowerCase();
        const telefono = averia.telefono;
        
        if (nombre.includes(terminoBusqueda) || telefono.includes(terminoBusqueda)) {
            if (!clientes[averia.nombre]) {
                clientes[averia.nombre] = {
                    nombre: averia.nombre,
                    telefono: averia.telefono,
                    direccion: averia.direccion,
                    averias: []
                };
            }
            clientes[averia.nombre].averias.push(averia);
        }
    });
    
    const resultados = Object.values(clientes);
    
    if (resultados.length === 0) {
        document.getElementById('resultadosBusqueda').classList.add('hidden');
        document.getElementById('historialCliente').classList.add('hidden');
        document.getElementById('sinResultados').classList.remove('hidden');
    } else {
        document.getElementById('sinResultados').classList.add('hidden');
        document.getElementById('resultadosBusqueda').classList.remove('hidden');
        document.getElementById('historialCliente').classList.add('hidden');
        mostrarResultados(resultados);
    }
}

// Mostrar resultados de búsqueda
function mostrarResultados(clientes) {
    const listaClientes = document.getElementById('listaClientes');
    listaClientes.innerHTML = '';
    
    clientes.forEach(cliente => {
        const totalAverias = cliente.averias.length;
        const averiasResueltas = cliente.averias.filter(a => a.estado === 'resuelta').length;
        const averiasUrgentes = cliente.averias.filter(a => a.urgencia === 'urgente').length;
        
        const card = document.createElement('div');
        card.className = 'client-card';
        card.onclick = () => mostrarHistorialCliente(cliente);
        
        card.innerHTML = `
            <div class="client-card-header">
                <span class="client-card-name">${cliente.nombre}</span>
                <span class="client-card-phone">📞 ${cliente.telefono}</span>
            </div>
            <div class="client-card-stats">
                <div class="client-stat">
                    <span class="client-stat-number">${totalAverias}</span>
                    <span class="client-stat-label">Total</span>
                </div>
                <div class="client-stat">
                    <span class="client-stat-number">${averiasResueltas}</span>
                    <span class="client-stat-label">Resueltas</span>
                </div>
                <div class="client-stat">
                    <span class="client-stat-number">${averiasUrgentes}</span>
                    <span class="client-stat-label">Urgentes</span>
                </div>
            </div>
        `;
        
        listaClientes.appendChild(card);
    });
}

// Mostrar historial completo de un cliente
function mostrarHistorialCliente(cliente) {
    document.getElementById('resultadosBusqueda').classList.add('hidden');
    document.getElementById('historialCliente').classList.remove('hidden');
    
    document.getElementById('nombreCliente').textContent = cliente.nombre;
    document.getElementById('infoCliente').textContent = `📞 ${cliente.telefono} | 📍 ${cliente.direccion}`;
    
    // Calcular estadísticas
    const totalAverias = cliente.averias.length;
    const averiasResueltas = cliente.averias.filter(a => a.estado === 'resuelta').length;
    const averiasUrgentes = cliente.averias.filter(a => a.urgencia === 'urgente').length;
    
    document.getElementById('totalAverias').textContent = totalAverias;
    document.getElementById('averiasResueltas').textContent = averiasResueltas;
    document.getElementById('averiasUrgentes').textContent = averiasUrgentes;
    
    // Ordenar averías por fecha (más recientes primero)
    const averiasOrdenadas = cliente.averias.sort((a, b) => {
        return new Date(b.fecha) - new Date(a.fecha);
    });
    
    mostrarListaHistorial(averiasOrdenadas);
}

// Mostrar lista de historial
function mostrarListaHistorial(averias) {
    const listaHistorial = document.getElementById('listaHistorial');
    listaHistorial.innerHTML = '';
    
    const tecnicos = [
        { id: 'tecnico1', nombre: 'Javier García Martín' },
        { id: 'tecnico2', nombre: 'Miguel Rodríguez López' },
        { id: 'tecnico3', nombre: 'Antonio Fernández Sánchez' },
        { id: 'tecnico4', nombre: 'José Martínez González' },
        { id: 'tecnico5', nombre: 'Francisco Ruiz Pérez' }
    ];
    
    averias.forEach(averia => {
        const esUrgente = averia.urgencia === 'urgente';
        const tecnicoAsignado = averia.tecnicoAsignado ? 
            tecnicos.find(t => t.id === averia.tecnicoAsignado)?.nombre : 'Sin asignar';
        
        const item = document.createElement('div');
        item.className = `history-item ${esUrgente ? 'urgente' : ''}`;
        
        const estadoClase = averia.estado || 'nueva';
        const estadoTexto = formatearEstado(averia.estado);
        
        item.innerHTML = `
            <div class="history-item-header">
                <span class="history-item-code">${averia.codigoReferencia}</span>
                <span class="history-item-date">${formatearFecha(averia.fecha)}</span>
            </div>
            <div class="history-item-details">
                <div class="history-detail">
                    <span class="history-detail-label">Tipo de equipo</span>
                    <span class="history-detail-value">${averia.tipoEquipo}</span>
                </div>
                <div class="history-detail">
                    <span class="history-detail-label">Técnico asignado</span>
                    <span class="history-detail-value">${tecnicoAsignado}</span>
                </div>
                <div class="history-detail">
                    <span class="history-detail-label">Estado</span>
                    <span class="history-item-status ${estadoClase}">${estadoTexto}</span>
                </div>
                <div class="history-detail">
                    <span class="history-detail-label">Urgencia</span>
                    <span class="history-detail-value ${esUrgente ? 'urgente' : ''}">${esUrgente ? '🔴 Urgente' : 'Normal'}</span>
                </div>
            </div>
            <div class="history-item-description">
                <span class="history-detail-label">Descripción del problema</span>
                <span class="history-detail-value">${averia.descripcion}</span>
            </div>
            ${averia.resolucion ? `
                <div class="history-item-resolution">
                    <span class="history-item-resolution-label">Resolución</span>
                    <span class="history-item-resolution-text">${averia.resolucion}</span>
                </div>
            ` : ''}
        `;
        
        listaHistorial.appendChild(item);
    });
}

// Volver a la búsqueda
function volverABusqueda() {
    document.getElementById('historialCliente').classList.add('hidden');
    document.getElementById('resultadosBusqueda').classList.remove('hidden');
}

// Formatear fecha
function formatearFecha(fecha) {
    const fechaObj = new Date(fecha);
    return fechaObj.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Formatear estado
function formatearEstado(estado) {
    const estados = {
        'nueva': 'Nueva',
        'asignada': 'Asignada',
        'en_curso': 'En Curso',
        'resuelta': 'Resuelta'
    };
    return estados[estado] || estado;
}

// Mostrar mensaje
function mostrarMensaje(mensaje) {
    alert(mensaje);
}

// Cerrar sesión
function cerrarSesion() {
    sessionStorage.removeItem('tecnicoAutenticado');
    window.location.href = 'login.html';
}

// Event listener para búsqueda con Enter
document.addEventListener('DOMContentLoaded', function() {
    if (!verificarAutenticacion()) {
        return;
    }
    
    const buscador = document.getElementById('buscador');
    if (buscador) {
        buscador.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                buscarCliente();
            }
        });
    }
});
