---
title: "04 · Scrum y desarrollo ágil"
---

## Agilidad
Las metodologías ágiles surgen como una alternativa a enfoques considerados demasiado rígidos y dependientes de una planificación detallada. En la clase se destacan cuatro preferencias: las personas y sus interacciones, el software funcional, la colaboración con el cliente y la respuesta al cambio. Esto no significa que los procesos, la documentación, los contratos o los planes sean inútiles, sino que deben apoyar el valor del producto.

Scrum es un marco de trabajo ágil, iterativo e incremental. Su nombre se relaciona con la melé del rugby, donde el equipo necesita coordinación para avanzar. El trabajo se divide en ciclos de duración fija llamados Sprints; en cada uno se busca obtener un incremento que pueda entregarse con un esfuerzo mínimo adicional.

## Participantes y responsabilidades
| Participante | Función |
|---|---|
| Cliente o interesado | Expresa necesidades y entrega retroalimentación. |
| Dueño del producto (Product Owner) | Mantiene y ordena la pila de producto según el valor; aclara necesidades. |
| Scrum Master | Facilita el trabajo, ayuda a eliminar impedimentos y protege el foco del equipo. |
| Equipo de desarrollo | Estima, planifica y realiza el trabajo de manera autoorganizada. |

El cliente es un interesado, no necesariamente una responsabilidad interna del Scrum Team. La presentación utiliza ejemplos en los que el cliente participa directamente en la priorización, coordinado con el dueño del producto.

## Artefactos
- **Product Backlog (pila de producto):** lista ordenada de objetivos y requisitos que pueden refinarse según nuevas necesidades.
- **Sprint Backlog (pila del Sprint):** trabajo seleccionado para la iteración y plan de tareas necesario para completarlo.
- **Incremento:** resultado funcional que aporta valor y cumple los criterios de calidad aplicables.

La Definición de Hecho establece las condiciones comunes de calidad para considerar terminado un incremento. Se relaciona con los criterios de aceptación de cada historia, pero no son lo mismo.

## Ciclo y eventos
```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart TD
 A[Pila de producto] --> B[Planificación del Sprint]
 B --> C[Pila del Sprint]
 C --> D[Trabajo y sincronización diaria]
 D --> E[Incremento]
 E --> F[Revisión]
 F --> G[Retrospectiva]
 G --> A
```

| Evento | Finalidad |
|---|---|
| Sprint Planning | Seleccionar requisitos y acordar el plan de trabajo. |
| Daily Scrum | Inspeccionar avance, dependencias e impedimentos y adaptar el trabajo diario. |
| Sprint Review | Revisar el incremento con los interesados y obtener retroalimentación. |
| Sprint Retrospective | Analizar la forma de trabajar y acordar mejoras. |

El material describe Sprints normalmente de dos semanas, con ejemplos de 15 días y duraciones de hasta cuatro semanas. Para un Sprint de dos semanas, muestra una planificación de cuatro horas en dos partes, sincronización diaria de 15 minutos y revisión y retrospectiva de una hora y media cada una. Son tiempos ilustrativos del material, no una obligación universal. La sincronización puede apoyarse en tres preguntas sobre lo realizado, lo siguiente y los impedimentos. El refinamiento de la pila de producto se realiza durante el trabajo y ayuda a preparar futuras iteraciones.

## Fortalezas y limitaciones
Las entregas frecuentes y la comunicación directa ayudan a detectar errores y mejorar el producto. El equipo puede adaptarse a cambios y dar prioridad a lo que tiene mayor valor. Sin embargo, si no hay coordinación, las reuniones pueden generar poco avance, se pueden omitir pasos de calidad o perder conocimiento al cambiar integrantes. El material advierte dificultades al trabajar a gran escala; esto se entiende como un desafío de coordinación, no como una prohibición absoluta.

**Síntesis:** Scrum organiza la entrega de valor en ciclos breves y promueve la inspección y adaptación. Su éxito depende de la colaboración y del compromiso con resultados funcionales.

**Fuente:** clase 5 ------ scrum 1, diapositivas 4–34. Los ejemplos se sintetizan únicamente a nivel conceptual. Continúa en [[05-historias-usuario]].


---

[[03-msf|Anterior]] · [[index|Inicio e índice]] · [[05-historias-usuario|Siguiente]]
