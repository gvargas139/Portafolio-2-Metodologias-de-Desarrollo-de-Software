---
title: "01 · Proceso Unificado Racional (RUP)"
---

## Fundamentos
RUP (Rational Unified Process) es un proceso de desarrollo de software orientado a objetos. En el material docente se presenta como un enfoque que utiliza casos de uso, se centra en la arquitectura y organiza el trabajo de forma iterativa e incremental. Estas características permiten comprender los requisitos y construir el sistema en partes, en lugar de esperar a completar todo el producto para revisar su funcionamiento.

## Las cuatro fases

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart TD
 A[Inicio: alcance y objetivos] --> B[Elaboración: arquitectura y riesgos]
 B --> C[Construcción: implementación y pruebas]
 C --> D[Transición: corrección y entrega]
```

### Inicio
Se establecen los objetivos y el alcance del proyecto, los principales requisitos y su justificación. Se busca que los interesados compartan una misma idea de lo que se desea construir. Los artefactos incluyen el modelo del negocio, los casos de uso principales, el bosquejo de arquitectura y un plan preliminar. Para continuar, se evalúa si las estimaciones de tiempo, costo y riesgo son creíbles, si se entienden los requisitos y si los beneficios justifican el esfuerzo. Si estas condiciones no se cumplen, el proyecto debe replantearse.

### Elaboración
Se profundiza en el problema y se establece la base de la arquitectura. Las iteraciones permiten desarrollar un prototipo arquitectónico, analizar los casos de uso críticos y reducir los riesgos principales. El material considera casos de prueba, un plan detallado de las siguientes iteraciones y la mayoría de los casos de uso (aproximadamente el 80 % en el esquema docente). Se revisa si la arquitectura es adaptable y robusta, si los riesgos fueron mitigados y si el plan es viable.

### Construcción
Se implementan, integran y prueban los componentes del sistema hasta alcanzar una versión funcional. Sus artefactos son el software, los casos de prueba y los manuales de usuario. Al finalizar, los interesados deben comprobar que el producto es estable, aporta valor, dispone de documentación y que los gastos son aceptables respecto a lo planificado.

### Transición
Se prepara la entrega al usuario. Durante el uso de una versión beta se corrigen problemas y se amplían funcionalidades cuando corresponde. La fase termina con el lanzamiento del producto y la revisión de los objetivos iniciales y de la satisfacción del usuario. El material menciona como resultados el producto operativo, la arquitectura y la línea base corregidas, el caso de negocio y la documentación legal correspondiente.

| Fase | Pregunta central | Resultado esperado |
|---|---|---|
| Inicio | ¿Vale la pena y está claro el alcance? | Objetivos y plan inicial |
| Elaboración | ¿Es viable la arquitectura? | Base arquitectónica y riesgos analizados |
| Construcción | ¿Funciona el producto? | Software probado y documentado |
| Transición | ¿Está preparado para el uso real? | Producto entregado |

## Proceso iterativo e incremental
Una iteración es un ciclo de trabajo que atraviesa las actividades necesarias para obtener una parte del producto. Un incremento es el resultado que añade funcionalidad. La primera entrega suele cubrir requisitos básicos; la evaluación del cliente permite planificar mejoras y funciones adicionales. Se repite el proceso hasta alcanzar el producto final.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart LR
 A[Requisitos] --> B[Análisis y diseño]
 B --> C[Construcción y pruebas]
 C --> D[Entrega de incremento]
 D --> E[Evaluación del usuario]
 E --> A
```

El valor de este enfoque es detectar problemas antes y contar con una base que pueda evolucionar. Su limitación es que la documentación y los controles requieren tiempo y deben ajustarse al proyecto. No equivale a un proceso lineal rígido: las fases incluyen iteraciones.

**Síntesis:** RUP combina planificación, arquitectura y desarrollo progresivo. Los artefactos y controles ayudan a decidir si se puede avanzar con una base sólida.

**Fuente:** Clase 5_Metodologia, diapositivas 4–15; Clase 6, diapositivas 4–13. Continúa en [[02-uml-arquitectura]].


---

[[index|Anterior]] · [[index|Inicio e índice]] · [[02-uml-arquitectura|Siguiente]]
