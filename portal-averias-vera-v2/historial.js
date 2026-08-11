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
        { id: 'tecnico5', nombre: 'Francisco Ruiz Pérez' },
        { id: 'tecnico6', nombre: 'Carlos López Jiménez' },
        { id: 'tecnico7', nombre: 'David Moreno Castro' },
        { id: 'tecnico8', nombre: 'Pedro Santana Torres' }
    ];
    
    averias.forEach(averia => {
        const esUrgente = averia.urgencia === 'urgente';
        const tecnicoAsignado = averia.tecnicoAsignado ? 
            tecnicos.find(t => t.id === averia.tecnicoAsignado)?.nombre : 'Sin asignar';
        
        const item = document.createElement('div');
        item.className = `history-item ${esUrgente ? 'urgente' : ''}`;
        
        const estadoClase = averia.estado || 'nueva';
        const estadoTexto = formatearEstado(averia.estado);
        
        // Generar HTML de fotos si existen
        let fotosHtml = '';
        if (averia.fotos && averia.fotos.length > 0) {
            fotosHtml = `
                <div class="history-item-fotos">
                    <span class="history-detail-label">Fotos adjuntas:</span>
                    <div class="history-fotos-miniaturas">
                        ${averia.fotos.map((foto, index) => 
                            `<img src="${foto}" class="history-foto-miniatura" onclick="verFotoEnLightbox('${foto}', ${index}, ${JSON.stringify(averia.fotos).replace(/"/g, '&quot;')})">`
                        ).join('')}
                    </div>
                </div>
            `;
        }
        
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
            ${fotosHtml}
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

// Lightbox para ver fotos
let lightboxActual = null;

function verFotoEnLightbox(fotoSrc, index, todasLasFotos) {
    // Eliminar lightbox anterior si existe
    if (lightboxActual) {
        lightboxActual.remove();
    }
    
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <button class="lightbox-close" onclick="cerrarLightbox()">×</button>
        <button class="lightbox-nav lightbox-prev" onclick="navegarFoto(-1)">❮</button>
        <img src="${fotoSrc}" class="lightbox-img" id="lightboxImg">
        <button class="lightbox-nav lightbox-next" onclick="navegarFoto(1)">❯</button>
        <div class="lightbox-counter">${index + 1} / ${todasLasFotos.length}</div>
    `;
    
    // Guardar referencia a las fotos y índice actual
    lightbox.dataset.fotos = JSON.stringify(todasLasFotos);
    lightbox.dataset.index = index;
    
    document.body.appendChild(lightbox);
    lightboxActual = lightbox;
    
    // Cerrar con tecla Escape
    lightbox.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cerrarLightbox();
        if (e.key === 'ArrowLeft') navegarFoto(-1);
        if (e.key === 'ArrowRight') navegarFoto(1);
    });
    
    // Cerrar al hacer click fuera de la imagen
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) cerrarLightbox();
    });
}

function cerrarLightbox() {
    if (lightboxActual) {
        lightboxActual.remove();
        lightboxActual = null;
    }
}

function navegarFoto(direccion) {
    if (!lightboxActual) return;
    
    const fotos = JSON.parse(lightboxActual.dataset.fotos);
    let index = parseInt(lightboxActual.dataset.index);
    
    index = index + direccion;
    if (index < 0) index = fotos.length - 1;
    if (index >= fotos.length) index = 0;
    
    lightboxActual.dataset.index = index;
    document.getElementById('lightboxImg').src = fotos[index];
    document.querySelector('.lightbox-counter').textContent = `${index + 1} / ${fotos.length}`;
}

