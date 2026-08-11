// Verificar autenticación
function verificarAutenticacion() {
    const tecnicoAutenticado = sessionStorage.getItem('tecnicoAutenticado');
    if (!tecnicoAutenticado) {
        window.location.href = 'login.html';
        return false;
    }
    return tecnicoAutenticado;
}

// Cerrar sesión
function cerrarSesion() {
    sessionStorage.removeItem('tecnicoAutenticado');
    sessionStorage.removeItem('tecnicoNombre');
    window.location.href = 'login.html';
}

// Formatear fecha
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Técnicos disponibles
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

// Obtener averías del localStorage
function obtenerAverias() {
    const averias = localStorage.getItem('averias');
    return averias ? JSON.parse(averias) : [];
}

// Guardar averías en localStorage
function guardarAverias(averias) {
    localStorage.setItem('averias', JSON.stringify(averias));
}

// Verificar si una avería tiene más de 24 horas sin asignar
function tieneMasDe24HorasSinAsignar(averia) {
    if (averia.tecnicoAsignado) return false;
    const fechaCreacion = new Date(averia.fecha);
    const ahora = new Date();
    const horasDiferencia = (ahora - fechaCreacion) / (1000 * 60 * 60);
    return horasDiferencia > 24;
}

// Crear tarjeta HTML
function crearTarjeta(averia) {
    const card = document.createElement('div');
    card.className = `card ${averia.urgencia === 'urgente' ? 'urgente' : ''}`;
    card.draggable = true;
    card.dataset.id = averia.codigoReferencia;
    
    const esUrgente = averia.urgencia === 'urgente';
    const aviso24h = tieneMasDe24HorasSinAsignar(averia);
    const tecnicoAsignado = averia.tecnicoAsignado ? tecnicos.find(t => t.id === averia.tecnicoAsignado)?.nombre : 'Sin asignar';
    const tieneFotos = averia.fotos && averia.fotos.length > 0;
    
    // Generar miniaturas de fotos (máximo 2 visibles)
    let miniaturasHtml = '';
    if (tieneFotos) {
        const fotosMostrar = averia.fotos.slice(0, 2);
        miniaturasHtml = '<div class="card-fotos">';
        fotosMostrar.forEach((foto, index) => {
            miniaturasHtml += `<img src="${foto}" class="card-foto-miniatura" onclick="event.stopPropagation(); verFotoEnLightbox('${foto}', ${index}, ${JSON.stringify(averia.fotos).replace(/"/g, '&quot;')})">`;
        });
        if (averia.fotos.length > 2) {
            miniaturasHtml += `<span class="card-fotos-mas">+${averia.fotos.length - 2}</span>`;
        }
        miniaturasHtml += '</div>';
    }
    
    card.innerHTML = `
        <div class="card-header">
            <span class="card-code">${averia.codigoReferencia}</span>
            <span class="card-date">${formatearFecha(averia.fecha)}</span>
        </div>
        ${aviso24h ? '<div class="aviso-24h">⚠️ +24h sin asignar</div>' : ''}
        <div class="card-cliente">${averia.nombre}</div>
        <div class="card-equipo">${averia.tipoEquipo}</div>
        <div class="card-tecnico">Técnico: ${tecnicoAsignado}</div>
        ${miniaturasHtml}
        <div class="card-footer">
            <span class="urgencia-badge">${esUrgente ? 'Urgente' : 'Normal'}</span>
        </div>
        <div class="card-preview">${averia.descripcion}</div>
    `;
    
    // Evento de click para ver detalle
    card.addEventListener('click', () => mostrarDetalle(averia));
    
    // Eventos de drag and drop
    card.addEventListener('dragstart', dragStart);
    card.addEventListener('dragend', dragEnd);
    
    return card;
}

// Cargar averías en el tablero
function cargarAverias() {
    const averias = obtenerAverias();
    
    // Limpiar columnas
    const columnas = {
        nueva: document.getElementById('column-nueva'),
        asignada: document.getElementById('column-asignada'),
        en_curso: document.getElementById('column-en_curso'),
        resuelta: document.getElementById('column-resuelta')
    };
    
    Object.values(columnas).forEach(col => col.innerHTML = '');
    
    // Contadores
    const contadores = {
        nueva: 0,
        asignada: 0,
        en_curso: 0,
        resuelta: 0
    };
    
    // Agrupar averías por estado
    const averiasPorEstado = {
        nueva: [],
        asignada: [],
        en_curso: [],
        resuelta: []
    };
    
    averias.forEach(averia => {
        const estado = averia.estado || 'nueva';
        if (averiasPorEstado[estado]) {
            averiasPorEstado[estado].push(averia);
        }
    });
    
    // Ordenar averías en cada columna: urgentes primero
    Object.keys(averiasPorEstado).forEach(estado => {
        averiasPorEstado[estado].sort((a, b) => {
            if (a.urgencia === 'urgente' && b.urgencia !== 'urgente') return -1;
            if (a.urgencia !== 'urgente' && b.urgencia === 'urgente') return 1;
            return 0;
        });
        
        // Añadir tarjetas a la columna
        averiasPorEstado[estado].forEach(averia => {
            columnas[estado].appendChild(crearTarjeta(averia));
            contadores[estado]++;
        });
    });
    
    // Actualizar contadores
    Object.keys(contadores).forEach(estado => {
        document.getElementById(`count-${estado}`).textContent = contadores[estado];
    });
}

