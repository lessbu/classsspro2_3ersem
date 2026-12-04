"use strict";

/* ====================================================================
   PLAYGROUND · DOM y eventos  (Programación 2 · Semana 4)

   Cómo se usa
   1. Abre esta carpeta con Live Server y la consola del navegador (F12).
   2. Escribe tu código DENTRO de los bloques { ... } de cada ejercicio.
      Así dos ejercicios pueden usar el mismo nombre (por ejemplo
      "const lista") sin chocar entre sí.
   3. Los comentarios "// TODO" dicen qué se pide. Bórralos al terminar.
   4. Si la consola dice "Cannot read properties of null", imprime la
      búsqueda con console.log(...): casi siempre el id está mal escrito.
   5. Cada recarga deja la página como al principio. Si un ejercicio
      cambia el DOM, comenta el anterior antes de probar el siguiente.

   Este archivo se carga con defer: los elementos del HTML ya existen.
   ==================================================================== */

console.log("Playground cargado:", document.title);


/* ====================================================================
   DATOS · registro de acceso del laboratorio (semana 3)
   Es un solo texto capturado a mano: hay espacios de más, mayúsculas
   mezcladas, eventos vacíos, matrículas mal escritas y tipos que no existen.
   Está al principio y fuera de los bloques para que lo puedas usar desde cualquiera.
   ==================================================================== */
const registro = " 2024101:entrada;2024102 : Entrada;2024103:ENTRADA;;2024104:entrada ;2024101:salida;abc123:entrada;2024105:Entrada;  2024106 :entrada  ;2024102:SALIDA;2024107:baño;2024108:entrada;2024108:entrada;20241:entrada;2024109:Salida;2024110:entrada;;;2024103:salida;2024111;2024112 : ENTRADA ;20241130:entrada;2024104:salida;2024113:entrada;2024101:entrada;2024114:Comida;2024105:SALIDA ;  ;2024115:entrada;2024106:salida;2024116:entrada ;2024117:entrada;2024110:Salida;2024118:entrada;2024112:salida;2024119 :entrada;2024120:ENTRADA;2024121:entrada;2024113:SALIDA;2024122:entrada ;2024123:entrada";


/* ====================================================================
   LUNES 23 · ¿Qué es el DOM? y tipos de nodos
   ==================================================================== */

// 1. DevTools: cambia el texto del h1 desde app.js.
{
  // TODO: document.querySelector("h1").textContent = "otro";
}

// 2. Nodos: ¿por qué childNodes y children no miden lo mismo?
const ul = document.getElementById("lista");
console.log(ul.nodeType, ul.nodeName);
// -> 1, UL
console.log(ul.childNodes.length, ul.children.length);
// -> 7, 3
console.log(ul.firstChild.nodeType);
// -> 3
console.log(ul.firstElementChild.textContent);
// -> Uno

//DEL ELEMENTO PADRE Y A SUS HERMANOS
const activo = document.querySelector(".activo");
console.log(activo.previousElementSibling.textContent);
// uno
console.log(activo.nextElementSibling.textContent);
// Tres
console.log(activo.parentElement.id);
// lista
console.log(activo.closest("ul").tagName);
// UL

