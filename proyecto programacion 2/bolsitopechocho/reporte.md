# bolsitopechocho — Reporte del proyecto final

**Materia:** Programación 2 (24COP-3103)
**Proyecto:** Mini-tienda en el navegador
**Tema:** Bolsas y carteras
**Fecha:** 4 de diciembre de 2026

---

## Portada

| Dato | Información |
|------|-------------|
| Tienda | **bolsitopechocho** — “Tu estilo, en cada detalle” |
| Integrante 1 | Leslie Isabella Bueno de la Torre |
| Matrícula 1 | 32093 |
| Integrante 2 | Paola Jazmín Neave García |
| Matrícula 2 | 33178 |
| Repositorio | GitHub (lo publica el equipo) |

> **Entrega:** subir la carpeta completa al repositorio de GitHub de la pareja.

![Portada de bolsitopechocho](reporte/capturas/01-portada.png)

---

## 1. Catálogo

**Qué hace.** Muestra los ocho productos de la tienda en tarjetas con nombre, categoría, precio en pesos mexicanos, existencias disponibles y botón para agregar al carrito. Las existencias que se muestran ya descuentan las unidades que el usuario tiene en el carrito.

**Dónde está.** Archivo `app.js`, arreglo `productos` (línea 11) y funciones `crearTarjeta()` (línea 218) y `renderizarCatalogo()` (línea 270). Los estilos están en `estilos.css`, bloque “Catálogo”.

**Cómo se cumple.** Cada tarjeta se crea con `createElement`, se guarda en un `DocumentFragment` y lleva su atributo `data-id`. No se usa `innerHTML`.

**Imágenes.** Los ocho productos usan ilustraciones SVG locales con degradados, textura de piel, brillos, costuras y sombra de estudio. Se ven realistas, cargan al instante y funcionan sin conexión a internet.

```js
function renderizarCatalogo(lista) {
  const fragmento = document.createDocumentFragment();
  limpiarElemento(catalogoGrid);
  for (const producto of lista) {
    fragmento.appendChild(crearTarjeta(producto));
  }
  catalogoGrid.appendChild(fragmento);
  catalogoVacio.hidden = lista.length > 0;
  catalogoGrid.hidden = lista.length === 0;
  actualizarConteo(lista.length);
}
```

![Catálogo de los ocho productos](reporte/capturas/02-catalogo.png)

---

## 2. Búsqueda y filtro

**Qué hace.** Permite buscar por nombre (evento `input`) y filtrar por categoría con un `select`. Si no hay coincidencias, aparece un mensaje. El contador indica cuántos productos se encontraron.

**Dónde está.** Archivo `app.js`, función `filtrarProductos(productos, texto, categoria = "todas")` (línea 208), `actualizarCatalogo()` (línea 292) y los escuchadores de eventos al final del archivo.

**Cómo se cumple.** Se normaliza el texto con `trim()` y `toLowerCase()`, y se compara con `includes()`. La categoría se valida contra el valor del `select`; `"todas"` desactiva ese filtro.

```js
function filtrarProductos(productos, texto, categoria = "todas") {
  const busquedaNormalizada = texto.trim().toLowerCase();
  return productos.filter(function (producto) {
    const coincideNombre = producto.nombre.toLowerCase().includes(busquedaNormalizada);
    const coincideCategoria = categoria === "todas" || producto.categoria === categoria;
    return coincideNombre && coincideCategoria;
  });
}
```

![Búsqueda “bolsa” y filtro “Bolsas chicas”](reporte/capturas/03-busqueda-filtro.png)

---

## 3. Carrito de compras

**Qué hace.** Permite agregar, quitar una unidad o eliminar por completo un producto. Cada línea muestra nombre, cantidad, precio unitario y subtotal. El total se actualiza al instante y el contador del encabezado suma las unidades.

