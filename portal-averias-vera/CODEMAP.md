# Mapa del Código - Portal de Averías Climatizaciones Vera

## 📋 Estructura del Proyecto

### 🌐 Archivos Públicos (Clientes)

#### `index.html` - Formulario Público
- **Qué hace**: Página donde los clientes reportan averías
- **Elementos clave**:
  - Formulario con campos: nombre, teléfono, dirección, tipo de equipo, descripción, urgencia
  - Selector de urgencia destacado en rojo arriba del formulario
  - Modal de confirmación cuando se envía el reporte

#### `styles.css` - Estilos del Formulario
- **Qué hace**: Diseño visual del formulario público
- **Elementos clave**:
  - Diseño profesional con gradientes azules/púrpuras
  - Selector de urgencia con animación pulsante en rojo
  - Formulario responsive para móviles

#### `script.js` - Lógica del Formulario
- **Qué hace**: Procesa los datos del formulario y los guarda
- **Funciones principales**:
  - `generarCodigoReferencia()` - Crea código único (ej: AVR-XXXXX-XXXX)
  - Validación de campos requeridos
  - Guardado en `localStorage` del navegador
  - Muestra modal de éxito con código de referencia

---

### 🔐 Archivos de Acceso (Técnicos)

#### `login.html` - Página de Login
- **Qué hace**: Formulario de autenticación para técnicos
- **Elementos clave**:
  - Usuario y contraseña
  - 5 técnicos predefinidos con nombres españoles
  - Redirección al dashboard si login correcto

---

### 📊 Archivos del Tablero (Técnicos)

#### `dashboard.html` - Tablero Kanban
- **Qué hace**: Vista principal para técnicos gestionar averías
- **Elementos clave**:
  - 4 columnas: Nueva, Asignada, En Curso, Resuelta
  - Tarjetas arrastrables entre columnas
  - Botón "📋 Historial" para ver historial de clientes
  - Modal de detalle de avería

#### `dashboard.css` - Estilos del Tablero
- **Qué hace**: Diseño visual del tablero Kanban
- **Elementos clave**:
  - Diseño de columnas con tarjetas
  - Tarjetas urgentes en rojo
  - Insignia de aviso para averías sin asignar >24h
  - Animaciones de drag and drop

#### `dashboard.js` - Lógica del Tablero
- **Qué hace**: Controla todo el funcionamiento del tablero
- **Funciones principales**:
  - `cargarAverias()` - Lee averías del localStorage y las muestra
  - `crearTarjeta()` - Crea tarjeta visual para cada avería
  - `dragStart/dragEnd/drop` - Funciones de arrastrar y soltar
  - `mostrarDetalle()` - Muestra información completa en modal
  - `asignarTecnico()` - Asigna técnico a una avería
  - `tieneMasDe24HorasSinAsignar()` - Verifica si necesita aviso
  - Ordenamiento automático: urgentes arriba de cada columna

---

### 📜 Archivos del Historial

#### `historial.html` - Vista de Historial
- **Qué hace**: Página para buscar y ver historial de clientes
- **Elementos clave**:
  - Buscador por nombre o teléfono
  - Lista de clientes que coinciden
  - Vista detallada con estadísticas
  - Lista cronológica de averías del cliente

#### `historial.css` - Estilos del Historial
- **Qué hace**: Diseño visual de la vista de historial
- **Elementos clave**:
  - Diseño de tarjetas de clientes
  - Estadísticas visuales (total, resueltas, urgentes)
  - Lista de averías con colores según estado

#### `historial.js` - Lógica del Historial
- **Qué hace**: Controla la búsqueda y visualización de historiales
- **Funciones principales**:
  - `buscarCliente()` - Busca por nombre o teléfono
  - `mostrarResultados()` - Muestra lista de clientes encontrados
  - `mostrarHistorialCliente()` - Muestra historial completo
  - Agrupa averías por cliente
  - Ordena por fecha (más recientes primero)

---

### 🧪 Archivos de Prueba

#### `cargar-ejemplos.html` - Cargar Datos de Prueba
- **Qué hace**: Genera averías de ejemplo para demostración
- **Elementos clave**:
  - 8 averías de ejemplo con historial
  - Clientes repetidos para probar historial
  - Averías resueltas con descripción de resolución

---

### 📁 Archivos de Organización

#### `averias.json` - Almacenamiento (placeholder)
- **Qué hace**: Archivo JSON para almacenamiento (no usado actualmente)
- **Nota**: El sistema usa `localStorage` del navegador

#### `README.md` - Documentación
- **Qué hace**: Documentación general del proyecto
- **Contenido**: Instrucciones de uso, credenciales, estructura

#### `REGLAS_PROYECTO.md` - Reglas de Desarrollo
- **Qué hace**: Reglas que debe seguir el desarrollo
- **Reglas clave**:
  - Todo en español
  - No inventar datos reales de clientes
  - Urgentes siempre en rojo
  - Tono profesional

#### `versiones/` - Historial de Versiones
- **Qué hace**: Guarda diferentes versiones del proyecto
- **Contenido**:
  - `v1-formulario-basico` - Solo formulario
  - `v2-con-panel-tecnico` - Formulario + panel básico
  - `v3-con-tecnicos` - Con asignación de técnicos
  - `v4-urgencia-destacada` - Versión actual

---

## 🔄 Viaje de una Avería (Flujo Completo)

### Paso 1: Cliente Reporta Avería
```
Cliente → index.html → script.js
```
1. Cliente llena formulario en `index.html`
2. Al enviar, `script.js`:
   - Valida datos
   - Genera código único (ej: AVR-ABC123-XYZ)
   - Crea objeto de avería con fecha actual
   - Guarda en `localStorage` del navegador
   - Muestra modal de éxito con código