//Formas de encontrar un elemento
console.log(document.querySelector("#lista .activo").textContent);
// Dos
console.log(document.querySelectorAll("li").length);
// 3
console.log(document.getElementById("nada"));
// null
document.getElementById("nada")?.textContent;
// typerror : cannot read properties of null 
// sin defer, espera a que el arbol, exista
document.addEventListener("DOMContentLoaded", () => {
  // aqui el DOM ya existe.
  const caja = document.getElementById("caja");
  caja.textContent ="<img src = =x onerror=alert(1)>";
  console.log(caja.innerHTML);
  // &LT; IMG SRC = =X ONERROR=ALERT(1) &GT;
//A
const v = document.getElementByTagName("li");
const f = document.querySelectorAll("li");
document.querySelectoor("li").remove(); 
console.log(v.length, f.length);

//B
const a = document.querySelector(".activo");
console.log(a.nextElementSibling.textContent);
console.log(a.closest("ul").id);

//C
const h = document.querySelector("h1");
console.log(h.nextElementSibling.tagName);
console.log(h.nextSibling.nodeType);

//D
const c = document.getElementById("caja");
c.textContent = "<b>x</b>";
const b = c.children.length;// cambie a por b
c.innerHTML = "<b>x</b>";
console.log(a, c.children.length);

//escuchar lo que hace el usuario.
const btn = document.getElementById("btn");
const salida = document.getElementById("salida");
let clics = 0;
btn.addEventListener("click" , () => {
  clics++;
  salida.textContent = 'Clics: ${clics}';
});
btn.click();
btn.click();
console.log(salida.textContent);
//clics: 2
}

//la trampa de los parentesis.
//mal: ejecuta saludar() ya
btn.addEventListener("click" , saludar());

//Bien: pasa la funcion
btn.addEventListener("click", saludar);
btn.addEventListener("click", () => {
  saludar("Ana");
});

//un escuchador en el padre
const lista = document.getElementById("lista");
lista.addEventListener("click" , (e) => {
  const li = e.target.closest("li");
  if(!li) return;
  li.classList.toggle("activo");
});
lista.children[0].click(); //clic en "uno"
const nuevo = document.createElement("li");
lista.append(nuevo);
nuevo.click(); //creado despues
console.log(lista.querySelectorAll("activo").length);
//3

//ejecuta y predice
//A
let n = 0;
const sube = () => { n++; };
btn.addEventListener("click", sube());
btn.click(); btn.click();
console.log(n);
//prediccion: al dar click el contador sube y se imprime 1
//ejecucion: si imprime 1

//B
let n = 0;
const sube = () => { n++; };
btn.addEventListener("click", sube);
btn.click(); btn.click();
console.log(n);
//prediccion: hace lo mismo que el A
//ejecucion: si hace lo mismo que el A

//C
lista.addEventListener("click", (e) => {
  e.target.closest("li")
    .classList.toggle("activo");
});
lista.children[1].click();
console.log(lista.querySelector(".activo"));
//prediccion: imprime activo al dar click
//ejecucion: imprime activo

//D
document.addEventListener("click", () =>
  console.log("documento"));
lista.addEventListener("click", () =>
  console.log("lista"));
lista.children[0].click();
//prediccion: imprime la palabra documento al dar click
//ejecucion: lista y despues documento



{
  // TODO: const ul = document.getElementById("lista");
  // TODO: imprime ul.childNodes.length, ul.children.length y ul.firstChild.nodeType
}

// 3. Navegar el árbol desde el elemento con la clase "activo".
{
  // TODO: imprime su hermano anterior, su hermano siguiente y su padre.
  // Pista: previousElementSibling, nextElementSibling, parentElement, closest("ul")
}


/* ====================================================================
   MARTES 24 · Seleccionar, contenido y crear nodos
   ==================================================================== */

// 4. Predice antes de ejecutar (casos A a D de la diapositiva).
//construir elementos con codigo.
{
const lista = document.getElementById("lista");
const li = document.createElement("li");
li.textContent = "Cuatro";
li.classList.add("nuevo");
lista.append("nuevo");
console.log(lista.lastElementChild.outerHTML);
// -> <li class="nuevo">Cuatro</li>
lista.children[1].remove(); // quita "Dos"
console.log(lista.children.length);
// -> 3

const frag = document.createDocumentFragment();
["a", "b", "c"].forEach((texto) => {
  const li = document.createElement("li");
  li.textContent = texto;
  frag.append(li);
})
document.getElementById("lista").append(frag);
console.log(document.querySelectorAll("#lista li").length);
// -> 6

const a = document.getElementById("enlace");
console.log(a.getAttribute("href"));

a.setAttribute("target", "_blank");
console.log("a.hasAttribute("target"));

a.removeAttribute("target")
console.log(a.hasAttribute("target"));

console.log(a.id, a.href);
//true false

const campo = document.getElementById("nombre");
campo.value = "Beto";
console.log(campo.value, campo.getAttribute("value"));

const chk = document.getElementById("acepto");
chk.checked = true;
console.log(chk.checked, chk.hasAttribute("checked"));
// true false

const caja = document.getElementById("caja");
caja.style.backgroundColor = "Tomato";
console.log(caja.getAttribute("style"));
// background-color: Tomato;
caja.dataset.usuarioId = 42;
console.log(caja.getAttribute("data-usuario-id"));
// 42
console.log(typeof caja.dataset.usuarioId);
//string
caja.hidden = true ; //oculta el elemento

//QUE IMPRIME?
//A
const campo1 = document.getElementById("nombre");
campo1.value = "Beto";
console.log(campo1.value, campo1.getAttribute("value"));
//prediccion: imprime beto 
//ejecucion:  si imprime beto
//B
const chk2 = document.getElementById("acepto");
chk2.checked = true;
console.log(chk2.checked, chk2.hasAttribute("checked"));
//prediccion: imprime true 
//ejecucion:imprime true y false
//C
const caja3 = document.getElementById("caja");
caja3.classList.add("a" , "b");
caja3.classList.remove("Tarjeta");
console.log(caja3.className);
//prediccion: imprime tarjeta y luego la letra a o b
//ejecucion: imprime las clases que quedaron incluyendo a y b
//D
const caja4 = document.getElementById("caja");
console.log(caja4.classList.toggle("X"));
caja4.classList.toggle("X");
//prediccion: imprime caja y luego X 
//ejecucion:el primer imprime true y el segundo imprime false.

//TRES FUNCIONES QUE CAMBIAN PAGINA.

  // TODO: pega aquí un caso, predice la salida y compárala con la consola.
}

// 5. Taller: tres funciones que construyen.
// 1. crearItem(texto, clase = "")
// Devuelve un <li> con el texto y, si se indica, la clase. No lo inserta.
function crearItem(texto, clase = "") {
  const li = document.createElement("li");
  li.textContent = texto;

  if (clase) {
    li.className = clase;
  }

  return li;
}

// Prueba:
// crearItem("Hi")      -> <li>Hi</li>
// crearItem("Hi", "x") -> <li class="x">Hi</li>

// 2. llenarLista(lista, textos)
// Agrega un <li> por texto con un fragmento y devuelve cuántos agregó.
function llenarLista(lista, textos) {
  const fragmento = document.createDocumentFragment();

  for (const texto of textos) {
    fragmento.appendChild(crearItem(texto));
  }

  lista.appendChild(fragmento);
  return textos.length;
}

// Prueba:
// llenarLista(ul, ["a", "b"]) -> 2

// 3. tablaDeNotas(alumnos)
// Devuelve una <table> con encabezado, la fila con calif menor que 6 lleva la clase reprueba.
function tablaDeNotas(alumnos) {
  const tabla = document.createElement("table");

  // Encabezado
  const filaEncabezado = tabla.insertRow();
  const thNombre = document.createElement("th");
  thNombre.textContent = "Nombre";
  filaEncabezado.appendChild(thNombre);

  const thCalif = document.createElement("th");
  thCalif.textContent = "Calificación";
  filaEncabezado.appendChild(thCalif);

  // Filas de alumnos
  for (const alumno of alumnos) {
    const fila = tabla.insertRow();

    const celdaNombre = fila.insertCell();
    celdaNombre.textContent = alumno.nombre;

    const celdaCalif = fila.insertCell();
    celdaCalif.textContent = alumno.calif;

    if (alumno.calif < 6) {
      fila.className = "reprueba";
    }
  }

  return tabla;
}
// Prueba:
// const t = tablaDeNotas([
//   { nombre: "Ana", calif: 9 },
//   { nombre: "Beto", calif: 5 }
// ]);
// document.body.appendChild(t);
// t.rows.length -> 3
// t.rows[2].className -> "reprueba"
 
//    crearItem(texto, clase = "")   -> devuelve un <li> (no lo inserta)
//    llenarLista(lista, textos)     -> agrega un <li> por texto con un fragmento y devuelve cuántos agregó
//    tablaDeNotas(alumnos)          -> devuelve una <table>; la fila con calif < 6 lleva la clase "reprueba"
//    Todo texto entra con textContent, nunca con innerHTML.
{
  // TODO: function crearItem(texto, clase = "") { ... }
  // TODO: function llenarLista(lista, textos) { ... }
  // TODO: function tablaDeNotas(alumnos) { ... }

  // Pruebas: la lista de la página base ya tiene 3 elementos.
  // llenarLista(document.getElementById("lista"), ["a", "b"]);   // debe devolver 2 y dejar 5
  // const t = tablaDeNotas([{ nombre: "Ana", calif: 9 }, { nombre: "Beto", calif: 5 }]);
  // document.getElementById("tabla-destino").append(t);          // Beto sale en rojo
}



/* ====================================================================
   MIÉRCOLES 25 · Atributos, classList, style y data-*
   ==================================================================== */

// 6. Predice antes de ejecutar (casos A a D de la diapositiva).
// FUNCIÓN 1: ALTERNAR TEMA

function alternarTema() {
    return document.body.classList.toggle("oscuro");
}

// FUNCIÓN 2: MOSTRAR Y OCULTAR

function mostrarOcultar(id) {

    let elemento = document.getElementById(id);

    if (elemento === null) {
        return null;
    }

    elemento.hidden = !elemento.hidden;

    return !elemento.hidden;
}


// FUNCIÓN 3: GUARDAR DATOS

function dato(id, clave, valor = "n/d") {

    let elemento = document.getElementById(id);

    if (elemento === null) {
        return "n/d";
    }

    if (valor !== "n/d") {
        elemento.dataset[clave] = String(valor);
    }

    return elemento.dataset[clave] || "n/d";
}
{
  // TODO: value contra getAttribute("value"), checked contra hasAttribute("checked"), toggle...
}

// 7. Taller: tres funciones que cambian la página.
//    alternarTema()                   -> alterna la clase "oscuro" en body y devuelve si quedó puesta
//    mostrarOcultar(id)               -> alterna hidden del elemento; devuelve si quedó visible, o null si no existe
//    dato(id, clave, valor = "n/d")   -> guarda valor en data-clave y devuelve lo guardado (siempre texto)
{
  // TODO: function alternarTema() { ... }
  // TODO: function mostrarOcultar(id) { ... }
  // TODO: function dato(id, clave, valor = "n/d") { ... }

  // Pruebas en la consola: alternarTema(), mostrarOcultar("caja"), dato("caja", "usuarioId", 42)
}


/* ====================================================================
   JUEVES 26 · Eventos
   ==================================================================== */

// 8. Predice antes de ejecutar (casos A a D de la diapositiva). Usa btn y lista.
{
  // TODO: comprueba la trampa de los paréntesis y el burbujeo.
}

// 9. Taller: contador, tema y detalle (zona "Contador, tema y detalle").
{
  let n = 0;

  const numero = document.getElementById("num");
  const botonMenos = document.getElementById("menos");
  const botonMas = document.getElementById("mas");
  const botonTema = document.getElementById("tema");
  const botonDetalle = document.getElementById("det");
  const detalle = document.getElementById("detalle");

  // Contador: aumenta de uno en uno
  botonMas.addEventListener("click", () => {
    n += 1; 
    numero.textContent = n;
  });

  // Contador: disminuye, pero nunca baja de cero
  botonMenos.addEventListener("click", () => {
    if (n > 0) {
      n -= 1;
      numero.textContent = n;
    }
  });

  // Alterna el tema oscuro
  botonTema.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");
  });

  // Muestra u oculta el detalle
  botonDetalle.addEventListener("click", () => {
    detalle.hidden = !detalle.hidden;
    botonDetalle.textContent = detalle.hidden ? "Mostrar" : "Ocultar";
  });
}
//    ids: menos, mas, num  |  tema  |  det, detalle
//    - El contador no baja de 0 y el número entra con textContent.
//    - El botón de tema alterna la clase "oscuro" en body (el CSS ya existe).
//    - El botón de detalle muestra u oculta el párrafo con hidden
//      y cambia su propio texto entre "Mostrar" y "Ocultar".
{
  // TODO: let n = 0;
  // TODO: document.getElementById("mas").addEventListener("click", ...);
}