**Dónde está.** Archivo `app.js`, funciones `crearLineaCarrito()` (línea 333), `renderizarCarrito()` (línea 394), `agregarAlCarrito()` (línea 408), `quitarDelCarrito()` (línea 431), `eliminarDelCarrito()` (línea 448) y `calcularTotal(carrito, descuento = 0)` (línea 311).

**Cómo se cumple.** Un solo escuchador de `click` sobre `<main>` atiende todos los botones mediante delegación de eventos y `dataset`. El stock se controla comparando la cantidad del carrito contra `producto.stock`; si se intenta superar, se muestra un mensaje con la clase `error`.

```js
function calcularTotal(carrito, descuento = 0) {
  let subtotal = 0;
  for (const linea of carrito) {
    subtotal += linea.producto.precio * linea.cantidad;
  }
  const porcentaje = Math.min(Math.max(descuento, 0), 100);
  const total = subtotal - (subtotal * porcentaje) / 100;
  return Math.round(total * 100) / 100;
}
```

**Delegación de eventos:**

```js
function manejarClic(evento) {
  const boton = evento.target.closest("[data-accion]");
  if (!boton) {
    return;
  }
  const accion = boton.dataset.accion;
  const id = Number(boton.dataset.id);
  if (accion === "agregar") {
    agregarAlCarrito(id);
  } else if (accion === "quitar") {
    quitarDelCarrito(id);
  } else if (accion === "eliminar") {
    eliminarDelCarrito(id);
  }
}
```

![Carrito con dos productos y tres unidades](reporte/capturas/04-carrito.png)

---

## 4. Cupones de descuento

**Qué hace.** El campo de cupón acepta `BELLA10` (10 %), `BORSA15` (15 %) y `ESTILO20` (20 %). El código se normaliza con `trim()` y `toUpperCase()`. Un cupón válido muestra un mensaje de éxito y actualiza el total; uno vacío o incorrecto muestra un mensaje de error.

**Dónde está.** Archivo `app.js`, funciones `descuentoPorCupon(codigo)` (línea 498) y `aplicarCupon()` (línea 512). El resultado se refleja en `actualizarTotales()` (línea 322).

**Cómo se cumple.** `descuentoPorCupon()` usa `switch` con tres casos y un `default` que devuelve `0`. La clase del mensaje se cambia con `classList` (`ok` o `error`).

```js
function descuentoPorCupon(codigo) {
  switch (codigo) {
    case "BELLA10":
      return 10;
    case "BORSA15":
      return 15;
    case "ESTILO20":
      return 20;
    default:
      return 0;
  }
}
```

![Cupón BELLA10 aplicado correctamente](reporte/capturas/05-cupon.png)

---

## 5. Código de pedido

**Qué hace.** El botón “Finalizar pedido” genera un código con formato `PED-0000`, lo muestra en pantalla, guarda el código para que no se repita y vacía el carrito. Con el carrito vacío no permite finalizar y muestra un mensaje de error.

**Dónde está.** Archivo `app.js`, funciones `generarCodigoPedido(pedidos)` (línea 537), `finalizarPedido()` (línea 549) y `vaciarCarrito(carrito)` (línea 459).

**Cómo se cumple.**
- `Math.random()` y `Math.floor()` generan un número entre 0 y 9999.
- `padStart(4, "0")` completa el formato `PED-0000`.
- Un ciclo `do...while` repite la generación mientras el código ya exista en `pedidosGenerados`.
- El carrito se vacía con un ciclo `while`.
- El resumen del pedido se dibuja **antes** de vaciar el carrito, para que la tabla permanezca visible.

```js
function generarCodigoPedido(pedidos) {
  let codigo = "";
  let repetido = true;
  do {
    const numero = Math.floor(Math.random() * 10000);
    codigo = "PED-" + String(numero).padStart(4, "0");
    repetido = pedidos.includes(codigo);
  } while (repetido);
  return codigo;
}
```

```js
function vaciarCarrito(carrito) {
  while (carrito.length > 0) {
    carrito.pop();
  }
}
```

