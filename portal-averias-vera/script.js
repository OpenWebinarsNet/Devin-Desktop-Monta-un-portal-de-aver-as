// Generar código de referencia único
function generarCodigoReferencia() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `AVR-${timestamp}-${random}`;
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
        direccion: direccion,
        tipoEquipo: tipoEquipo,
        descripcion: descripcion,
        urgencia: urgencia
    };
    
    // Guardar avería
    const codigoReferencia = guardarAveria(datosAveria);
    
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
