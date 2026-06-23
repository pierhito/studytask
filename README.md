# StudyTask — Organizador de Tareas de Estudio

## Objetivo del proyecto

StudyTask es una mini-aplicación web creada para registrar, organizar y administrar tareas académicas. Permite guardar tareas por asignatura, fecha límite y prioridad, además de editarlas, marcarlas como completadas, eliminarlas y filtrarlas.

El proyecto fue desarrollado con HTML, CSS y JavaScript puro, separando la estructura, la presentación visual y el comportamiento de la aplicación.

## Temática elegida

La temática elegida es un organizador de tareas de estudio, porque representa una necesidad académica real. Esta idea permite trabajar con datos concretos como nombre de la tarea, asignatura, fecha límite, prioridad y descripción.

También permite aplicar validaciones de formulario, manipulación del DOM, eventos y persistencia de datos de forma natural.

## Estructura del proyecto

```text
studytask-final/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── screenshots/
│   ├── inicio.png
│   ├── validaciones.png
│   ├── tarea-creada.png
│   ├── persistencia.png
│   └── consola-limpia.png
└── README.md
```

## Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript
* LocalStorage
* Git y GitHub

## Funcionalidades principales

* Registrar tareas académicas mediante formulario.
* Validar campos antes de guardar.
* Mostrar mensajes de error debajo de cada campo.
* Aplicar estilos visuales a campos válidos e inválidos.
* Crear tarjetas de tareas dinámicamente en el DOM.
* Editar tareas guardadas.
* Eliminar tareas individualmente.
* Marcar tareas como completadas o pendientes.
* Filtrar tareas por prioridad.
* Guardar los datos en LocalStorage.
* Recuperar los datos al recargar la página.

## Validaciones implementadas

1. Todos los campos son obligatorios.
2. El nombre de la tarea debe tener mínimo 3 caracteres.
3. El nombre solo acepta letras, números, espacios, puntos, comas o guiones mediante expresión regular.
4. La fecha límite no puede ser anterior al día actual.
5. La descripción debe tener mínimo 10 caracteres.
6. Si la prioridad es alta, la descripción debe tener mínimo 20 caracteres.
7. No se permite registrar una tarea duplicada con el mismo nombre dentro de la misma asignatura.

## Eventos utilizados

* `DOMContentLoaded`: carga las tareas guardadas al iniciar la página.
* `submit`: valida y guarda el formulario.
* `input`: valida mientras el usuario escribe.
* `change`: actualiza campos de selección y filtro.
* `blur`: valida la fecha cuando el usuario sale del campo.
* `click`: permite editar, eliminar o completar tareas desde la lista.

## Manipulación del DOM

La aplicación selecciona elementos del HTML mediante `getElementById()` y modifica contenido, clases y atributos desde JavaScript.

Además, las tareas se generan dinámicamente usando `document.createElement()`. Cada tarjeta se agrega al listado y puede ser eliminada individualmente desde la interfaz.

## Persistencia de datos

La aplicación usa LocalStorage para guardar la información en el navegador.

Al guardar una tarea, el arreglo de tareas se convierte a texto mediante `JSON.stringify()` y se almacena con `localStorage.setItem()`.

Al cargar nuevamente la página, los datos se recuperan con `localStorage.getItem()` y se convierten nuevamente a arreglo mediante `JSON.parse()`.

## Instrucciones de uso

1. Abrir la carpeta del proyecto.
2. Ejecutar el archivo `index.html` en el navegador.
3. Completar el formulario con los datos de la tarea.
4. Presionar el botón **Guardar tarea**.
5. Probar las opciones de editar, completar, eliminar y filtrar por prioridad.
6. Recargar la página para comprobar que los datos se mantienen guardados.

## Checklist de cumplimiento

* [x] Proyecto creado desde cero.
* [x] HTML, CSS y JavaScript separados.
* [x] Formulario con al menos 4 campos.
* [x] Mínimo 5 reglas de validación.
* [x] Uso de expresión regular.
* [x] Mensajes de error debajo de cada campo.
* [x] Uso de `event.preventDefault()`.
* [x] Uso de `addEventListener()`.
* [x] Mínimo 3 eventos distintos.
* [x] Manipulación del DOM.
* [x] Creación dinámica de elementos.
* [x] Eliminación individual de registros.
* [x] Persistencia con LocalStorage.
* [x] Funciones para crear, editar, completar y eliminar tareas.
* [x] Consola sin errores críticos.
* [x] Capturas de pantalla incluidas.

## Capturas de pantalla

### Inicio de la aplicación

![Inicio](screenshots/inicio.png)

### Validaciones del formulario

![Validaciones](screenshots/validaciones.png)

### Tarea creada

![Tarea creada](screenshots/tarea-creada.png)

### Persistencia después de recargar

![Persistencia](screenshots/persistencia.png)

### Consola sin errores

![Consola limpia](screenshots/consola-limpia.png)

## Pruebas realizadas

* Se probó el formulario vacío y se mostraron errores debajo de los campos.
* Se probó un nombre con caracteres no permitidos.
* Se probó una fecha inválida.
* Se probó prioridad alta con descripción corta.
* Se probó la creación de una tarea válida.
* Se probó la edición de una tarea.
* Se probó la eliminación de una tarea.
* Se probó el cambio de estado entre pendiente y completada.
* Se probó el filtro por prioridad.
* Se recargó la página para verificar la persistencia con LocalStorage.
* Se revisó la consola del navegador para comprobar que no existieran errores críticos.

## Preguntas de cierre

### ¿Por qué elegiste esta temática y cómo influyó en el diseño del formulario y de las validaciones?

Elegí un organizador de tareas de estudio porque representa una necesidad académica real. El formulario se diseñó con campos útiles para organizar una tarea: nombre, asignatura, fecha límite, prioridad y descripción.

### ¿Qué validación fue la más compleja de implementar y cómo la resolviste?

La validación más compleja fue la validación cruzada entre prioridad y descripción. La resolví revisando el valor de la prioridad dentro de la función que valida la descripción. Si la prioridad es alta, se exige una descripción más detallada.

### ¿Qué parte de la manipulación del DOM mejoró más la experiencia de usuario?

La creación dinámica de tarjetas mejora la experiencia de usuario porque las tareas aparecen inmediatamente en pantalla sin recargar la página. Desde esas tarjetas también se puede editar, completar o eliminar cada tarea.

### ¿Por qué elegiste LocalStorage y qué limitación técnica tiene?

Elegí LocalStorage porque permite guardar información directamente en el navegador sin usar servidor. Su limitación es que los datos quedan almacenados solo en ese navegador y no se sincronizan automáticamente con otros dispositivos.

### Si tuvieras 2 horas más de desarrollo autónomo, ¿qué mejora implementarías y por qué?

Agregaría un buscador por texto y una alerta para tareas próximas a vencer, porque ayudaría a encontrar tareas rápidamente y a priorizar mejor el estudio.

## Autor

Elvis Piero López Muñoz
Ingeniería en Informática
Santo Tomás — Sede Talca
