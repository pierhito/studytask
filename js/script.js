const STORAGE_KEY = 'studytask_tareas';

const formTarea = document.getElementById('form-tarea');
const inputId = document.getElementById('tarea-id');
const inputTitulo = document.getElementById('titulo');
const selectAsignatura = document.getElementById('asignatura');
const inputFecha = document.getElementById('fecha');
const selectPrioridad = document.getElementById('prioridad');
const textareaDescripcion = document.getElementById('descripcion');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const listaTareas = document.getElementById('lista-tareas');
const estadoVacio = document.getElementById('estado-vacio');
const resumenTareas = document.getElementById('resumen-tareas');
const filtroPrioridad = document.getElementById('filtro-prioridad');
const mensajeGlobal = document.getElementById('mensaje-global');
const contadorDescripcion = document.getElementById('contador-descripcion');

const campos = {
  titulo: {
    input: inputTitulo,
    grupo: document.getElementById('grupo-titulo'),
    error: document.getElementById('error-titulo'),
  },
  asignatura: {
    input: selectAsignatura,
    grupo: document.getElementById('grupo-asignatura'),
    error: document.getElementById('error-asignatura'),
  },
  fecha: {
    input: inputFecha,
    grupo: document.getElementById('grupo-fecha'),
    error: document.getElementById('error-fecha'),
  },
  prioridad: {
    input: selectPrioridad,
    grupo: document.getElementById('grupo-prioridad'),
    error: document.getElementById('error-prioridad'),
  },
  descripcion: {
    input: textareaDescripcion,
    grupo: document.getElementById('grupo-descripcion'),
    error: document.getElementById('error-descripcion'),
  },
};

let tareas = [];

function cargarTareas() {
  try {
    const datosGuardados = localStorage.getItem(STORAGE_KEY);
    tareas = datosGuardados ? JSON.parse(datosGuardados) : [];
    if (!Array.isArray(tareas)) tareas = [];
  } catch (error) {
    console.error('Error al leer LocalStorage:', error);
    tareas = [];
  }
}

function guardarTareas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}

function obtenerHoyISO() {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return hoy.toISOString().split('T')[0];
}

function normalizarTexto(texto) {
  return texto.trim().toLowerCase();
}

function setEstadoCampo(nombreCampo, esValido, mensaje = '') {
  const campo = campos[nombreCampo];
  campo.grupo.classList.remove('valido', 'invalido');

  if (esValido) {
    campo.grupo.classList.add('valido');
    campo.error.textContent = mensaje || 'Correcto';
  } else {
    campo.grupo.classList.add('invalido');
    campo.error.textContent = mensaje;
  }
}

function limpiarEstadoCampo(nombreCampo) {
  const campo = campos[nombreCampo];
  campo.grupo.classList.remove('valido', 'invalido');
  campo.error.textContent = '';
}

function limpiarEstadosVisuales() {
  Object.keys(campos).forEach(limpiarEstadoCampo);
}

function validarTitulo() {
  const valor = inputTitulo.value.trim();
  const regexTitulo = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.,-]+$/;
  const idEditando = inputId.value;

  if (valor === '') return { ok: false, msg: 'El nombre de la tarea es requerido.' };
  if (valor.length < 3) return { ok: false, msg: 'El nombre debe tener mínimo 3 caracteres.' };
  if (!regexTitulo.test(valor)) return { ok: false, msg: 'Usa solo letras, números, espacios, puntos, comas o guiones.' };

  const existeDuplicado = tareas.some(tarea => {
    const mismoTitulo = normalizarTexto(tarea.titulo) === normalizarTexto(valor);
    const mismaAsignatura = tarea.asignatura === selectAsignatura.value;
    const noEsLaEditada = tarea.id !== idEditando;
    return mismoTitulo && mismaAsignatura && noEsLaEditada;
  });

  if (existeDuplicado) return { ok: false, msg: 'Ya existe una tarea con ese nombre en la misma asignatura.' };
  return { ok: true, msg: 'Nombre válido.' };
}

function validarAsignatura() {
  if (selectAsignatura.value === '') return { ok: false, msg: 'Selecciona una asignatura.' };
  return { ok: true, msg: 'Asignatura seleccionada.' };
}

function validarFecha() {
  const valor = inputFecha.value;
  if (valor === '') return { ok: false, msg: 'La fecha límite es requerida.' };
  if (valor < obtenerHoyISO()) return { ok: false, msg: 'La fecha no puede ser anterior a hoy.' };
  return { ok: true, msg: 'Fecha válida.' };
}

