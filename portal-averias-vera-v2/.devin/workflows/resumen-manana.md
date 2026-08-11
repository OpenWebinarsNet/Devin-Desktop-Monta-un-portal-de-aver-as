---
description: Generar resumen de averías abiertas para planificación del día siguiente
---

# Workflow: Resumen de Averías para Mañana

Este workflow genera un resumen de todas las averías abiertas, ordenadas por urgencia y antigüedad, con sugerencias de asignación de técnicos.

## Pasos de Ejecución

1. **Leer archivo de averías**
   - Abrir el archivo `averias.json` del proyecto
   - Si está vacío, mostrar mensaje indicando que no hay averías registradas

2. **Filtrar averías abiertas**
   - Seleccionar solo averías con estado: 'nueva', 'asignada', o 'en_curso'
   - Excluir averías con estado 'resuelta'

3. **Ordenar averías por prioridad**
   - Primero: averías urgentes (urgencia: 'urgente')
   - Segundo: por antigüedad (más antiguas primero)
   - Tercero: averías normales por antigüedad

4. **Identificar averías sin asignar**
   - Marcar con ⚠️ las averías que no tienen técnico asignado
   - Marcar con ⚠️⚠️ las averías sin asignar y más de 24 horas de antigüedad

5. **Calcular carga actual de técnicos**
   - Contar averías asignadas a cada técnico
   - Considerar estado: 'asignada' y 'en_curso' como carga activa
   - Lista de técnicos disponibles:
     - Javier García Martín (tecnico1)
     - Miguel Rodríguez López (tecnico2)
     - Antonio Fernández Sánchez (tecnico3)
     - José Martínez González (tecnico4)
     - Francisco Ruiz Pérez (tecnico5)
     - Carlos López Jiménez (tecnico6)
     - David Moreno Castro (tecnico7)
     - Pedro Santana Torres (tecnico8)

6. **Generar sugerencias de asignación**
   - Para averías sin asignar, sugerir el técnico con menor carga
   - Priorizar técnicos con menos averías activas
   - Considerar urgencia: averías urgentes tienen prioridad en asignación

7. **Mostrar resumen formateado**
   - Encabezado con fecha actual
   - Lista de averías ordenadas con:
     - Código de referencia
     - Cliente y teléfono
     - Tipo de equipo y descripción breve
     - Urgencia (🔴 urgente / 🟢 normal)
     - Estado actual
     - Técnico asignado (o ⚠️ sin asignar)
     - Sugerencia de técnico (si aplica)
   - Resumen estadístico:
     - Total averías abiertas
     - Averías urgentes
     - Averías sin asignar
     - Carga por técnico

## Formato de Salida

El resumen debe presentarse en formato claro y profesional, con:

```
📋 RESUMEN DE AVERÍAS ABIERTAS - [Fecha actual]

🔴 AVERÍAS URGENTES
[Código] Cliente: [Nombre] - Tel: [Teléfono]
   Equipo: [Tipo] - [Descripción]
   Estado: [Estado] | Técnico: [Asignado/⚠️ Sin asignar]
   Sugerencia: [Técnico recomendado]

🟢 AVERÍAS NORMALES
[Código] Cliente: [Nombre] - Tel: [Teléfono]
   Equipo: [Tipo] - [Descripción]
   Estado: [Estado] | Técnico: [Asignado/⚠️ Sin asignar]
   Sugerencia: [Técnico recomendado]

📊 RESUMEN ESTADÍSTICO
- Total averías abiertas: [Número]
- Averías urgentes: [Número]
- Averías sin asignar: [Número]
- Carga por técnico:
  • [Nombre]: [Número] averías
  • [Nombre]: [Número] averías
  ...
```

## Notas

- Mantener tono profesional y formal
- Usar solo datos del archivo, no inventar información
- Si no hay averías abiertas, mostrar mensaje claro
- Todas las etiquetas y textos en español
