---
title: "05 · Historias de usuario"
---

## Concepto y estructura
Una historia de usuario expresa una necesidad desde la perspectiva de una persona y explica el beneficio que espera obtener. Las presentaciones Scrum UNO y scrum dos proponen evitar actores genéricos, acciones vagas y soluciones técnicas presentadas como necesidades. La historia debe responder a tres preguntas:

**Como** [rol concreto], **quiero** [acción única], **para** [beneficio real].

El rol indica quién necesita la función; la acción indica qué necesita; el beneficio explica por qué es útil. El formato permite conversar sobre la necesidad sin imponer de antemano cómo se programará.

## Criterios de aceptación
Son condiciones claras, observables y verificables que permiten determinar si una funcionalidad cumple lo esperado. Deben poder responderse con un sí o un no, en vez de depender de opiniones imprecisas. El material distingue datos obligatorios, validaciones, confirmaciones y comportamiento visible o de negocio. También presenta el formato lógico **Dado / Cuando / Entonces**, que identifica el contexto, la acción y el resultado esperado.

Los criterios se refieren al comportamiento de una historia. Las notas de alcance y dependencias deben registrarse por separado para evitar que se confundan con funcionalidades que todavía no existen. La Definición de Hecho, en cambio, establece condiciones de calidad compartidas para el incremento.

## División y refinamiento
Una historia demasiado amplia resulta difícil de estimar y completar. Las señales de alarma de la clase incluyen múltiples acciones o pantallas, verbos vagos, demasiados criterios y expresiones como “y además”. Se puede dividir por acción, de lo simple a lo completo, de lo obligatorio a lo opcional o del flujo normal a las excepciones.

El corte horizontal divide por capas técnicas; el corte vertical separa funcionalidades pequeñas que conservan valor de principio a fin. El segundo es preferible porque permite obtener una entrega que resulte útil por sí misma.

## Filtro INVEST
| Letra | Característica | Qué se comprueba |
|---|---|---|
| I | Independiente | Puede avanzar con dependencias controladas. |
| N | Negociable | Describe el objetivo sin imponer la solución técnica. |
| V | Valiosa | Aporta un beneficio real. |
| E | Estimable | Se entiende lo suficiente para dimensionar el esfuerzo. |
| S | Pequeña (Small) | Tiene un alcance manejable para la iteración. |
| T | Verificable (Testable) | Posee criterios que se pueden comprobar. |

Una historia sin valor debe replantearse o descartarse; cuando no es estimable, corresponde aclarar lo desconocido antes de comprometerse. El radar de calidad de scrum dos refuerza la claridad del rol, acción, beneficio, funcionalidad única y dependencias manejadas.

## Estimación y priorización
Las presentaciones recomiendan estimar el esfuerzo relativo, usando puntos de historia (por ejemplo 1, 2, 3, 5, 8, 13) o tallas (XS, S, M, L, XL). Planning Poker permite comparar estimaciones del equipo y conversar cuando existen diferencias. Se consideran la complejidad, las validaciones, las integraciones, el trabajo y las incógnitas; los puntos no son horas exactas. La estimación es un dato asociado a la historia, no parte de su frase.

La matriz valor-esfuerzo orienta la priorización. Las historias de alto valor y poco esfuerzo suelen atenderse primero; las de alto valor y mayor esfuerzo necesitan planificación; las de bajo valor pueden postergarse, especialmente si demandan mucho esfuerzo. El valor se justifica por necesidades reales y no por suposiciones.

## Dos enfoques complementarios del material
Scrum UNO propone ocho pasos: identificar la necesidad, redactar la historia, establecer criterios, dividir historias grandes, aplicar INVEST, estimar y priorizar, conversar para resolver dudas y comprobar el resultado con datos reales. La conversación debe registrarse mediante criterios, notas de alcance o nuevas historias. El cierre comprueba el cumplimiento de lo acordado y la utilidad para el usuario; no basta con que el código exista.

Scrum dos presenta cinco capas del artefacto: frase de valor, criterios de aceptación, dependencias, calidad y estimación. Las dos presentaciones se complementan: una explica el recorrido de elaboración y la otra la estructura necesaria antes de incorporar la historia al Sprint.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart TD
 A[Necesidad y beneficio] --> B[Frase de historia]
 B --> C[Criterios verificables]
 C --> D[División y dependencias]
 D --> E[Filtro INVEST]
 E --> F[Estimación y prioridad]
 F --> G[Conversación y validación]
 G --> H[Historia preparada y aceptación posterior]
```

**Síntesis:** una historia bien definida conecta la necesidad humana con un resultado verificable. La claridad disminuye la ambigüedad, facilita el trabajo del equipo y permite comprobar si la funcionalidad aporta valor.

**Fuente:** Scrum UNO, diapositivas 1–15; scrum dos, diapositivas 1–12; clase 5 ------ scrum 1, diapositiva 27. Véase [[04-scrum]].


---

[[04-scrum|Anterior]] · [[index|Inicio e índice]] · [[06-comparacion|Siguiente]]