function validarPrioridad() {
  if (selectPrioridad.value === '') return { ok: false, msg: 'Selecciona una prioridad.' };
  return { ok: true, msg: 'Prioridad seleccionada.' };
}

function validarDescripcion() {
  const valor = textareaDescripcion.value.trim();
  const prioridad = selectPrioridad.value;

  if (valor === '') return { ok: false, msg: 'La descripción es requerida.' };
  if (valor.length < 10) return { ok: false, msg: 'La descripción debe tener mínimo 10 caracteres.' };
  if (prioridad === 'Alta' && valor.length < 20) {
    return { ok: false, msg: 'Si la prioridad es alta, la descripción debe tener mínimo 20 caracteres.' };
  }

  return { ok: true, msg: 'Descripción válida.' };
}

function validarFormulario(mostrarFeedback = true) {
  const resultados = {
    asignatura: validarAsignatura(),
    prioridad: validarPrioridad(),
    titulo: validarTitulo(),
    fecha: validarFecha(),
    descripcion: validarDescripcion(),
  };

  if (mostrarFeedback) {
    Object.entries(resultados).forEach(([campo, resultado]) => {
      setEstadoCampo(campo, resultado.ok, resultado.msg);
    });
  }

  return Object.values(resultados).every(resultado => resultado.ok);
}

