# SmartBudget - Documentación Técnica y Justificación Metodológica
Este documento detalla las decisiones de arquitectura, diseño e ingeniería de software implementadas en el desarrollo de la interfaz de usuario web de la startup **SmartBudget**.

## 1. Estructura Semántica (HTML5)
Se priorizó el uso de etiquetas nativas de HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<footer›`) para garantizar:
* **Accesibilidad (A11y):** Los lectores de pantalla identifican la jerarquía del sitio inmediatamente.
* **SEO: ** Los motores de búsqueda indexan el contenido de forma eficiente basándose en el valor de los bloques informativos.


## 2. Metodología de Organización CSS: BEM
Se seleccionó la metodología **BEM (Block, Element, Modifier)** para estructurar las clases debido a sus ventajas en proyectos escalables:
* **Encapsulamiento: ** Evita la herencia accidental de estilos y reduce drásticamente la especificidad en cascada.
* **Legibilidad: ** El formato `.bloque__elemento--modificador` permite deducir la función de una clase en el diseño visual de Figma sin necesidad de revisar las hojas de estilo.


## 3. Preprocesador SASS y Patrón 7-1
Para evitar archivos CSS gigantescos y difíciles de mantener, se adoptó **SASS** junto a la arquitectura **Patrón 7-1**:
* **Centralización: ** Los colores de marca y tipografías se manejan mediante variables globales en `/abstracts/_variables.scss`.
* **Modularidad: ** El código se fragmentó en hojas de estilo independientes por cada sección funcional (Navbar, Hero, Features), las cuales el compilador unifica en un solo archivo optimizado para producción (`main.css`).


## 4. Framework CSS: Bootstrap 5
Alineado con los objetivos del Equipo de Producto, se integró **Bootstrap 5** para acelerar el desarrollo de la maquetación:
* **Rendimiento: ** A diferencia de versiones anteriores, Bootstrap 5 es nativo de JavaScript y prescinde por completo de jQuery, reduciendo los tiempos de carga.
* **Layout Responsivo: ** Se utilizó el sistema de grillas (`.row`, `.col-md-*`) combinando utilidades de Flexbox y CSS Grid para asegurar adaptabilidad perfecta en Mobile, Tablet y Desktop.
* **Cero Sobreescritura Innecesaria: ** Los estilos de Bootstrap no fueron modificados directamente; en su lugar, se añadieron capas sutiles de personalización en SASS para inyectar la identidad visual propia de SmartBudget.

# 💰 SmartBudget Project

## Descripción

SmartBudget es una aplicación web diseñada para ayudar a los usuarios a gestionar su presupuesto personal de forma sencilla e intuitiva. Permite visualizar información financiera y acceder a distintas secciones relacionadas con el control de gastos y la planificación económica.

Este proyecto fue desarrollado utilizando tecnologías de desarrollo Front-End, aplicando buenas prácticas de organización de archivos, diseño responsivo y estructura semántica.

---

## Tecnologías utilizadas

- HTML5
- CSS3
- Sass (SCSS)
- JavaScript
- Visual Studio Code
- Git y GitHub

---

## Estructura del proyecto


smartbudget-project/
│── css/
│── js/
│── sass/
│── index.html
│── funcionalidades.html
│── contacto.html
│── terminos.html
└── README.md


---

## Funcionalidades

- Página principal con presentación del proyecto.
- Sección de funcionalidades.
- Página de contacto.
- Página de términos y condiciones.
- Diseño adaptable a distintos dispositivos.
- Organización del código mediante Sass y JavaScript.

---

## Cómo ejecutar el proyecto

1. Clona este repositorio:

bash
git clone https://github.com/tu-usuario/smartbudget-project.git


2. Abre la carpeta del proyecto en Visual Studio Code.

3. Ejecuta el archivo index.html en tu navegador o utiliza la extensión *Live Server*.

---

## Objetivo del proyecto

Aplicar los conocimientos de desarrollo Front-End mediante la creación de un sitio web funcional, estructurado y responsive, utilizando HTML, CSS, Sass y JavaScript.

---

## Autor

*Guisneldy Araya Plaza*

---

## Licencia

Proyecto desarrollado con fines educativos.