// Mostrar detalle de avería
function mostrarDetalle(averia) {
    const modal = document.getElementById('modalDetalle');
    const modalBody = document.getElementById('modalBody');
    
    const esUrgente = averia.urgencia === 'urgente';
    const tecnicoAsignado = averia.tecnicoAsignado || '';
    const tieneFotos = averia.fotos && averia.fotos.length > 0;
    
    // Generar opciones del selector de técnicos
    const opcionesTecnicos = tecnicos.map(t => 
        `<option value="${t.id}" ${t.id === tecnicoAsignado ? 'selected' : ''}>${t.nombre}</option>`
    ).join('');
    
    // Generar HTML de fotos
    let fotosHtml = '';
    if (tieneFotos) {
        fotosHtml = `
            <div class="detail-row">
                <div class="detail-label">Fotos adjuntas</div>
                <div class="detail-value">
                    <div class="detalle-fotos">
                        ${averia.fotos.map((foto, index) => 
                            `<img src="${foto}" class="detalle-foto" onclick="verFotoEnLightbox('${foto}', ${index}, ${JSON.stringify(averia.fotos).replace(/"/g, '&quot;')})">`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    modalBody.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">Código de referencia</div>
            <div class="detail-value detail-code">${averia.codigoReferencia}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Fecha de reporte</div>
            <div class="detail-value">${formatearFecha(averia.fecha)}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Estado actual</div>
            <div class="detail-value">${formatearEstado(averia.estado)}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Técnico asignado</div>
            <div class="detail-value">
                <select id="tecnicoAsignado" class="tecnico-select" onchange="asignarTecnico('${averia.codigoReferencia}', this.value)">
                    <option value="">Sin asignar</option>
                    ${opcionesTecnicos}
                </select>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Nombre del cliente</div>
            <div class="detail-value">${averia.nombre}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Teléfono</div>
            <div class="detail-value"><a href="tel:${averia.telefono}">${averia.telefono}</a></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Email</div>
            <div class="detail-value"><a href="mailto:${averia.email}">${averia.email}</a></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Dirección</div>
            <div class="detail-value">${averia.direccion}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Tipo de equipo</div>
            <div class="detail-value">${averia.tipoEquipo}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Urgencia</div>
            <div class="detail-value ${esUrgente ? 'urgente' : 'normal'}">${esUrgente ? 'URGENTE' : 'Normal'}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Descripción del problema</div>
            <div class="detail-value">${averia.descripcion}</div>
        </div>
        ${fotosHtml}
    `;
    
    modal.classList.remove('hidden');
}

// Formatear estado para mostrar
function formatearEstado(estado) {
    const estados = {
        'nueva': 'Nueva',
        'asignada': 'Asignada',
        'en_curso': 'En Curso',
        'resuelta': 'Resuelta'
    };
    return estados[estado] || estado;
}

// Asignar técnico a una avería
function asignarTecnico(codigoReferencia, tecnicoId) {
    const averias = obtenerAverias();
    const averiaIndex = averias.findIndex(a => a.codigoReferencia === codigoReferencia);
    
    if (averiaIndex !== -1) {
        averias[averiaIndex].tecnicoAsignado = tecnicoId || null;
        guardarAverias(averias);
        cargarAverias();
    }
}

// Cerrar modal
function cerrarModal() {
    const modal = document.getElementById('modalDetalle');
    modal.classList.add('hidden');
}

// Drag and Drop
let draggedCard = null;

function dragStart(e) {
    draggedCard = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', this.dataset.id);
}

function dragEnd(e) {
    this.classList.remove('dragging');
    draggedCard = null;
    
    // Remover estilos de drag-over de todas las columnas
    document.querySelectorAll('.column-content').forEach(col => {
        col.classList.remove('drag-over');
    });
}

function allowDrop(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    const columnContent = e.target.closest('.column-content');
    if (columnContent) {
        columnContent.classList.add('drag-over');
    }
}

function drop(e) {
    e.preventDefault();
    
    const columnContent = e.target.closest('.column-content');
    if (!columnContent || !draggedCard) return;
    
    // Remover estilos de drag-over
    document.querySelectorAll('.column-content').forEach(col => {
        col.classList.remove('drag-over');
    });
    
    // Obtener el nuevo estado
    const nuevaColumna = columnContent.closest('.column');
    const nuevoEstado = nuevaColumna.dataset.status;
    
    // Obtener el código de la avería
    const codigoReferencia = e.dataTransfer.getData('text/plain');
    
    // Actualizar el estado en localStorage
    const averias = obtenerAverias();
    const averiaIndex = averias.findIndex(a => a.codigoReferencia === codigoReferencia);
    
    if (averiaIndex !== -1) {
        averias[averiaIndex].estado = nuevoEstado;
        guardarAverias(averias);
        
        // Mover la tarjeta visualmente
        columnContent.appendChild(draggedCard);
        
        // Actualizar contadores
        cargarAverias();
    }
}

// Event listeners para drag-over y drag-leave
document.querySelectorAll('.column-content').forEach(column => {
    column.addEventListener('dragover', allowDrop);
    column.addEventListener('dragleave', (e) => {
        if (!e.target.closest('.column-content').contains(e.relatedTarget)) {
            column.classList.remove('drag-over');
        }
    });
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    const tecnico = verificarAutenticacion();
    if (tecnico) {
        const tecnicoNombre = sessionStorage.getItem('tecnicoNombre') || tecnico;
        document.getElementById('tecnicoNombre').textContent = tecnicoNombre;
        cargarAverias();
    }
});

// Cerrar modal con tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cerrarModal();
    }
});

// Cerrar modal al hacer clic fuera
document.getElementById('modalDetalle').addEventListener('click', (e) => {
    if (e.target.id === 'modalDetalle') {
        cerrarModal();
    }
});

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
