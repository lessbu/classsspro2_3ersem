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
// -> 1 UL
console.log(ul.childNodes.length, ul.children.length);
// -> 7 3
console.log(ul.firstChild.nodeType);
// -> 3
console.log(ul.firstElementChild.textContent);
// -> Uno

const activo = document.querySelector(".activo");

console.log(activo.previousElementSibling.textContent);
// -> Uno
console.log(activo.nextElementSibling.textContent);
// -> Tres
console.log(activo.parentElement.id);
// -> lista
console.log(activo.closest("ul").tagName);
// -> UL
console.log(document.querySelector("#lista .activo").textContent);
// -> Dos
console.log(document.querySelectorAll("li").length)
// -> 3

/*
console.log(document.getElementById("nada"));
// -> null
document.getElementById("nada").textContent;
// -> TypeError: Canont read proporties of null
// -> Sin defer, espera a que el árbol exista:
document.addEventListener("DOMContentLoaded", () => {
  //aquí el DOM ya existe
});*/

const caja = document.getElementById("caja");
caja.textContent = "<img src = x onerror=alert(1)>";
console.log(caja.innerHTML);
// -> &lt, img src = x onerror=alert(1)&gt;

//A
const v = document.getElementsByTagName("li");
const f = document.querySelectorAll("li");
document.querySelector("li").remove();
console.log(v.length)
// -> Predecir:  Imprime en tu consola cuantos elementos hay
// -> Resultado: Imprime 2

//B
const a = document.querySelector(".activo");
console.log(a.nextElementSibling.textContent);
console.log(a.closest("ul").id);
// -> Predecir: Imprime Tres
// -> Resultado: Imprime Tres

//C
const h = document.querySelector("h1");
console.log(h.nextElementSibling.tagName);
console.log(h.nextSibling.nodeType);
// Predecir: Imprime lista y UL
// Resultado: Si imprime eso

//D
const c = document.getElementById("caja");
c.textContent = "<b>x</b>";
const e = c.children.length;
c.innerHTML = "<b>x</b>";
console.log(e, c.children.length);
// Predecir -> Imprime 3 y 0 1
// Resultado -> Imprime 3 y 0 1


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

// llenarLista(lista, textos)


// tablaDeNotas(alunos)

 
  // TODO: pega aquí un caso, predice la salida y compárala con la consola.
}

// 5. Taller: tres funciones que construyen.

//crearItem(texto, clase = "")


function crearItem(texto, clase){

  const li = document.createElement("li");
  li.textContent = texto;

  if(clase){    
  }

  return li
}

document.getElementById("lista").append(crearItem("Victoriño"));

// LLenar Lista

console.log(ul.children.length, ["a", "b"])
// -> 2

//Tabla de notas

function tablaDeNotas(alumnos) {
  const t = document.createElement("table");
  t.insertRow().innerHTML = "<th>Nombre</th><th>Calif</th>";
  alumnos.forEach(({ nombre, calif }) => {
    const f = t.insertRow();
    f.insertCell().textContent = nombre;
    f.insertCell().textContent = calif;
    if (calif < 6) f.className = "reprueba";
  });
  return t;
}

console.log("script cargado");

const miTabla = tablaDeNotas([
  { nombre: "Ana", calif: 9 },
  { nombre: "Beto", calif: 5 },
]);

console.log(miTabla);
document.body.appendChild(miTabla);

console.log(miTabla.rows.length)
//3
console.log(miTabla.rows[2].className)
//reprueba



const b = document.getElementById("enlace");
console.log(a.getAttribute("href"));
// -> htpps://example.com
b.setAttribute("target", "_blank");
console.log(b.hasAttribute("target"));
//true
b.removeAttribute("target")
console.log(b.hasAttribute("target"));
// false
console.log(b.id, b.href);
// -> enlace https: //example.com/

const campo = document.getElementById("nombre");
campo.value = "Beto";
console.log(campo.value, campo.getAttribute("value"));
// -> Beto Ana
const chk = document.getElementById("acepto");
chk.checked = true;
console.log(chk.checked, chk.hasAttribute("checked"));
// true false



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
{

/*const caja = document.getElementById("caja");
caja.style.backgroundColor = "Tomato";
console.log(caja.getAttribute("style"));
// background-color: Tomato;
caja.dataset.usuarioId = 42;
console.log(caja.getAttribute("data-usuario-id"));
// 42
console.log(typeof caja.dataset.usuarioId);
//string
caja.hidden = true ; //oculta el elemento*/

//QUE IMPRIME?
//A
const campo = document.getElementById("nombre");
campo.value = "Beto";
console.log(campo.value, campo.getAttribute("value"));
//prediccion: imprime beto 
//ejecucion: Imprime beto Ana 

//B
const chk = document.getElementById("acepto");
chk.checked = true;
console.log(chk.checked, chk.hasAttribute("checked"));
//prediccion: imprime true 
//ejecucion: imprime True False
//C
/*const caja =
document.getElementById("caja");
caja.classList.add("a" , "b");
caja.classList.remove("Tarjeta");
console.log(caja.className);
//prediccion: imprime tarjeta y luego la letra a o b
//ejecucion: Imprime a y b*/
//D
const caja = document.getElementById("caja");
console.log(caja.classList.toggle("caja"));
caja.classList.toggle("caja");
//prediccion: imprime caja y luego X 
//ejecucion: Imprime Regresa True y False

  // TODO: value contra getAttribute("value"), checked contra hasAttribute("checked"), toggle...
}

// 7. Taller: tres funciones que cambian la página.
//    alternarTema()                   -> alterna la clase "oscuro" en body y devuelve si quedó puesta
function alternarTema(){
const body = document.body;
body.classList.toggle("oscuro")
return body.classList.contains("oscuro")
}

console.log(alternarTema())

//    mostrarOcultar(id)    //           -> alterna hidden del elemento; devuelve si quedó visible, o null si no existe
function mostrarOcultar(id){
  const caja = document.getElementById(id);

  if(document.getElementById(id) === null){
     return null
  }

  caja.classList.toggle("caja");

  return caja.classList.contains("caja")
}

console.log(mostrarOcultar("caja"));
// -> false
console.log(mostrarOcultar("caja"));
// -> true
console.log(mostrarOcultar("nada"))
// -> null

//    dato(id, clave, valor = "n/d")   -> guarda valor en data-clave y devuelve lo guardado (siempre texto)

function dato(id, clave, valor =""){
let elemento = document.getElementById(id);
elemento.dataset[clave] = valor;
return elemento.dataset[clave];
}
console.log(dato("caja", "usuarioId", 42));
// -> "42"
console.log(dato("caja", "rol"));
// -> "n/d"

const btn = document.getElementById("btn");
const salida = document.getElementById("salida");
let clics = 0;
btn.addEventListener("click", () => {
 clics++;
 salida.textContent = `Clics: ${clics}`;
});
btn.click(); //simula un clic
btn.click();
console.log(salida.textContent);
// -> Clics:2


/*
//Mal: ejecuta saludar() ya
btn.addEventListener("click", saludar());
// saludar() corre al registrar
// y al hacer clic no pasa nada */

/*
//Bien: pasa la función
btn.addEventListener("click", saludar);
btn.addEventListener("click", () => {
  saludar("Ana");
});*/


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