![Pedido confirmado con código PED-0000](reporte/capturas/06-pedido.png)

---

## 6. Resumen por categoría

**Qué hace.** Muestra una tabla con las categorías que tienen productos en el pedido, la cantidad de unidades compradas y el subtotal por categoría. Incluye una fila final con el subtotal general.

**Dónde está.** Archivo `app.js`, funciones `crearFilaResumen()` (línea 575), `crearPieResumen()` (línea 588) y `renderizarResumen(carrito, codigo = "")` (línea 601). La tabla se define en `index.html` y se estiliza en `estilos.css`.

**Cómo se cumple.** Se usan dos ciclos anidados: el exterior recorre el arreglo `categorias` y el interior recorre las líneas del carrito. Las filas se crean con `createElement` y se insertan con un `DocumentFragment`; la tabla se limpia con `remove()`.

```js
for (const categoria of categorias) {
  let unidades = 0;
  let subtotal = 0;
  for (const linea of carrito) {
    const coincide = linea.producto.categoria === categoria;
    unidades += coincide ? linea.cantidad : 0;
    subtotal += coincide ? linea.producto.precio * linea.cantidad : 0;
  }
  totalUnidades += unidades;
  totalDinero += subtotal;
  if (unidades > 0) {
    fragmento.appendChild(crearFilaResumen(categoria, unidades, subtotal));
  }
}
```

![Resumen por categoría del pedido](reporte/capturas/07-resumen.png)

---

## 7. Tabla de cumplimiento de la rúbrica

| Criterio de la rúbrica | Puntos | Evidencia en el código | Comprobación |
|------------------------|:------:|------------------------|--------------|
| Funciones propias con retorno | 12.5 | `filtrarProductos()` devuelve un arreglo; `calcularTotal()` devuelve un número; `descuentoPorCupon()` devuelve un porcentaje; `generarCodigoPedido()` devuelve un código. | Pruebas 2, 4 y 11 |
| Funciones predefinidas | 7.5 | `trim`, `toLowerCase`, `includes`, `filter`, `find`, `toLocaleString`, `padStart`, `Math.random`, `Math.floor`, `Math.min`, `Math.max`. | Todo el código y pruebas |
| Switch o while bien aplicado | 10 | `switch` en `descuentoPorCupon()`; `do...while` en `generarCodigoPedido()`; `while` en `vaciarCarrito()` y `limpiarElemento()`. | Pruebas 7, 11 y 12 |
| Ámbito y sin globales innecesarias | 10 | Todo el programa está dentro de `iniciar()`; solo se ejecuta `iniciar();` al final. | Revisión de `app.js` |
| Legibilidad y comentarios | 10 | Secciones numeradas, nombres descriptivos, comentarios en cada bloque y funciones pequeñas. | Revisión de `app.js` |
| Manipulación del DOM | 10.5 | `createElement`, `DocumentFragment`, `classList`, `dataset` y `remove()` en catálogo, carrito y tabla. | Capturas y código |
| Eventos y respuesta al usuario | 10.5 | `input` para búsqueda, `change` para categoría y un solo `click` delegado para agregar/quitar. | Pruebas 2, 3 y 4 |
| Validación y mensajes de error | 7 | Stock excedido, cupón inválido/vacío y carrito vacío, con mensajes `error`/`ok`. | Pruebas 6, 8 y 9 |
| Texto del usuario con `textContent` | 7 | Ningún uso de `innerHTML`; todos los textos se asignan con `textContent`. | Revisión de `app.js` |
| Demostración en el proyector | 15 | Guion de la sección 4.2 del documento de la materia. | Pendiente de la exposición |

---

## 8. Pruebas realizadas

Las pruebas se ejecutaron en el navegador con la página abierta mediante Live Server (y también con el archivo local). La consola no mostró errores.

