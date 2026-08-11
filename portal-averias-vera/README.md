# Portal de Averías - Climatizaciones Vera

Sistema de reporte de averías para Climatizaciones Vera, empresa española de climatización con 5 técnicos especializados en aire acondicionado y calefacción.

## Características Actuales

### Formulario Público de Reporte de Averías
- Campos del formulario:
  - Nombre del cliente (requerido)
  - Teléfono (requerido, 9 dígitos)
  - Dirección (requerido)
  - Tipo de equipo (requerido): Aire acondicionado, Calefacción, Ventilación
  - Descripción del problema (requerido, mínimo 10 caracteres)
  - Urgencia (requerido): Normal o Urgente

### Panel Interno para Técnicos
- Sistema de login para los 5 técnicos
- Tablero Kanban con 4 columnas: Nueva, Asignada, En Curso, Resuelta
- Visualización de averías como tarjetas interactivas
- Funcionalidad drag and drop para mover tarjetas entre columnas
- Modal de detalle con información completa de cada avería
- Actualización automática del estado al mover tarjetas
- Contadores de averías por columna
- Indicadores visuales de urgencia (rojo para urgentes)

### Funcionalidades
- Validación en tiempo real de campos
- Validación de formato de teléfono español
- Generación automática de código de referencia único
- Almacenamiento local de averías (localStorage)
- Interfaz responsive adaptada a móviles
- Sincronización automática entre formulario y tablero
- Modal de confirmación con código de referencia

## Cómo Usar

### Para Clientes (Reportar Avería)
1. Abra `index.html` en un navegador web
2. Complete el formulario con los datos de la avería
3. Haga clic en "Enviar Reporte"
4. Anote el código de referencia generado para seguimiento

### Para Técnicos (Gestionar Averías)
1. Abra `login.html` en un navegador web
2. Introduzca sus credenciales (ver sección Credenciales)
3. Acceda al tablero Kanban
4. Arrastre las tarjetas entre columnas para actualizar el estado
5. Haga clic en cualquier tarjeta para ver el detalle completo
6. Use el botón "Actualizar" para recargar las averías

## Credenciales de Técnicos

El sistema tiene 5 cuentas de técnico preconfiguradas:

- **Usuario:** tecnico1 | **Contraseña:** vera123
- **Usuario:** tecnico2 | **Contraseña:** vera123
- **Usuario:** tecnico3 | **Contraseña:** vera123
- **Usuario:** tecnico4 | **Contraseña:** vera123
- **Usuario:** tecnico5 | **Contraseña:** vera123

## Estructura de Archivos

- `index.html` - Página principal con el formulario público
- `styles.css` - Estilos del formulario público
- `script.js` - Lógica del formulario y validaciones
- `login.html` - Página de login para técnicos
- `dashboard.html` - Tablero Kanban para gestión de averías
- `dashboard.css` - Estilos del tablero Kanban
- `dashboard.js` - Lógica del tablero y drag and drop
- `averias.json` - Archivo de almacenamiento (inicialmente vacío)
- `README.md` - Documentación del proyecto

## Tecnologías Utilizadas

- HTML5
- CSS3 (con gradientes y animaciones)
- JavaScript (ES6+)
- LocalStorage para almacenamiento local

## Próximas Funcionalidades (Plan Futuro)

- Panel de administración para técnicos
- Sistema de login para los 5 técnicos
- Dashboard de gestión de averías
- Sistema de notificaciones para averías urgentes
- Página de seguimiento para clientes
- Sistema de valoración del servicio

## Contacto

Climatizaciones Vera
Teléfono: 900123456
Email: averias@climatizacionesvera.es
