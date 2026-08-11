# Reglas del Proyecto - Portal de Averías Climatizaciones Vera

## Reglas para Todas las Conversaciones

Estas reglas deben aplicarse en **todas las conversaciones** con el asistente de desarrollo, sin excepción:

### Idioma
- **Todo el contenido visible debe estar en español**: Interfaz de usuario, mensajes, documentación, ejemplos y cualquier texto que el usuario vea.
- **Respuestas del asistente**: Todas las respuestas y explicaciones deben ser en español.
- **No se permite contenido en otros idiomas** salvo términos técnicos indispensables en inglés.

### Datos de Clientes
- **Nunca inventar datos de clientes reales**: No utilizar nombres, teléfonos, direcciones o cualquier información personal de clientes reales.
- **Datos de ejemplo**: Si se necesitan datos de prueba, usar solo datos genéricos y ficticios (ej: "Juan García López", "María Rodríguez Martínez", "600123456").
- **Privacidad absoluta**: No incluir información personal real en ningún contexto.

### Visualización de Urgencia
- **Averías urgentes siempre en rojo**: Cualquier avería marcada como "urgente" debe mostrarse visualmente en color rojo en todos los contextos.
- **Prioridad visual**: Las averías urgentes deben aparecer siempre encima de las normales en listados y tableros.
- **Consistencia**: El color rojo para urgencia debe mantenerse en tarjetas, badges, etiquetas y cualquier visualización.

### Tono Profesional
- **Lenguaje profesional**: Todos los textos deben mantener un tono formal y apropiado para una empresa de servicios técnicos.
- **Evitar coloquialismos**: No usar lenguaje informal, jerga o expresiones coloquiales.
- **Claridad y precisión**: Los mensajes deben ser claros, directos y sin ambigüedades.
- **Cortesía**: Mantener un tono respetuoso y profesional en todas las comunicaciones.

## Reglas Generales para el Desarrollo

### Idioma y Localización
- **Todo el contenido debe estar en español**: Interfaz de usuario, mensajes de error, documentación, comentarios en el código y cualquier texto visible.
- **No se permite contenido en otros idiomas** salvo términos técnicos indispensables.
- **Nombres y datos**: Todos los nombres de clientes, técnicos y direcciones deben ser en español y culturalmente apropiados para España.

### Datos de Clientes
- **Nunca inventar datos de clientes reales**: Utilizar solo datos genéricos o de ejemplo cuando sea necesario para pruebas.
- **Datos de ejemplo**: Si se necesitan datos de prueba, usar nombres comunes españoles pero ficticios (ej: "Juan García López", "María Rodríguez Martínez").
- **Privacidad**: No incluir información personal real de ningún cliente en el código o documentación.

### Visualización de Urgencia
- **Averías urgentes siempre en rojo**: Cualquier avería marcada como "urgente" debe mostrarse visualmente en color rojo en todos los contextos.
- **Consistencia visual**: El color rojo para urgencia debe mantenerse en: tarjetas del tablero, badges, etiquetas, listados y cualquier otra visualización.
- **Jerarquía visual**: Las averías urgentes deben tener prioridad visual sobre las normales (tamaño, posición, color).

### Tono Profesional
- **Lenguaje profesional**: Todos los textos deben mantener un tono profesional y formal, apropiado para una empresa de servicios técnicos.
- **Evitar coloquialismos**: No usar lenguaje informal, jerga o expresiones coloquiales en la interfaz.
- **Claridad**: Los mensajes deben ser claros, concisos y directos, evitando ambigüedades.
- **Cortesía**: Mantener un tono cortés y respetuoso en todas las comunicaciones con el usuario.

### Especificaciones Técnicas
- **Validación de datos**: Todos los formularios deben validar los datos antes de enviarlos.
- **Formato español**: Teléfonos en formato español (9 dígitos), fechas en formato español, direcciones con formato español.
- **Responsividad**: La interfaz debe funcionar correctamente en dispositivos móviles y de escritorio.
- **Accesibilidad**: Los colores deben tener suficiente contraste y los elementos deben ser accesibles.

### Mantenimiento de Versiones
- **Historial de versiones**: Mantener un registro de las diferentes versiones del proyecto en la carpeta `versiones/`.
- **Documentación de cambios**: Cada versión debe documentar claramente qué cambios se introdujeron.
- **Compatibilidad**: Asegurar que las nuevas versiones mantengan la compatibilidad con los datos existentes.

## Aplicación de las Reglas

Estas reglas deben aplicarse en:
- Desarrollo de nuevas funcionalidades
- Modificación de código existente
- Creación de contenido de ejemplo
- Documentación y comentarios
- Interfaz de usuario
- Mensajes de error y confirmación
- Comunicaciones con el usuario

## Revisión

Antes de cualquier implementación, verificar:
- [ ] Todo el texto está en español
- [ ] No se incluyen datos reales de clientes
- [ ] Las averías urgentes se muestran en rojo
- [ ] El tono es profesional y apropiado
- [ ] El formato de datos es correcto para España

---
**Ubicación del archivo**: `C:\Users\Saúl\CascadeProjects\portal-averias-vera\REGLAS_PROYECTO.md`
**Fecha de creación**: 23 de julio de 2026
**Proyecto**: Portal de Averías - Climatizaciones Vera
