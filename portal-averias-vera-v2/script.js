// Generar código de referencia único
function generarCodigoReferencia() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `AVR-${timestamp}-${random}`;
}

// Almacenamiento temporal de fotos
let fotosSeleccionadas = [];

// Previsualizar fotos seleccionadas
function previsualizarFotos(event) {
    const archivos = event.target.files;
    const previewContainer = document.getElementById('previewFotos');
    
    // Validar máximo 3 fotos
    if (fotosSeleccionadas.length + archivos.length > 3) {
        alert('Solo puede adjuntar máximo 3 fotos');
        event.target.value = '';
        return;
    }
    
    // Procesar cada archivo
    Array.from(archivos).forEach(archivo => {
        // Validar que sea una imagen
        if (!archivo.type.startsWith('image/')) {
            alert('Solo se permiten archivos de imagen');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const fotoBase64 = e.target.result;
            const index = fotosSeleccionadas.length;
            fotosSeleccionadas.push(fotoBase64);
            
            // Crear elemento de previsualización
            const container = document.createElement('div');
            container.className = 'preview-foto-container';
            
            const img = document.createElement('img');
            img.src = fotoBase64;
            img.className = 'preview-foto';
            img.onclick = () => verFotoCompleta(fotoBase64);
            
            const btnRemove = document.createElement('button');
            btnRemove.className = 'btn-remove-foto';
            btnRemove.innerHTML = '×';
            btnRemove.onclick = () => removerFoto(index, container);
            
            container.appendChild(img);
            container.appendChild(btnRemove);
            previewContainer.appendChild(container);
            
            // Actualizar índices después de añadir
            actualizarIndicesBotones();
        };
        reader.readAsDataURL(archivo);
    });
}

// Remover foto seleccionada
function removerFoto(index, container) {
    fotosSeleccionadas.splice(index, 1);
    container.remove();
    // Actualizar índices de los botones restantes
    actualizarIndicesBotones();
}

// Actualizar índices de botones de eliminar
function actualizarIndicesBotones() {
    const containers = document.querySelectorAll('.preview-foto-container');
    containers.forEach((container, index) => {
        const btn = container.querySelector('.btn-remove-foto');
        btn.onclick = () => removerFoto(index, container);
    });
}

// Ver foto a tamaño completo
function verFotoCompleta(src) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.src = src;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
    `;
    
    modal.appendChild(img);
    modal.onclick = () => modal.remove();
    document.body.appendChild(modal);
}

// Validar teléfono español
function validarTelefono(telefono) {
    const telefonoLimpio = telefono.replace(/\s/g, '');
    return /^[0-9]{9}$/.test(telefonoLimpio);
}

// Guardar avería en localStorage
function guardarAveria(datos) {
    const averias = JSON.parse(localStorage.getItem('averias') || '[]');
    const codigoReferencia = generarCodigoReferencia();
    
    const nuevaAveria = {
        ...datos,
        codigoReferencia: codigoReferencia,
        fecha: new Date().toISOString(),
        estado: 'nueva',
        tecnicoAsignado: null
    };
    
    averias.push(nuevaAveria);
    localStorage.setItem('averias', JSON.stringify(averias));
    
    return codigoReferencia;
}

// Mostrar modal de éxito
function mostrarModal(codigoReferencia) {
    const modal = document.getElementById('mensajeExito');
    const codigoSpan = document.getElementById('codigoReferencia');
    codigoSpan.textContent = codigoReferencia;
    modal.classList.remove('hidden');
}

// Cerrar modal
function cerrarModal() {
    const modal = document.getElementById('mensajeExito');
    modal.classList.add('hidden');
    
    // Resetear formulario
    document.getElementById('formularioAveria').reset();
}

// Manejar envío del formulario
document.getElementById('formularioAveria').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const tipoEquipo = document.getElementById('tipoEquipo').value;
    const descripcion = document.getElementById('descripcion').value.trim();
    const urgencia = document.querySelector('input[name="urgencia"]:checked').value;
    
    // Validaciones
    if (!nombre || nombre.length < 2) {
        alert('Por favor, introduzca un nombre válido');
        return;
    }
    
    if (!validarTelefono(telefono)) {
        alert('Por favor, introduzca un teléfono válido de 9 dígitos');
        return;
    }

    if (!email || !email.includes('@') || !email.includes('.')) {
        alert('Por favor, introduzca un correo electrónico válido');
        return;
    }
    
    if (!direccion || direccion.length < 5) {
        alert('Por favor, introduzca una dirección válida');
        return;
    }
    
    if (!tipoEquipo) {
        alert('Por favor, seleccione el tipo de equipo');
        return;
    }
    
    if (!descripcion || descripcion.length < 10) {
        alert('Por favor, describa el problema con más detalle (mínimo 10 caracteres)');
        return;
    }
    
    if (!urgencia) {
        alert('Por favor, seleccione el nivel de urgencia');
        return;
    }
    
    // Crear objeto con los datos
    const datosAveria = {
        nombre: nombre,
        telefono: telefono,
        email: email,
        direccion: direccion,
        tipoEquipo: tipoEquipo,
        descripcion: descripcion,
        urgencia: urgencia,
        fotos: fotosSeleccionadas
    };
    
    // Guardar avería
    const codigoReferencia = guardarAveria(datosAveria);
    
    // Limpiar fotos seleccionadas y previsualización
    fotosSeleccionadas = [];
    document.getElementById('previewFotos').innerHTML = '';
    document.getElementById('fotos').value = '';
    
    // Mostrar mensaje de éxito
    mostrarModal(codigoReferencia);
    
    // En un entorno real, aquí se enviaría el formulario al servidor
    console.log('Avería guardada:', datosAveria);
    console.log('Código de referencia:', codigoReferencia);
});

// Validación en tiempo real del teléfono
document.getElementById('telefono').addEventListener('input', function(e) {
    // Solo permitir números
    this.value = this.value.replace(/[^0-9]/g, '');
    
    // Limitar a 9 dígitos
    if (this.value.length > 9) {
        this.value = this.value.slice(0, 9);
    }
});

// Validación en tiempo real del nombre (solo letras y espacios)
document.getElementById('nombre').addEventListener('input', function(e) {
    // Permitir letras, espacios y caracteres acentuados
    this.value = this.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
});
