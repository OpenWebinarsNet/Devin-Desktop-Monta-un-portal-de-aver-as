# Guía de Revisión RGPD y Privacidad - Portal de Averías

## ⚠️ ADVERTENCIA IMPORTANTE

Este portal actualmente usa **localStorage** del navegador para almacenar datos. **NO es adecuado para datos reales de clientes** sin modificaciones importantes de seguridad y privacidad.

---

## 🔒 Pasos Obligatorios Antes de Usar con Datos Reales

### 1. Almacenamiento de Datos (CRÍTICO)

**Problema actual:**
- Los datos se guardan en `localStorage` del navegador del cliente
- Los datos NO se comparten entre dispositivos
- Los datos se pierden si el cliente limpia su navegador
- Los técnicos NO pueden ver las averías reportadas por clientes

**Solución requerida:**
- Migrar a base de datos segura (PostgreSQL, MySQL, MongoDB)
- Implementar backend con API REST
- Usar HTTPS obligatoriamente
- Encriptar datos sensibles en la base de datos

### 2. Política de Privacidad (OBLIGATORIO RGPD)

**Debe incluir:**
- **Identidad del responsable:** Climatizaciones Vera con dirección y contacto
- **Finalidad del tratamiento:** Gestión de averías y servicio técnico
- **Base legal:** Consentimiento del cliente al reportar avería
- **Datos recopilados:** Nombre, teléfono, dirección, tipo de equipo, descripción
- **Destinatarios:** Técnicos de Climatizaciones Vera
- **Derechos del usuario:** Acceso, rectificación, supresión, portabilidad
- **Conservación:** Tiempo máximo de conservación de datos (ej: 5 años)
- **Transferencias internacionales:** No hay transferencias fuera de la UE
- **Contacto DPO:** Email de contacto para privacidad

**Implementación:**
- Crear página `privacidad.html` con política completa
- Añadir checkbox de aceptación en el formulario
- Guardar consentimiento con fecha y hora
- Permitir revocación del consentimiento

### 3. Consentimiento del Cliente (RGPD Art. 7)

**Requisitos:**
- Consentimiento explícito, libre, informado e inequívoco
- Checkbox separado (no premarcado) en el formulario
- Texto claro: "Acepto la política de privacidad y el tratamiento de mis datos"
- Guardar registro del consentimiento con fecha/hora/IP
- Permitir retirar consentimiento fácilmente

**Implementación en formulario:**
```html
<div class="form-group">
    <label class="checkbox-label">
        <input type="checkbox" id="aceptacionPrivacidad" required>
        <span>He leído y acepto la <a href="privacidad.html" target="_blank">política de privacidad</a> y el tratamiento de mis datos personales</span>
    </label>
</div>
```

### 4. Seguridad de Contraseñas (Técnicos)

**Problema actual:**
- Contraseñas en texto plano en el código
- Todas las contraseñas son iguales ("vera123")

**Solución requerida:**
- Implementar hash de contraseñas (bcrypt, Argon2)
- Base de datos de usuarios con contraseñas hasheadas
- Política de contraseñas fuertes (mínimo 8 caracteres, mayúsculas, números, símbolos)
- Sistema de recuperación de contraseña seguro
- Bloqueo después de intentos fallidos

### 5. Autenticación y Sesiones

**Problema actual:**
- `sessionStorage` no persiste entre sesiones
- Sin timeout de sesión
- Sin protección contra CSRF

**Solución requerida:**
- Usar tokens JWT o sesiones seguras en servidor
- Implementar timeout de sesión (ej: 30 minutos inactividad)
- Protección CSRF en todas las peticiones
- HTTPS obligatorio para todas las comunicaciones

### 6. Protección de Datos Personales

**Datos que se recogen actualmente:**
- Nombre completo
- Teléfono (9 dígitos)
- Dirección completa
- Tipo de equipo
- Descripción del problema

**Medidas de seguridad:**
- Encriptar teléfono y dirección en base de datos
- Limitar acceso a datos por rol (solo técnicos autorizados)
- Registro de accesos (quién accedió a qué datos y cuándo)
- Anonimización de datos antiguos (no borrado físico)

### 7. Derechos RGPD del Cliente

**Debe implementar:**
- **Derecho de acceso:** Cliente puede solicitar todos sus datos
- **Derecho de rectificación:** Cliente puede corregir sus datos
- **Derecho de supresión:** Cliente puede pedir borrado ("derecho al olvido")
- **Derecho de portabilidad:** Cliente puede descargar sus datos
- **Derecho de oposición:** Cliente puede oponerse al tratamiento

**Implementación:**
- Crear formulario de solicitud de derechos RGPD
- Proceso de verificación de identidad
- Respuesta en máximo 30 días (RGPD)
- Confirmación de acciones tomadas

### 8. Notificación de Brechas de Seguridad (RGPD Art. 33)

**Requisitos:**
- Sistema de detección de brechas
- Notificación a autoridad de protección en 72 horas
- Notificación a afectados si hay alto riesgo
- Registro de todas las brechas

### 9. Minimización de Datos (RGPD Art. 5)

**Principio:** Solo recopilar datos necesarios

**Revisión actual:**
- ✅ Nombre: Necesario para identificación
- ✅ Teléfono: Necesario para contacto
- ✅ Dirección: Necesario para servicio técnico
- ✅ Tipo equipo: Necesario para diagnóstico
- ✅ Descripción: Necesario para resolución
- ✅ Urgencia: Necesario para priorización

**Conclusión:** Los campos actuales son necesarios y proporcionados

### 10. Limitación de Conservación (RGPD Art. 5)