**Datos guardados**:
```javascript
{
  codigoReferencia: "AVR-ABC123-XYZ",
  nombre: "María González",
  telefono: "612345678",
  direccion: "Calle del Sol 45...",
  tipoEquipo: "aire acondicionado",
  descripcion: "El aire no enfría...",
  urgencia: "urgente",
  estado: "nueva",
  tecnicoAsignado: null,
  fecha: "2026-07-25T09:00:00.000Z"
}
```

### Paso 2: Técnico Ve la Avería en el Tablero
```
localStorage → dashboard.js → dashboard.html
```
1. Técnico inicia sesión en `login.html`
2. Redirigido a `dashboard.html`
3. `dashboard.js` ejecuta `cargarAverias()`:
   - Lee todas las averías del `localStorage`
   - Crea tarjetas con `crearTarjeta()`
   - Coloca en columna "Nueva" (estado inicial)
   - Ordena: urgentes arriba en rojo
   - Muestra insignia si >24h sin técnico

### Paso 3: Técnico Asigna la Avería
```
dashboard.html → dashboard.js → localStorage
```
1. Técnico hace clic en tarjeta
2. `mostrarDetalle()` muestra modal completo
3. Técnico selecciona técnico del dropdown
4. `asignarTecnico()` actualiza:
   - Guarda ID del técnico en la avería
   - Actualiza `localStorage`
   - Refresca el tablero
5. Técnico arrastra tarjeta a columna "Asignada"
6. Estado cambia a "asignada"

### Paso 4: Técnico Resuelve la Avería
```
dashboard.html → dashboard.js → localStorage
```
1. Técnico arrastra a "En Curso"
2. Trabaja en la avería
3. Cuando terminado, arrastra a "Resuelta"
4. Estado cambia a "resuelta"
5. (Opcional) Podría añadir campo de resolución

### Paso 5: Ver Historial del Cliente
```
historial.html → historial.js → localStorage
```
1. Técnico hace clic en "📋 Historial"
2. Busca por nombre "María González" o teléfono
3. `historial.js` ejecuta `buscarCliente()`:
   - Busca en todas las averías del `localStorage`
   - Agrupa por cliente
   - Muestra lista de clientes que coinciden
4. Técnico hace clic en cliente
5. `mostrarHistorialCliente()` muestra:
   - Estadísticas: total averías, resueltas, urgentes
   - Lista cronológica de todas las averías
   - Fechas, técnicos asignados, estados
   - Resoluciones de averías completadas

---

## 🗄️ Almacenamiento de Datos

### localStorage (Navegador)
- **Ubicación**: Almacenamiento local del navegador
- **Clave**: `'averias'`
- **Formato**: Array JSON de objetos
- **Ventajas**:
  - Persiste entre sesiones
  - No requiere servidor
  - Rápido y sencillo
- **Limitaciones**:
  - Solo en el mismo navegador
  - Se borra si se limpia el navegador
  - No comparte entre dispositivos

---

## 🔗 Conexiones Entre Archivos

### Flujo de Datos
```
index.html (formulario)
    ↓
script.js (procesa y guarda)
    ↓
localStorage (almacena)
    ↓
dashboard.js (lee y muestra)
    ↓
dashboard.html (tablero visual)
    ↓
historial.js (busca y agrupa)
    ↓
historial.html (historial visual)
```

### Dependencias
- `dashboard.html` depende de `dashboard.css` y `dashboard.js`
- `historial.html` depende de `dashboard.css`, `historial.css`, `dashboard.js` y `historial.js`
- `index.html` depende de `styles.css` y `script.js`
- `login.html` es independiente (solo HTML + CSS inline)

---

## 🎯 Puntos Clave del Sistema

1. **Centralización de datos**: Todo está en `localStorage` con clave `'averias'`
2. **Códigos únicos**: Cada avería tiene un código irrepetible
3. **Estados**: 4 estados posibles (nueva, asignada, en_curso, resuelta)
4. **Urgencia**: 2 niveles (normal, urgente) - urgentes siempre en rojo
5. **Técnicos**: 5 técnicos predefinidos con nombres españoles
6. **Historial**: Se puede ver todo el historial de un cliente
7. **Ordenamiento**: Urgentes siempre arriba de cada columna
8. **Avisos**: Insignia para averías sin asignar >24h

---

## 📊 Resumen Visual

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENTE                                   │
│  index.html → script.js → localStorage                      │
│  (Reporta avería)    (Guarda datos)  (Almacena)            │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                  TÉCNICO (Dashboard)                         │
│  dashboard.html ← dashboard.js ← localStorage                │
│  (Ve tablero)      (Lee datos)    (Obtiene averías)        │
│                                                             │
│  - Ve averías en columnas                                   │
│  - Asigna técnicos                                          │
│  - Mueve entre estados                                      │
│  - Ve detalles                                              │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│               TÉCNICO (Historial)                            │
│  historial.html ← historial.js ← localStorage               │
│  (Busca cliente)   (Agrupa datos)  (Filtra averías)         │
│                                                             │
│  - Busca por nombre/teléfono                                │
│  - Ve historial completo                                    │
│  - Estadísticas del cliente                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Cómo Funciona el Sistema en Práctica

1. **Cliente reporta**: Llena formulario → se guarda en localStorage
2. **Técnico entra**: Login → ve todas las averías en tablero
3. **Técnico gestiona**: Asigna técnico → mueve entre columnas → resuelve
4. **Técnico consulta**: Busca cliente → ve todo su historial

Todo el sistema funciona sin servidor, usando el almacenamiento local del navegador para persistir los datos entre sesiones.
