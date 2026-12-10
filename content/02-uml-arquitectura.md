---
title: "02 · UML, casos de uso y arquitectura"
---

## RUP dirigido por casos de uso
Un caso de uso representa una interacción entre un actor y el sistema para alcanzar un objetivo. Un actor puede ser una persona u otro sistema que interactúa con el software. RUP utiliza los casos de uso para organizar los requisitos funcionales y orientar el análisis y el diseño. Así, el equipo puede relacionar lo que se espera del sistema con los elementos que se construirán.

UML (Lenguaje Unificado de Modelado) permite representar visualmente la estructura y el comportamiento del software. No es una metodología de desarrollo por sí misma: es un lenguaje que ayuda a comunicar cómo se espera que funcione el sistema. Los modelos deben ser útiles para el desarrollo, no un fin independiente.

| Diagrama | Propósito |
|---|---|
| Casos de uso | Identifica actores y funcionalidades. |
| Actividad | Muestra acciones y su flujo. |
| Secuencia | Describe el orden de las interacciones. |
| Clases | Representa clases, atributos, operaciones y relaciones. |
| Estado | Describe los estados y cambios de un elemento. |
| Comunicación | Representa interacciones entre objetos. |
| Componentes y paquetes | Organizan elementos del software. |
| Despliegue | Representa la distribución física del sistema. |

En el análisis se estudian los escenarios y sus actividades. En el diseño se ajustan los modelos y se detallan las clases, sus atributos y métodos, las entradas y salidas de las operaciones. La documentación facilita que el equipo interprete las decisiones del diseño.

## Arquitectura y modelo de vistas 4+1
La arquitectura describe la organización de las partes principales del sistema. En la clase 7 se estudia el modelo 4+1, que permite observar una misma solución desde diferentes perspectivas según las necesidades de los interesados. Las cuatro vistas se relacionan mediante escenarios de uso.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart TD
 E[Escenarios y casos de uso] --- A[Vista lógica]
 E --- B[Vista de desarrollo]
 E --- C[Vista de procesos]
 E --- D[Vista física]
```

| Vista | Qué permite comprender | UML asociado en clase |
|---|---|---|
| Lógica | Estructura y funcionalidad | Clases, comunicación y secuencia |
| Desarrollo | Organización desde la perspectiva del programador | Componentes y paquetes |
| Procesos | Concurrencia, distribución, rendimiento y escalabilidad | Actividad |
| Física | Ubicación y conexiones de componentes | Despliegue |
| Escenarios (+1) | Interacciones que ayudan a validar la arquitectura | Casos de uso |

Una vista lógica explica qué partes conforman la solución, mientras que la vista física explica dónde funcionan. La vista de desarrollo ayuda a organizar el software y la de procesos permite entender su comportamiento durante la ejecución. Los escenarios conectan estas perspectivas con las necesidades de uso.

**Síntesis:** los casos de uso orientan el desarrollo y UML aporta una manera común de representar los requisitos y el diseño. El modelo 4+1 ayuda a comprender la arquitectura sin reducirla a un único diagrama.

**Fuente:** Clase 6, diapositivas 6–10; Clase 7, diapositivas 6–9. Relación con [[01-rup]].


---

[[01-rup|Anterior]] · [[index|Inicio e índice]] · [[03-msf|Siguiente]]