function generarId() {
  return `tarea_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

function construirObjetoTarea() {
  const idActual = inputId.value || generarId();

  return {
    id: idActual,
    titulo: inputTitulo.value.trim(),
    asignatura: selectAsignatura.value,
    fecha: inputFecha.value,
    prioridad: selectPrioridad.value,
    descripcion: textareaDescripcion.value.trim(),
    completada: tareas.find(tarea => tarea.id === idActual)?.completada || false,
    actualizadaEn: new Date().toLocaleString('es-CL'),
  };
}

function mostrarMensaje(texto, tipo = 'exito') {
  mensajeGlobal.textContent = texto;
  mensajeGlobal.className = `mensaje-global ${tipo}`;

  setTimeout(() => {
    mensajeGlobal.className = 'mensaje-global oculto';
    mensajeGlobal.textContent = '';
  }, 3500);
}

function renderizarTareas() {
  listaTareas.textContent = '';

  const filtro = filtroPrioridad.value;
  const tareasFiltradas = filtro === 'Todas'
    ? tareas
    : tareas.filter(tarea => tarea.prioridad === filtro);

  estadoVacio.classList.toggle('oculto', tareasFiltradas.length > 0);

  tareasFiltradas.forEach(tarea => {
    const tarjeta = document.createElement('article');
    tarjeta.className = `tarjeta-tarea ${tarea.prioridad.toLowerCase()} ${tarea.completada ? 'completada' : ''}`;
    tarjeta.dataset.id = tarea.id;

    const superior = document.createElement('div');
    superior.className = 'tarjeta-superior';

    const bloqueTexto = document.createElement('div');

    const titulo = document.createElement('h3');
    titulo.textContent = tarea.titulo;

    const descripcion = document.createElement('p');
    descripcion.className = 'descripcion-tarea';
    descripcion.textContent = tarea.descripcion;

    const meta = document.createElement('div');
    meta.className = 'meta';

    const badgeAsignatura = document.createElement('span');
    badgeAsignatura.className = 'badge';
    badgeAsignatura.textContent = tarea.asignatura;

    const badgePrioridad = document.createElement('span');
    badgePrioridad.className = 'badge';
    badgePrioridad.textContent = `Prioridad: ${tarea.prioridad}`;

    const badgeFecha = document.createElement('span');
    badgeFecha.className = 'badge';
    badgeFecha.textContent = `Fecha: ${tarea.fecha}`;

    const badgeEstado = document.createElement('span');
    badgeEstado.className = 'badge';
    badgeEstado.textContent = tarea.completada ? 'Completada' : 'Pendiente';

    meta.append(badgeAsignatura, badgePrioridad, badgeFecha, badgeEstado);
    bloqueTexto.append(titulo, meta, descripcion);

    const acciones = document.createElement('div');
    acciones.className = 'acciones-tarea';

    const btnCompletar = document.createElement('button');
    btnCompletar.type = 'button';
    btnCompletar.className = 'btn-completar';
    btnCompletar.dataset.accion = 'completar';
    btnCompletar.textContent = tarea.completada ? 'Marcar pendiente' : 'Completar';

    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'btn-editar';
    btnEditar.dataset.accion = 'editar';
    btnEditar.textContent = 'Editar';

    const btnEliminar = document.createElement('button');
    btnEliminar.type = 'button';
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.dataset.accion = 'eliminar';
    btnEliminar.textContent = 'Eliminar';

    acciones.append(btnCompletar, btnEditar, btnEliminar);
    superior.append(bloqueTexto, acciones);
    tarjeta.append(superior);
    listaTareas.append(tarjeta);
  });

  actualizarResumen();
}

function actualizarResumen() {
  const total = tareas.length;
  const pendientes = tareas.filter(tarea => !tarea.completada).length;
  const completadas = tareas.filter(tarea => tarea.completada).length;

  if (total === 0) {
    resumenTareas.textContent = 'No hay tareas registradas.';
    return;
  }

  resumenTareas.textContent = `${total} tarea(s) registradas · ${pendientes} pendiente(s) · ${completadas} completada(s).`;
}

function resetFormulario() {
  formTarea.reset();
  inputId.value = '';
  btnGuardar.textContent = 'Guardar tarea';
  btnCancelar.classList.add('oculto');
  contadorDescripcion.textContent = '0 caracteres';
  limpiarEstadosVisuales();
}

function guardarDesdeFormulario(evento) {
  evento.preventDefault();

  if (!validarFormulario(true)) {
    mostrarMensaje('Corrige los campos marcados antes de guardar.', 'error');
    return;
  }

  const tarea = construirObjetoTarea();
  const indice = tareas.findIndex(item => item.id === tarea.id);

  if (indice >= 0) {
    tareas[indice] = tarea;
    mostrarMensaje('Tarea actualizada correctamente.');
  } else {
    tareas.push(tarea);
    mostrarMensaje('Tarea guardada correctamente.');
  }

  guardarTareas();
  renderizarTareas();
  resetFormulario();
}

function manejarClickLista(evento) {
  const boton = evento.target.closest('button[data-accion]');
  if (!boton) return;

  const tarjeta = boton.closest('.tarjeta-tarea');
  const id = tarjeta.dataset.id;
  const accion = boton.dataset.accion;

  if (accion === 'eliminar') {
    tareas = tareas.filter(tarea => tarea.id !== id);
    guardarTareas();
    tarjeta.remove();
    renderizarTareas();
    mostrarMensaje('Tarea eliminada correctamente.');
  }

  if (accion === 'editar') {
    cargarTareaEnFormulario(id);
  }

  if (accion === 'completar') {
    tareas = tareas.map(tarea => tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea);
    guardarTareas();
    renderizarTareas();
    mostrarMensaje('Estado de la tarea actualizado.');
  }
}

function cargarTareaEnFormulario(id) {
  const tarea = tareas.find(item => item.id === id);
  if (!tarea) return;

  inputId.value = tarea.id;
  inputTitulo.value = tarea.titulo;
  selectAsignatura.value = tarea.asignatura;
  inputFecha.value = tarea.fecha;
  selectPrioridad.value = tarea.prioridad;
  textareaDescripcion.value = tarea.descripcion;
  contadorDescripcion.textContent = `${tarea.descripcion.length} caracteres`;
  btnGuardar.textContent = 'Actualizar tarea';
  btnCancelar.classList.remove('oculto');
  validarFormulario(true);
  inputTitulo.focus();
}

function validarCampoPorNombre(nombreCampo) {
  const validadores = {
    titulo: validarTitulo,
    asignatura: validarAsignatura,
    fecha: validarFecha,
    prioridad: validarPrioridad,
    descripcion: validarDescripcion,
  };

  const resultado = validadores[nombreCampo]();
  setEstadoCampo(nombreCampo, resultado.ok, resultado.msg);
}

function inicializarEventos() {
  formTarea.addEventListener('submit', guardarDesdeFormulario);
  listaTareas.addEventListener('click', manejarClickLista);
  filtroPrioridad.addEventListener('change', renderizarTareas);
  btnCancelar.addEventListener('click', resetFormulario);

  inputTitulo.addEventListener('input', () => validarCampoPorNombre('titulo'));
  textareaDescripcion.addEventListener('input', () => {
    contadorDescripcion.textContent = `${textareaDescripcion.value.length} caracteres`;
    validarCampoPorNombre('descripcion');
  });
  selectAsignatura.addEventListener('change', () => {
    validarCampoPorNombre('asignatura');
    validarCampoPorNombre('titulo');
  });
  selectPrioridad.addEventListener('change', () => {
    validarCampoPorNombre('prioridad');
    validarCampoPorNombre('descripcion');
  });
  inputFecha.addEventListener('blur', () => validarCampoPorNombre('fecha'));
}

document.addEventListener('DOMContentLoaded', () => {
  inputFecha.min = obtenerHoyISO();
  cargarTareas();
  renderizarTareas();
  inicializarEventos();
});