// 10. Delegación: un solo escuchador en la lista de la página base.
{
  // TODO: lista.addEventListener("click", (e) => { const li = e.target.closest("li"); ... });
}


/* ====================================================================
   VIERNES 27 · Formularios y validación
   ==================================================================== */

// 11. Taller: validarRegistro(nombre, edad)  (función pura: no toca el DOM)
//     Devuelve "Falta el nombre", "Edad entre 1 y 120" o "Bienvenido, <nombre>".
//     Recuerda: la edad llega como texto; Number("") es 0.
{
  // TODO: function validarRegistro(nombre, edad) { ... }
  // Casos: ("", "20")  ("Ana", "150")  ("Ana", "")  ("Ana", "abc")  ("Ana", "0")  ("Ana", "1")  ("Ana", "120")  ("Ana", "121")
}

// 12. El formulario #reg: preventDefault, llama a validarRegistro y muestra
//     el resultado en #mensaje con textContent. Clase "error" o "ok" con
//     classList.toggle(clase, condición).
{
  // TODO: document.getElementById("reg").addEventListener("submit", (e) => { e.preventDefault(); ... });
}


/* ====================================================================
   TALLER · Lista dinámica (base de la Tarea 4)
   ids: nuevo, agregar, aviso, tareas, pend
   - No acepta texto vacío (aviso con textContent).
   - Crea el li, limpia el campo y devuelve el foco con focus().
   - Un solo escuchador en #tareas: clic alterna "hecho"; el botón × borra.
   - El texto "n pendientes" se actualiza con cada cambio ("1 pendiente" en singular).
   Prueba con: Leer, Escribir y <b>x</b> (debe verse como texto).
   ==================================================================== */
{
  // TODO
}


/* ====================================================================
   RETO · El laboratorio, ahora en pantalla
   ids: lab-form, matricula, lab-msg, lab-cont, dentro
   Reutiliza tus funciones de la semana 3: esMatriculaValida, decidirAcceso,
   limpiarEventos y quienEstaDentro. Pégalas aquí dentro del bloque.
   Capacidad: 12.
   1. dibujar(dentro)   -> un li por matrícula con botón Salir (data-matricula) y el contador "n / 12"
   2. registrar         -> submit, preventDefault, decidirAcceso y mensaje con textContent
   3. salir             -> un solo escuchador en #dentro (delegación y dataset)
   4. estado visual     -> clase "lleno" en el contador; "ok" o "error" en el mensaje
   5. arranque          -> la lista inicial sale de quienEstaDentro(limpiarEventos(registro))
   ==================================================================== */
{
  // TODO
}


/* ====================================================================
   ZONA LIBRE
   Practica aquí lo que quieras. Los elementos #libre y #tabla-destino
   están vacíos para que construyas sin tocar los demás ejercicios.
   ==================================================================== */
{
  // TODO
}