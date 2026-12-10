---
title: "03 · Microsoft Solution Framework (MSF)"
---

## Definición y origen
MSF es un conjunto de principios, modelos, disciplinas y buenas prácticas para desarrollar e implementar soluciones de tecnologías de información. Según las clases, combina aportes de los modelos Cascada y Espiral y busca que las soluciones se adapten a los plazos, costos y necesidades de la organización. No propone una única forma de trabajar para todos los proyectos.

## Evolución según la clase 8

| Año | Versión | Características destacadas |
|---|---|---|
| 1993 | 1.0 | Primer marco de Microsoft, centrado en proceso y equipo. |
| 1997 | 2.0 | Incorporación de enfoques ágiles, según el material. |
| 2002 | 3.0 | Unificación de modelos; gestión de proyectos, preparación y riesgos; vínculos con MOF y capacitación. |
| 2005 | 4.0 | Metamodelo, modelos de equipo y proceso actualizados, plantillas escalables y personalizables. |

El metamodelo de MSF 4.0 reúne principios, modelo de equipo, ciclos e iteraciones. Su componente descriptivo organiza buenas prácticas del ciclo de vida del software; sus plantillas prescriptivas orientan procesos concretos. El material menciona análisis, construcción de esquemas, reglas y restricciones. Esta flexibilidad permite adaptar el marco sin abandonar sus principios centrales.

## Ocho principios fundamentales

| Principio | Significado |
|---|---|
| Comunicación abierta | Compartir información y documentar avances para evitar malentendidos. |
| Visión compartida | Acordar metas, alcance y expectativas entre equipo y cliente. |
| Potenciar al equipo | Dar responsabilidad a los integrantes y permitir que se comprometan con su trabajo. |
| Rendición de cuentas y responsabilidad compartida | Definir funciones claras y asumir en conjunto la calidad del resultado. |
| Valor del negocio | Orientar la solución a beneficios reales para la organización. |
| Mantenerse ágil y esperar cambios | Prepararse para adaptar requisitos y condiciones del entorno. |
| Invertir en calidad | Comprobar el resultado durante cada iteración mediante pruebas. |
| Aprender de las experiencias | Compartir conocimientos y buenas prácticas obtenidas de otros procesos. |

## Modelo de equipo
La clase 9 muestra un equipo de pares, con comunicación central y funciones igualmente importantes. Se busca una estructura más horizontal, con conocimientos complementarios y una visión común. Cada función se relaciona con un objetivo de calidad.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#F5E6F0", "primaryTextColor": "#242124", "primaryBorderColor": "#D6008D", "lineColor": "#A0006D", "secondaryColor": "#F5E6F0", "tertiaryColor": "#FAF7FA", "edgeLabelBackground": "#FAF7FA"}}}%%
flowchart TD
 C[Comunicación] --- P[Gerencia del proyecto]
 C --- V[Gerencia del producto]
 C --- D[Desarrollo]
 C --- T[Pruebas]
 C --- O[Puesta en operación]
```

La gerencia del proyecto se relaciona con la coordinación; la del producto, con el valor y las necesidades; desarrollo, con la construcción; pruebas, con la comprobación de calidad; y puesta en operación, con la disponibilidad de la solución. Esta explicación sintetiza el esquema de clase. No implica que cada función deba corresponder siempre a una sola persona.

## Modelo de proceso y disciplinas
MSF trabaja con ciclos cortos e iteraciones. Los requisitos, el desarrollo y las pruebas pueden superponerse para obtener partes estables del sistema. La fase de visualización y el hito de visión y alcance aprobado se mencionan como mecanismos para compartir objetivos. Las disciplinas de gestión de proyectos, preparación y riesgos contribuyen a ordenar y controlar el trabajo. Las presentaciones entregadas no detallan los nombres de todas las cinco fases del modelo de proceso, por lo que no se agregan como contenido docente.

**Síntesis:** MSF destaca la comunicación, la responsabilidad compartida, la calidad y el valor para la organización. Su flexibilidad es una fortaleza, pero requiere acuerdos claros para elegir cómo trabajar.

**Fuente:** Clase 8, diapositivas 4–13; Clase 9, diapositivas 4–13. Véase [[06-comparacion]].


---

[[02-uml-arquitectura|Anterior]] · [[index|Inicio e índice]] · [[04-scrum|Siguiente]]