**Requisito:** No conservar datos más tiempo del necesario

**Política recomendada:**
- Averías resueltas: 5 años
- Averías canceladas: 2 años
- Datos de clientes inactivos: 3 años
- Consentimientos: Mientras esté activo el tratamiento

**Implementación:**
- Sistema de purga automática
- Aviso antes de borrado
- Opción de conservar por interés legítimo

### 11. Seguridad en Comunicaciones

**Requisitos:**
- HTTPS obligatorio (SSL/TLS)
- Certificado SSL válido
- HSTS (HTTP Strict Transport Security)
- Headers de seguridad (CSP, X-Frame-Options, etc.)

### 12. Registro de Actividades (RGPD Art. 30)

**Debe registrar:**
- Quién accedió a qué datos
- Cuándo se accedió
- Desde qué IP/dispositivo
- Qué operaciones se realizaron
- Por cuánto tiempo

### 13. Evaluación de Impacto (RGPD Art. 35)

**Requerida cuando:**
- Tratamiento de datos a gran escala
- Datos especiales (salud, biometricos)
- Monitorización sistemática
- Alto riesgo para derechos y libertades

**Para este portal:**
- Probablemente NO requiere evaluación completa si es pequeño
- SÍ requiere documentación básica de tratamiento

### 14. Subcontratadores (RGPD Art. 28)

**Si usa servicios externos:**
- Contratos de procesamiento de datos
- Garantías de seguridad
- Notificación de subcontratación
- Derechos de auditoría

---

## 📋 Checklist de Implementación

### Fase 1: Infraestructura (OBLIGATORIO)
- [ ] Migrar de localStorage a base de datos segura
- [ ] Implementar backend con API REST
- [ ] Configurar HTTPS con certificado SSL válido
- [ ] Implementar encriptación de datos sensibles
- [ ] Configurar backup automático de base de datos

### Fase 2: Política y Consentimiento (OBLIGATORIO)
- [ ] Crear página de política de privacidad completa
- [ ] Añadir checkbox de aceptación en formulario
- [ ] Implementar registro de consentimientos
- [ ] Crear mecanismo de revocación de consentimiento
- [ ] Añadir fecha de consentimiento a cada avería

### Fase 3: Seguridad de Acceso (OBLIGATORIO)
- [ ] Implementar hash de contraseñas
- [ ] Cambiar contraseñas por defecto
- [ ] Implementar timeout de sesión
- [ ] Añadir protección CSRF
- [ ] Implementar registro de accesos

### Fase 4: Derechos del Cliente (OBLIGATORIO)
- [ ] Crear formulario de solicitud de derechos RGPD
- [ ] Implementar derecho de acceso
- [ ] Implementar derecho de rectificación
- [ ] Implementar derecho de supresión
- [ ] Implementar derecho de portabilidad

### Fase 5: Documentación (OBLIGATORIO)
- [ ] Registro de actividades de tratamiento
- [ ] Documentar medidas de seguridad
- [ ] Crear procedimiento de brechas de seguridad
- [ ] Designar DPO (Delegado de Protección de Datos)
- [ ] Documentar bases legales del tratamiento

### Fase 6: Mantenimiento (OBLIGATORIO)
- [ ] Sistema de purga automática de datos antiguos
- [ ] Revisiones periódicas de seguridad
- [ ] Actualización de política de privacidad
- [ ] Formación de técnicos en RGPD
- [ ] Auditorías de seguridad anuales

---

## 🚨 Riesgos Actuales del Sistema

### CRÍTICOS
1. **LocalStorage no es seguro**: Datos accesibles por cualquier script en el navegador
2. **Sin backend**: Datos no se comparten entre dispositivos
3. **Contraseñas en texto plano**: Riesgo de compromiso total
4. **Sin HTTPS**: Datos transmitidos en texto claro

### ALTOS
5. **Sin política de privacidad**: Incumplimiento directo del RGPD
6. **Sin consentimiento explícito**: Incumplimiento del RGPD Art. 7
7. **Sin registro de accesos**: Imposible auditar quién ve qué datos
8. **Sin derecho de supresión**: Incumplimiento del RGPD Art. 17

### MEDIOS
9. **Sin backup de datos**: Pérdida total si falla el navegador
10. **Sin purga automática**: Retención de datos más tiempo del necesario

---

## 📞 Recursos y Ayuda

### Autoridad de Protección de Datos (España)
- **Web:** https://www.aepd.es/
- **Teléfono:** 901 100 099
- **Email:** consultas@aepd.es

### Guías Oficiales RGPD
- Guía del RGPD para empresas: https://www.aepd.es/es/guias
- Guía de consentimiento: https://www.aepd.es/es/guias/guia-consentimiento

### Herramientas Útiles
- Generador de políticas de privacidad: https://www.iubenda.com/es
- Test de conformidad RGPD: https://www.gdpr.eu/
- Checklist de seguridad: https://www.cisecurity.org/

---

## ⚡ Resumen

**El sistema actual NO es apto para datos reales de clientes.**

**Mínimo indispensable antes de producción:**
1. Backend con base de datos segura
2. Política de privacidad y consentimiento
3. HTTPS obligatorio
4. Contraseñas hasheadas
5. Registro de accesos
6. Derechos RGPD implementados

**Tiempo estimado de implementación:** 2-4 semanas con desarrollador dedicado

**Coste estimado:** 3.000€ - 8.000€ según proveedor y complejidad

---

**Última actualización:** 25 de julio de 2026
**Versión:** 1.0
**Responsable:** Climatizaciones Vera
