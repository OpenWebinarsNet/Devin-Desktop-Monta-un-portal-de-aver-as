// Script para añadir datos de prueba al historial
// Ejecutar este script en la consola del navegador después de cargar historial.html

function añadirDatosPrueba() {
    // Crear averías de prueba con fotos
    const averiasPrueba = [
        {
            codigoReferencia: 'AVR-TEST1-ABCD',
            fecha: new Date(Date.now() - 86400000 * 2).toISOString(), // Hace 2 días
            nombre: 'Juan García López',
            telefono: '600123456',
            email: 'juan.garcia@ejemplo.com',
            direccion: 'Calle Mayor 25, 2ºA, 28001 Madrid',
            tipoEquipo: 'aire acondicionado',
            descripcion: 'Unidad exterior no enciende, muestra error E01',
            urgencia: 'urgente',
            estado: 'resuelta',
            tecnicoAsignado: 'tecnico1',
            resolucion: 'Sustituido capacitor de arranque. Unidad funciona correctamente.',
            fotos: [
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2YzZTNlNyIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyI+Rm90byAxPC90ZXh0Pjwvc3ZnPg==',
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2U5ZWNlYiIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyI+Rm90byAyPC90ZXh0Pjwvc3ZnPg=='
            ]
        },
        {
            codigoReferencia: 'AVR-TEST2-EFGH',
            fecha: new Date(Date.now() - 86400000 * 5).toISOString(), // Hace 5 días
            nombre: 'Juan García López',
            telefono: '600123456',
            email: 'juan.garcia@ejemplo.com',
            direccion: 'Calle Mayor 25, 2ºA, 28001 Madrid',
            tipoEquipo: 'calefaccion',
            descripcion: 'Caldera no produce suficiente calor',
            urgencia: 'normal',
            estado: 'resuelta',
            tecnicoAsignado: 'tecnico2',
            resolucion: 'Limpieza de intercambiador y ajuste de presión. Sistema operativo.',
            fotos: [
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Q0ZWRkYSIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyI+Rm90byAzPC90ZXh0Pjwvc3ZnPg=='
            ]
        },
        {
            codigoReferencia: 'AVR-TEST3-IJKL',
            fecha: new Date(Date.now() - 86400000 * 10).toISOString(), // Hace 10 días
            nombre: 'Juan García López',
            telefono: '600123456',
            email: 'juan.garcia@ejemplo.com',
            direccion: 'Calle Mayor 25, 2ºA, 28001 Madrid',
            tipoEquipo: 'ventilación',
            descripcion: 'Sistema de ventilación ruidoso',
            urgencia: 'normal',
            estado: 'resuelta',
            tecnicoAsignado: 'tecnico3',
            resolucion: 'Ajuste de velocidad del ventilador y lubricación de rodamientos.',
            fotos: [
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmZjNjZCIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyI+Rm90byA0PC90ZXh0Pjwvc3ZnPg==',
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2NjZTVmZiIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyI+Rm90byA1PC90ZXh0Pjwvc3ZnPg==',
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2U3ZTNlNyIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyI+Rm90byA2PC90ZXh0Pjwvc3ZnPg=='
            ]
        }
    ];
    
    // Obtener averías existentes
    const averiasExistentes = JSON.parse(localStorage.getItem('averias') || '[]');
    
    // Añadir averías de prueba
    const averiasActualizadas = [...averiasExistentes, ...averiasPrueba];
    
    // Guardar en localStorage
    localStorage.setItem('averias', JSON.stringify(averiasActualizadas));
    
    console.log('✅ Datos de prueba añadidos al historial');
    console.log('📋 Cliente de prueba: Juan García López (600123456)');
    console.log('🔍 Busca "Juan" o "600123456" en el historial para ver las averías con fotos');
    
    return averiasPrueba;
}

// Ejecutar la función console.log('Ejecuta añadirDatosPrueba() para añadir datos de prueba al historial');
