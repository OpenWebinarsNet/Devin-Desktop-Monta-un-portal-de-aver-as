---
description: Ejemplo de salida del workflow resumen-manana
---

# Ejemplo de Ejecución: Resumen de Averías para Mañana

Este es un ejemplo de cómo quedaría la salida al ejecutar el workflow `/resumen-manana` con datos de ejemplo.

## Salida del Workflow

```
📋 RESUMEN DE AVERÍAS ABIERTAS - 26/07/2026

🔴 AVERÍAS URGENTES

[AVR-LZ2K8-3M9P] Cliente: Juan García López - Tel: 600123456
   Equipo: Aire acondicionado - Unidad exterior no enciende
   Estado: Nueva | Técnico: ⚠️ Sin asignar
   Sugerencia: Carlos López Jiménez (carga: 1)

[AVR-MX4N7-2Q8R] Cliente: María Rodríguez Martínez - Tel: 600234567
   Equipo: Calefacción - Caldera no produce calor
   Estado: En curso | Técnico: Javier García Martín
   Antigüedad: 2 horas

[AVR-KP5J6-1T7S] Cliente: Pedro Sánchez García - Tel: 600345678
   Equipo: Ventilación - Sistema de ventilación ruidoso
   Estado: Nueva | Técnico: ⚠️⚠️ Sin asignar (más de 24h)
   Sugerencia: David Moreno Castro (carga: 0)

🟢 AVERÍAS NORMALES

[AVR-QR8I9-4U5V] Cliente: Ana Martínez Fernández - Tel: 600456789
   Equipo: Aire acondicionado - Fuga de refrigerante
   Estado: Asignada | Técnico: Miguel Rodríguez López
   Antigüedad: 5 horas

[AVR-ST6H5-3W4X] Cliente: Luis Ruiz González - Tel: 600567890
   Equipo: Calefacción - Termostato no funciona
   Estado: Nueva | Técnico: ⚠️ Sin asignar
   Sugerencia: Pedro Santana Torres (carga: 2)

[AVR-VU4G3-2Y2Z] Cliente: Carmen López Pérez - Tel: 600678901
   Equipo: Aire acondicionado - Filtro sucio
   Estado: En curso | Técnico: Antonio Fernández Sánchez
   Antigüedad: 8 horas

[AVR-WX2F1-1Z1A] Cliente: José García Martín - Tel: 600789012
   Equipo: Ventilación - Flujo de aire reducido
   Estado: Nueva | Técnico: ⚠️ Sin asignar
   Sugerencia: Francisco Ruiz Pérez (carga: 2)

📊 RESUMEN ESTADÍSTICO
- Total averías abiertas: 6
- Averías urgentes: 3
- Averías sin asignar: 3
- Averías sin asignar (+24h): 1

Carga por técnico:
• Javier García Martín: 1 avería
• Miguel Rodríguez López: 1 avería
• Antonio Fernández Sánchez: 1 avería
• Francisco Ruiz Pérez: 2 averías
• Carlos López Jiménez: 1 avería
• David Moreno Castro: 0 averías
• Pedro Santana Torres: 2 averías
```

## Notas del Ejemplo

- Las averías urgentes (🔴) se muestran primero
- Dentro de cada grupo, se ordenan por antigüedad
- ⚠️ indica avería sin asignar
- ⚠️⚠️ indica avería sin asignar y más de 24 horas
- Las sugerencias priorizan técnicos con menor carga
- El formato es claro y profesional
- Todos los datos son ficticios según las reglas del proyecto
