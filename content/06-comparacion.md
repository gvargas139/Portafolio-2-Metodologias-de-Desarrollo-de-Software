---
title: "06 · Comparación de los enfoques"
---

## Relación entre RUP, MSF y Scrum
Aunque los tres enfoques organizan el desarrollo de software, no cumplen exactamente la misma función. RUP estructura el ciclo de vida con fases, arquitectura y artefactos; MSF aporta principios y modelos adaptables para organizar personas, procesos y tecnología; Scrum propone un marco ligero para obtener valor mediante Sprints.

| Aspecto | RUP | MSF | Scrum |
|---|---|---|---|
| Enfoque | Casos de uso y arquitectura | Equipo, proceso y valor del negocio | Entregas incrementales y adaptación |
| Organización | Cuatro fases con iteraciones | Modelos flexibles y ciclos | Sprints de duración fija |
| Requisitos | Casos de uso | Requisitos y visión compartida | Product Backlog, historias de usuario como técnica posible |
| Calidad | Pruebas y controles de fase | Responsabilidad compartida y pruebas continuas | Incremento, criterios y Definición de Hecho |
| Participación | Stakeholders revisan hitos | Comunicación abierta y equipos de pares | Colaboración y retroalimentación frecuente |
| Limitaciones | Mayor esfuerzo de documentación si no se ajusta | Requiere adaptar el marco y aclarar funciones | Depende de coordinación y disciplina |

La clase 8 presenta RUP como un punto de transición entre los enfoques tradicionales y ágiles por su énfasis documental junto con el prototipado y la participación del cliente. MSF también reconoce que los proyectos necesitan distintos niveles de control y flexibilidad. Scrum lleva la adaptación al trabajo cotidiano mediante iteraciones breves y revisión de resultados.

## Conceptos transversales
La planificación permite establecer objetivos; la comunicación evita interpretaciones diferentes de los requisitos; las pruebas ayudan a comprobar la calidad; y la retroalimentación permite mejorar lo que se entrega. Estos elementos pueden aparecer con distintos nombres y momentos dentro de cada enfoque.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart TD
 A[Objetivo común: software útil y de calidad] --> B[Planificación]
 A --> C[Comunicación]
 A --> D[Validación]
 A --> E[Adaptación]
```

**Análisis:** no existe un enfoque que sea automáticamente mejor para todos los proyectos. La elección depende de las necesidades, los riesgos, el nivel de documentación y la capacidad del equipo para coordinarse. Una metodología aporta estructura, pero no garantiza por sí sola el éxito.

**Fuentes:** síntesis de [[01-rup]], [[03-msf]] y [[04-scrum]], a partir del material docente.


---

[[05-historias-usuario|Anterior]] · [[index|Inicio e índice]] · [[07-conclusiones|Siguiente]]