| # | Entrada / acción | Resultado esperado | Resultado obtenido |
|---|------------------|--------------------|--------------------|
| 1 | Abrir la tienda | Se muestran los 8 productos y 3 categorías | ✅ 8 tarjetas, 3 categorías |
| 2 | Buscar “cartera” | Solo las dos carteras | ✅ “Cartera clásica” y “Cartera compacta” (2 resultados) |
| 3 | Buscar “zzz” | Mensaje de sin resultados | ✅ “No encontramos resultados” |
| 4 | Filtrar “Carteras” | Solo productos de esa categoría | ✅ 2 tarjetas de categoría Carteras |
| 5 | Agregar productos al carrito | Líneas con nombre, cantidad y subtotal; total actualizado | ✅ Carrito con 2 líneas, total $3,150.00 MXN |
| 6 | Agregar 6 veces “Bolsa grande elegante” y una vez más | Se permite llegar a 6 y se impide la séptima | ✅ Mensaje: “No puedes agregar más unidades… Solo hay 6 disponibles.” |
| 7 | Aplicar `BELLA10` sobre $3,150.00 | 10 % de descuento y total $2,835.00 | ✅ Descuento -$315.00 y total $2,835.00 |
| 8 | Aplicar `BORSA15` y `ESTILO20` sobre $1,650.00 | 15 % y 20 % respectivamente | ✅ $1,402.50 y $1,320.00 |
| 9 | Aplicar `BELLA99` | Mensaje de error y descuento en cero | ✅ “El cupón … no es válido”; total sin descuento |
| 10 | Aplicar cupón vacío | Mensaje de error | ✅ “Escribe un cupón antes de aplicarlo.” |
| 11 | Finalizar con carrito vacío | No se genera pedido y aparece error | ✅ “No puedes finalizar un pedido con el carrito vacío.” |
| 12 | Finalizar un pedido de $3,150.00 con `BELLA10` | Código `PED-0000`, total $2,835.00 y carrito vacío | ✅ Código `PED-8554`, total $2,835.00, contador en 0 |
| 13 | Generar 30 pedidos seguidos | Todos los códigos con formato y sin repetirse | ✅ 30 códigos, 30 únicos, formato `PED-####` |
| 14 | Revisar resumen del pedido | Filas por categoría con unidades y subtotal | ✅ Bolsas grandes: 2 / $2,400.00; Bolsas chicas: 1 / $750.00 |
| 15 | Abrir la consola (F12) | Sin errores | ✅ 0 errores |
| 16 | Provocar una imagen faltante | La página sigue funcionando con imagen de respaldo | ✅ `crearImagen()` cambia a `imagenes/respaldo.svg` |

---

## 9. Conclusión

Lo más difícil fue mantener sincronizados tres elementos que cambian al mismo tiempo: las existencias de las tarjetas, las líneas del carrito y el resumen por categoría. Se resolvió con una función central, `actualizarInterfaz()`, que vuelve a dibujar el carrito y el catálogo después de cada cambio, y con una función independiente, `renderizarResumen()`, que se ejecuta antes de vaciar el carrito al finalizar el pedido. Así la tabla del pedido permanece visible aunque el carrito quede vacío.

El segundo reto fue evitar códigos repetidos sin usar estructuras avanzadas. Se solucionó con un arreglo `pedidosGenerados` y un ciclo `do...while` que vuelve a generar el código mientras ya exista. Finalmente, se cuidó que todo el DOM se construyera con `createElement`, `textContent` y `DocumentFragment`, sin `innerHTML`, para cumplir las reglas técnicas de la materia.

---

## 10. Cómo ejecutar el proyecto

1. Abrir la carpeta `bolsitopechocho` en Visual Studio Code.
2. Instalar la extensión **Live Server** si no está instalada.
3. Hacer clic derecho sobre `index.html` y elegir **Open with Live Server**.
4. El navegador abrirá la tienda en una dirección similar a `http://127.0.0.1:5500/index.html`.

También se puede abrir `index.html` directamente con doble clic; la tienda funciona sin internet porque las imágenes son archivos SVG locales.
