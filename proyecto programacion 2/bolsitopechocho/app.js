"use strict";

/**
 * bolsitopechocho · Lógica de la tienda
 * Todo el programa vive dentro de iniciar() para evitar variables globales.
 */
function iniciar() {
  // ------------------------------------------------------------
  // 1. Datos de la tienda
  // ------------------------------------------------------------
  const productos = [
    {
      id: 1,
      nombre: "Bolsa grande clásica",
      categoria: "Bolsas grandes",
      precio: 1200,
      stock: 7,
      imagen: "bolsa-grande-clasica.svg",
      insignia: "Icónica"
    },
    {
      id: 2,
      nombre: "Bolsa grande tote",
      categoria: "Bolsas grandes",
      precio: 950,
      stock: 5,
      imagen: "bolsa-grande-tote.svg",
      insignia: "Amplia"
    },
    {
      id: 3,
      nombre: "Bolsa grande elegante",
      categoria: "Bolsas grandes",
      precio: 1500,
      stock: 6,
      imagen: "bolsa-grande-elegante.svg",
      insignia: "Premium"
    },
    {
      id: 4,
      nombre: "Bolsa chica crossbody",
      categoria: "Bolsas chicas",
      precio: 750,
      stock: 10,
      imagen: "bolsa-chica-crossbody.svg",
      insignia: "Versátil"
    },
    {
      id: 5,
      nombre: "Bolsa chica de fiesta",
      categoria: "Bolsas chicas",
      precio: 680,
      stock: 8,
      imagen: "bolsa-chica-fiesta.svg",
      insignia: "Fiesta"
    },
    {
      id: 6,
      nombre: "Bolsa chica con cadena",
      categoria: "Bolsas chicas",
      precio: 820,
      stock: 4,
      imagen: "bolsa-chica-con-cadena.svg",
      insignia: "Tendencia"
    },
    {
      id: 7,
      nombre: "Cartera clásica",
      categoria: "Carteras",
      precio: 450,
      stock: 12,
      imagen: "cartera-clasica.svg",
      insignia: "Esencial"
    },
    {
      id: 8,
      nombre: "Cartera compacta",
      categoria: "Carteras",
      precio: 350,
      stock: 9,
      imagen: "cartera-compacta.svg",
      insignia: "Compacta"
    }
  ];

  const categorias = ["Bolsas grandes", "Bolsas chicas", "Carteras"];
  const carrito = [];
  const pedidosGenerados = [];
  let descuentoActual = 0;
  let cuponActual = "";

  // ------------------------------------------------------------
  // 2. Referencias a elementos del HTML
  // ------------------------------------------------------------
  const catalogoGrid = document.getElementById("catalogo-grid");
  const catalogoVacio = document.getElementById("catalogo-vacio");
  const busqueda = document.getElementById("busqueda");
  const filtroCategoria = document.getElementById("filtro-categoria");
  const resultadoConteo = document.getElementById("resultado-conteo");
  const contadorCarrito = document.getElementById("contador-carrito");
  const carritoLista = document.getElementById("carrito-lista");
  const carritoVacio = document.getElementById("carrito-vacio");
  const botonVaciar = document.getElementById("vaciar-carrito");
  const mensajeCarrito = document.getElementById("mensaje-carrito");
  const subtotalElemento = document.getElementById("subtotal");
  const descuentoElemento = document.getElementById("descuento");
  const descuentoEtiqueta = document.getElementById("descuento-etiqueta");
  const totalElemento = document.getElementById("total");
  const cuponInput = document.getElementById("cupon");
  const botonCupon = document.getElementById("aplicar-cupon");
  const mensajeCupon = document.getElementById("mensaje-cupon");
  const botonFinalizar = document.getElementById("finalizar-pedido");
  const mensajePedido = document.getElementById("mensaje-pedido");
  const codigoPedido = document.getElementById("codigo-pedido");
  const codigoPedidoValor = document.getElementById("codigo-pedido-valor");
  const resumenTabla = document.getElementById("resumen-tabla-envoltura");
  const resumenCuerpo = document.getElementById("resumen-cuerpo");
  const resumenPie = document.getElementById("resumen-pie");
  const resumenCaption = document.getElementById("resumen-caption");
  const resumenVacio = document.getElementById("resumen-vacio");

  // ------------------------------------------------------------
  // 3. Funciones auxiliares
  // ------------------------------------------------------------

  /** Devuelve un precio con formato de pesos mexicanos. */
  function formatearPrecio(valor) {
    const numero = valor.toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return "$" + numero + " MXN";
  }

  /** Busca un producto por su id. */
  function buscarProducto(id) {
    return productos.find(function (producto) {
      return producto.id === id;
    });
  }

  /** Busca una línea del carrito por el id del producto. */
  function buscarLinea(id) {
    return carrito.find(function (linea) {
      return linea.producto.id === id;
    });
  }

  /** Calcula cuántas unidades de un producto hay en el carrito. */
  function unidadesEnCarrito(id) {
    const linea = buscarLinea(id);
    return linea ? linea.cantidad : 0;
  }

  /** Existencias que aún se pueden agregar al carrito. */
  function stockDisponible(producto) {
    return producto.stock - unidadesEnCarrito(producto.id);
  }

  /** Crea una imagen con respaldo por si el archivo no está disponible. */
  function crearImagen(producto, clase) {
    const imagen = document.createElement("img");
    imagen.className = clase;
    imagen.src = "imagenes/" + producto.imagen;
    imagen.alt = producto.nombre;
    imagen.width = 400;
    imagen.height = 400;
    imagen.loading = "lazy";
    imagen.addEventListener("error", function usarRespaldo() {
      imagen.removeEventListener("error", usarRespaldo);
      imagen.src = "imagenes/respaldo.svg";
    });
    return imagen;
  }

  /** Escribe un mensaje y cambia su clase con classList. */
  function mostrarMensaje(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.classList.remove("error", "ok");
    if (tipo === "error" || tipo === "ok") {
      elemento.classList.add(tipo);
    }
  }

  /** Vacía un elemento del DOM sin usar innerHTML. */
  function limpiarElemento(elemento) {
    while (elemento.firstChild) {
      elemento.firstChild.remove();
    }
  }

  /** Agrega las clases visuales según las existencias disponibles. */
  function aplicarClaseStock(elemento, disponible) {
    elemento.textContent = disponible > 0 ? "Disponibles: " + disponible : "Agotado";
    elemento.classList.remove("tarjeta__stock--bajo", "tarjeta__stock--agotado");
    if (disponible === 0) {
      elemento.classList.add("tarjeta__stock--agotado");
    } else if (disponible <= 3) {
      elemento.classList.add("tarjeta__stock--bajo");
    }
  }

  // ------------------------------------------------------------
  // 4. Catálogo
  // ------------------------------------------------------------

  /** Filtra por nombre y categoría. Devuelve un arreglo nuevo. */
  function filtrarProductos(productos, texto, categoria = "todas") {
    const busquedaNormalizada = texto.trim().toLowerCase();
    return productos.filter(function (producto) {
      const coincideNombre = producto.nombre.toLowerCase().includes(busquedaNormalizada);
      const coincideCategoria = categoria === "todas" || producto.categoria === categoria;
      return coincideNombre && coincideCategoria;
    });
  }

  /** Construye la tarjeta de un producto con createElement. */
  function crearTarjeta(producto) {
    const disponible = stockDisponible(producto);
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.dataset.id = String(producto.id);

    const media = document.createElement("div");
    media.className = "tarjeta__media";
    media.appendChild(crearImagen(producto, "tarjeta__imagen"));

    const insignia = document.createElement("span");
    insignia.className = "tarjeta__insignia";
    insignia.textContent = producto.insignia;
    media.appendChild(insignia);

    const cuerpo = document.createElement("div");
    cuerpo.className = "tarjeta__cuerpo";

    const categoria = document.createElement("p");
    categoria.className = "tarjeta__categoria";
    categoria.textContent = producto.categoria;

    const nombre = document.createElement("h3");
    nombre.className = "tarjeta__nombre";
    nombre.textContent = producto.nombre;

    const filaPrecio = document.createElement("div");
    filaPrecio.className = "tarjeta__precio";

    const precio = document.createElement("strong");
    precio.textContent = formatearPrecio(producto.precio);

    const stock = document.createElement("span");
    stock.className = "tarjeta__stock";
    aplicarClaseStock(stock, disponible);

    filaPrecio.append(precio, stock);

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton boton--principal";
    boton.dataset.accion = "agregar";
    boton.dataset.id = String(producto.id);
    boton.textContent = disponible > 0 ? "Agregar al carrito" : "Límite alcanzado";
    boton.disabled = producto.stock === 0;

    cuerpo.append(categoria, nombre, filaPrecio, boton);
    tarjeta.append(media, cuerpo);
    return tarjeta;
  }

  /** Dibuja el catálogo usando un DocumentFragment. */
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

  /** Muestra cuántos productos coinciden con la búsqueda. */
  function actualizarConteo(cantidad) {
    if (cantidad === 1) {
      resultadoConteo.textContent = "1 producto encontrado";
      return;
    }
    resultadoConteo.textContent = cantidad + " productos encontrados";
  }

  /** Lee los controles y vuelve a dibujar el catálogo. */
  function actualizarCatalogo() {
    const lista = filtrarProductos(productos, busqueda.value, filtroCategoria.value);
    renderizarCatalogo(lista);
  }

  // ------------------------------------------------------------
  // 5. Carrito
  // ------------------------------------------------------------

  /** Suma las unidades del carrito para el contador del encabezado. */
  function actualizarContador() {
    let unidades = 0;
    for (const linea of carrito) {
      unidades += linea.cantidad;
    }
    contadorCarrito.textContent = String(unidades);
  }

  /** Calcula el total del carrito y aplica un descuento porcentual. */
  function calcularTotal(carrito, descuento = 0) {
    let subtotal = 0;
    for (const linea of carrito) {
      subtotal += linea.producto.precio * linea.cantidad;
    }
    const porcentaje = Math.min(Math.max(descuento, 0), 100);
    const total = subtotal - (subtotal * porcentaje) / 100;
    return Math.round(total * 100) / 100;
  }

  /** Actualiza subtotal, ahorro y total en el resumen de compra. */
  function actualizarTotales() {
    const subtotal = calcularTotal(carrito);
    const total = calcularTotal(carrito, descuentoActual);
    const ahorro = subtotal - total;
    subtotalElemento.textContent = formatearPrecio(subtotal);
    descuentoElemento.textContent = ahorro > 0 ? "-" + formatearPrecio(ahorro) : formatearPrecio(0);
    totalElemento.textContent = formatearPrecio(total);
    descuentoEtiqueta.textContent = cuponActual === "" ? "" : "(" + cuponActual + ")";
  }

  /** Construye una línea del carrito con sus botones. */
  function crearLineaCarrito(linea) {
    const producto = linea.producto;
    const item = document.createElement("li");
    item.className = "linea";
    item.dataset.id = String(producto.id);

    const info = document.createElement("div");
    info.className = "linea__info";

    const nombre = document.createElement("h3");
    nombre.className = "linea__nombre";
    nombre.textContent = producto.nombre;

    const meta = document.createElement("p");
    meta.className = "linea__meta";
    meta.textContent = linea.cantidad + " × " + formatearPrecio(producto.precio);

    const subtotal = document.createElement("p");
    subtotal.className = "linea__subtotal";
    subtotal.textContent = "Subtotal: " + formatearPrecio(producto.precio * linea.cantidad);

    info.append(nombre, meta, subtotal);

    const acciones = document.createElement("div");
    acciones.className = "linea__acciones";

    const menos = document.createElement("button");
    menos.type = "button";
    menos.className = "boton-cantidad";
    menos.dataset.accion = "quitar";
    menos.dataset.id = String(producto.id);
    menos.textContent = "−";
    menos.setAttribute("aria-label", "Quitar una unidad de " + producto.nombre);

    const cantidad = document.createElement("span");
    cantidad.className = "linea__cantidad";
    cantidad.textContent = String(linea.cantidad);

    const mas = document.createElement("button");
    mas.type = "button";
    mas.className = "boton-cantidad";
    mas.dataset.accion = "agregar";
    mas.dataset.id = String(producto.id);
    mas.textContent = "+";
    mas.setAttribute("aria-label", "Agregar una unidad de " + producto.nombre);
    mas.disabled = producto.stock === 0;

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "linea__eliminar";
    eliminar.dataset.accion = "eliminar";
    eliminar.dataset.id = String(producto.id);
    eliminar.textContent = "Quitar todo";
    eliminar.setAttribute("aria-label", "Quitar " + producto.nombre + " del carrito");

    acciones.append(menos, cantidad, mas, eliminar);
    item.append(crearImagen(producto, "linea__imagen"), info, acciones);
    return item;
  }

  /** Dibuja todas las líneas del carrito. */
  function renderizarCarrito() {
    const fragmento = document.createDocumentFragment();
    limpiarElemento(carritoLista);
    for (const linea of carrito) {
      fragmento.appendChild(crearLineaCarrito(linea));
    }
    carritoLista.appendChild(fragmento);
    carritoVacio.hidden = carrito.length > 0;
    carritoLista.hidden = carrito.length === 0;
    actualizarContador();
    actualizarTotales();
  }

  /** Agrega una unidad respetando el stock del producto. */
  function agregarAlCarrito(id) {
    const producto = buscarProducto(id);
    if (!producto) {
      mostrarMensaje(mensajeCarrito, "El producto seleccionado no existe.", "error");
      return;
    }
    const linea = buscarLinea(id);
    const cantidadActual = linea ? linea.cantidad : 0;
    if (cantidadActual >= producto.stock) {
      const aviso = "No puedes agregar más unidades de " + producto.nombre + ". Solo hay " + producto.stock + " disponibles.";
      mostrarMensaje(mensajeCarrito, aviso, "error");
      return;
    }
    if (linea) {
      linea.cantidad += 1;
    } else {
      carrito.push({ producto: producto, cantidad: 1 });
    }
    mostrarMensaje(mensajeCarrito, "Agregaste " + producto.nombre + " al carrito.", "ok");
    actualizarInterfaz();
  }

  /** Quita una unidad o elimina la línea si ya no queda ninguna. */
  function quitarDelCarrito(id) {
    const linea = buscarLinea(id);
    if (!linea) {
      mostrarMensaje(mensajeCarrito, "Ese producto no está en el carrito.", "error");
      return;
    }
    if (linea.cantidad > 1) {
      linea.cantidad -= 1;
    } else {
      carrito.splice(carrito.indexOf(linea), 1);
    }
    mostrarMensaje(mensajeCarrito, "Quitaste una unidad de " + linea.producto.nombre + ".", "ok");
    actualizarInterfaz();
  }

  /** Elimina por completo un producto del carrito. */
  function eliminarDelCarrito(id) {
    const linea = buscarLinea(id);
    if (!linea) {
      mostrarMensaje(mensajeCarrito, "Ese producto no está en el carrito.", "error");
      return;
    }
    carrito.splice(carrito.indexOf(linea), 1);
    mostrarMensaje(mensajeCarrito, "Quitaste " + linea.producto.nombre + " del carrito.", "ok");
    actualizarInterfaz();
  }

  /** Vacía el carrito con un ciclo while, como pide el proyecto. */
  function vaciarCarrito(carrito) {
    while (carrito.length > 0) {
      carrito.pop();
    }
  }

  /** Acción del botón "Vaciar carrito". */
  function manejarVaciar() {
    if (carrito.length === 0) {
      mostrarMensaje(mensajeCarrito, "El carrito ya está vacío.", "error");
      return;
    }
    vaciarCarrito(carrito);
    descuentoActual = 0;
    cuponActual = "";
    cuponInput.value = "";
    mostrarMensaje(mensajeCupon, "", "");
    mostrarMensaje(mensajeCarrito, "Vaciaste el carrito.", "ok");
    actualizarInterfaz();
  }

  /** Actualiza carrito, totales y catálogo; también el resumen actual. */
  function actualizarInterfaz() {
    renderizarCarrito();
    actualizarCatalogo();
    renderizarResumen(carrito);
  }

  /** Actualiza carrito y catálogo sin borrar el resumen de un pedido. */
  function actualizarCarritoYCatalogo() {
    renderizarCarrito();
    actualizarCatalogo();
  }

  // ------------------------------------------------------------
  // 6. Cupones
  // ------------------------------------------------------------

  /** Devuelve el porcentaje del cupón o 0 si no existe. */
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

  /** Normaliza el código, valida el cupón y actualiza el total. */
  function aplicarCupon() {
    const codigo = cuponInput.value.trim().toUpperCase();
    if (codigo === "") {
      mostrarMensaje(mensajeCupon, "Escribe un cupón antes de aplicarlo.", "error");
      return;
    }
    const descuento = descuentoPorCupon(codigo);
    if (descuento === 0) {
      descuentoActual = 0;
      cuponActual = "";
      actualizarTotales();
      mostrarMensaje(mensajeCupon, "El cupón \"" + codigo + "\" no es válido. Prueba BELLA10, BORSA15 o ESTILO20.", "error");
      return;
    }
    descuentoActual = descuento;
    cuponActual = codigo;
    actualizarTotales();
    mostrarMensaje(mensajeCupon, "Cupón " + codigo + " aplicado: " + descuento + "% de descuento.", "ok");
  }

  // ------------------------------------------------------------
  // 7. Código de pedido
  // ------------------------------------------------------------

  /** Genera un código PED-0000 único con Math.random y do...while. */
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

  /** Cierra la compra, muestra el código y vacía el carrito. */
  function finalizarPedido() {
    if (carrito.length === 0) {
      mostrarMensaje(mensajePedido, "No puedes finalizar un pedido con el carrito vacío.", "error");
      return;
    }
    const codigo = generarCodigoPedido(pedidosGenerados);
    pedidosGenerados.push(codigo);
    renderizarResumen(carrito, codigo);
    const totalPagado = calcularTotal(carrito, descuentoActual);
    codigoPedidoValor.textContent = codigo;
    codigoPedido.hidden = false;
    mostrarMensaje(mensajePedido, "Pedido confirmado por " + formatearPrecio(totalPagado) + ".", "ok");
    vaciarCarrito(carrito);
    descuentoActual = 0;
    cuponActual = "";
    cuponInput.value = "";
    mostrarMensaje(mensajeCupon, "", "");
    mostrarMensaje(mensajeCarrito, "", "");
    actualizarCarritoYCatalogo();
  }

  // ------------------------------------------------------------
  // 8. Resumen por categoría
  // ------------------------------------------------------------

  /** Crea una fila de la tabla de resumen. */
  function crearFilaResumen(categoria, unidades, subtotal) {
    const fila = document.createElement("tr");
    const celdaCategoria = document.createElement("td");
    const celdaUnidades = document.createElement("td");
    const celdaSubtotal = document.createElement("td");
    celdaCategoria.textContent = categoria;
    celdaUnidades.textContent = String(unidades);
    celdaSubtotal.textContent = formatearPrecio(subtotal);
    fila.append(celdaCategoria, celdaUnidades, celdaSubtotal);
    return fila;
  }

  /** Crea la fila de totales del resumen. */
  function crearPieResumen(unidades, dinero) {
    const fila = document.createElement("tr");
    const etiqueta = document.createElement("td");
    const celdaUnidades = document.createElement("td");
    const celdaDinero = document.createElement("td");
    etiqueta.textContent = "Subtotal general";
    celdaUnidades.textContent = String(unidades);
    celdaDinero.textContent = formatearPrecio(dinero);
    fila.append(etiqueta, celdaUnidades, celdaDinero);
    return fila;
  }

  /** Recorre categorías y líneas con ciclos anidados para armar la tabla. */
  function renderizarResumen(carrito, codigo = "") {
    const fragmento = document.createDocumentFragment();
    let totalUnidades = 0;
    let totalDinero = 0;
    limpiarElemento(resumenCuerpo);
    limpiarElemento(resumenPie);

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

    resumenCuerpo.appendChild(fragmento);
    resumenCaption.textContent = codigo === "" ? "Resumen del carrito actual" : "Pedido " + codigo + " · Resumen por categoría";
    resumenVacio.hidden = totalUnidades > 0;
    resumenTabla.hidden = totalUnidades === 0;
    if (totalUnidades > 0) {
      resumenPie.appendChild(crearPieResumen(totalUnidades, totalDinero));
    }
  }

  // ------------------------------------------------------------
  // 9. Eventos
  // ------------------------------------------------------------

  /**
   * Delegación de eventos: un solo escuchador maneja los botones
   * de agregar, quitar y eliminar dentro de todo el contenido principal.
   */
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

  busqueda.addEventListener("input", actualizarCatalogo);
  filtroCategoria.addEventListener("change", actualizarCatalogo);
  document.querySelector("main").addEventListener("click", manejarClic);
  botonVaciar.addEventListener("click", manejarVaciar);
  botonCupon.addEventListener("click", aplicarCupon);
  botonFinalizar.addEventListener("click", finalizarPedido);

  cuponInput.addEventListener("keydown", function aplicarConEnter(evento) {
    if (evento.key === "Enter") {
      evento.preventDefault();
      aplicarCupon();
    }
  });

  // ------------------------------------------------------------
  // 10. Primer dibujo de la página
  // ------------------------------------------------------------
  actualizarCatalogo();
  renderizarCarrito();
  renderizarResumen(carrito);
}

// El script se carga con defer, así que el HTML ya está listo.
iniciar();