// Exportar a PDF
function exportarPDF() {
    // Guardar el cliente actual en sessionStorage para usarlo en la vista de impresión
    const nombreCliente = document.getElementById('nombreCliente').textContent;
    const infoCliente = document.getElementById('infoCliente').textContent;
    const totalAverias = document.getElementById('totalAverias').textContent;
    const averiasResueltas = document.getElementById('averiasResueltas').textContent;
    const averiasUrgentes = document.getElementById('averiasUrgentes').textContent;
    
    // Obtener las averías del historial actual
    const averias = [];
    const items = document.querySelectorAll('.history-item');
    items.forEach(item => {
        const codigo = item.querySelector('.history-item-code').textContent;
        const fecha = item.querySelector('.history-item-date').textContent;
        const tipo = item.querySelectorAll('.history-detail-value')[0].textContent;
        const tecnico = item.querySelectorAll('.history-detail-value')[1].textContent;
        const estado = item.querySelector('.history-item-status').textContent;
        const urgencia = item.querySelectorAll('.history-detail-value')[3].textContent;
        const descripcion = item.querySelector('.history-item-description .history-detail-value').textContent;
        const resolucionElement = item.querySelector('.history-item-resolution-text');
        const resolucion = resolucionElement ? resolucionElement.textContent : '';
        
        averias.push({
            codigo,
            fecha,
            tipo,
            tecnico,
            estado,
            urgencia,
            descripcion,
            resolucion
        });
    });
    
    // Crear ventana de impresión
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Historial de Averías - ${nombreCliente}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 20px;
                    color: #333;
                }
                .header {
                    text-align: center;
                    border-bottom: 3px solid #1e3c72;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .header h1 {
                    color: #1e3c72;
                    margin: 0 0 10px 0;
                    font-size: 24px;
                }
                .header p {
                    margin: 5px 0;
                    color: #666;
                }
                .client-info {
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }
                .client-info h2 {
                    margin: 0 0 10px 0;
                    color: #1e3c72;
                }
                .client-info p {
                    margin: 5px 0;
                }
                .stats {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .stat {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 8px;
                    text-align: center;
                    flex: 1;
                }
                .stat-number {
                    font-size: 28px;
                    font-weight: bold;
                    display: block;
                }
                .stat-label {
                    font-size: 14px;
                }
                .averias-list {
                    margin-top: 30px;
                }
                .averias-list h3 {
                    color: #1e3c72;
                    border-bottom: 2px solid #e0e0e0;
                    padding-bottom: 10px;
                }
                .averia-item {
                    background: #f8f9fa;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 15px;
                    page-break-inside: avoid;
                }
                .averia-item.urgente {
                    border-left: 4px solid #e74c3c;
                    background: #fff5f5;
                }
                .averia-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 10px;
                    font-weight: bold;
                    color: #1e3c72;
                }
                .averia-details {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 10px;
                    margin-bottom: 10px;
                }
                .detail-label {
                    font-size: 12px;
                    color: #666;
                }
                .detail-value {
                    font-weight: 500;
                }
                .averia-description {
                    margin: 10px 0;
                    padding: 10px;
                    background: white;
                    border-radius: 5px;
                }
                .averia-resolution {
                    margin-top: 10px;
                    padding: 10px;
                    background: #d4edda;
                    border-left: 3px solid #27ae60;
                    border-radius: 5px;
                }
                .footer {
                    margin-top: 40px;
                    text-align: center;
                    color: #666;
                    font-size: 12px;
                    border-top: 1px solid #e0e0e0;
                    padding-top: 20px;
                }
                @media print {
                    body { margin: 0; }
                    .averia-item { page-break-inside: avoid; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Climatizaciones Vera</h1>
                <p>Servicio Técnico de Climatización</p>
                <p>Teléfono: 900123456 | Email: averias@climatizacionesvera.es</p>
            </div>
            
            <div class="client-info">
                <h2>${nombreCliente}</h2>
                <p>${infoCliente}</p>
            </div>
            
            <div class="stats">
                <div class="stat">
                    <span class="stat-number">${totalAverias}</span>
                    <span class="stat-label">Total Averías</span>
                </div>
                <div class="stat">
                    <span class="stat-number">${averiasResueltas}</span>
                    <span class="stat-label">Resueltas</span>
                </div>
                <div class="stat">
                    <span class="stat-number">${averiasUrgentes}</span>
                    <span class="stat-label">Urgentes</span>
                </div>
            </div>
            
            <div class="averias-list">
                <h3>Historial de Averías</h3>
                ${averias.map(averia => `
                    <div class="averia-item ${averia.urgencia.includes('Urgente') ? 'urgente' : ''}">
                        <div class="averia-header">
                            <span>${averia.codigo}</span>
                            <span>${averia.fecha}</span>
                        </div>
                        <div class="averia-details">
                            <div>
                                <span class="detail-label">Tipo de equipo:</span>
                                <span class="detail-value">${averia.tipo}</span>
                            </div>
                            <div>
                                <span class="detail-label">Técnico:</span>
                                <span class="detail-value">${averia.tecnico}</span>
                            </div>
                            <div>
                                <span class="detail-label">Estado:</span>
                                <span class="detail-value">${averia.estado}</span>
                            </div>
                            <div>
                                <span class="detail-label">Urgencia:</span>
                                <span class="detail-value">${averia.urgencia}</span>
                            </div>
                        </div>
                        <div class="averia-description">
                            <span class="detail-label">Descripción:</span><br>
                            <span class="detail-value">${averia.descripcion}</span>
                        </div>
                        ${averia.resolucion ? `
                            <div class="averia-resolution">
                                <span class="detail-label">Resolución:</span><br>
                                <span class="detail-value">${averia.resolucion}</span>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
            
            <div class="footer">
                <p>Documento generado el ${new Date().toLocaleDateString('es-ES')} | Climatizaciones Vera</p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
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
