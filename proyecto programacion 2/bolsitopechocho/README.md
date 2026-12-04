# bolsitopechocho

Tienda en línea de bolsas grandes, bolsas chicas y carteras.
**“Tu estilo, en cada detalle.”**

Proyecto final de **Programación 2** de Leslie Isabella Bueno de la Torre (32093) y Paola Jazmín Neave García (33178), hecho con HTML5, CSS3 y JavaScript puro.
No usa frameworks, librerías externas, Node.js, bases de datos ni conexión a internet.

## Archivos

```
bolsitopechocho/
├── index.html              Estructura de la tienda
├── estilos.css             Diseño crema, vino y dorado + diseño adaptable
├── app.js                  Toda la lógica (catálogo, carrito, cupones, pedidos)
├── reporte.md              Reporte del proyecto con capturas y pruebas
├── README.md               Este archivo
├── imagenes/               Ilustraciones SVG realistas de los 8 productos
└── reporte/capturas/       Capturas usadas en el reporte
```

## Cómo ejecutar

1. Abre la carpeta `bolsitopechocho` en Visual Studio Code.
2. Instala la extensión **Live Server** (si aún no la tienes).
3. Haz clic derecho sobre `index.html` y elige **Open with Live Server**.
4. Se abrirá una dirección como `http://127.0.0.1:5500/index.html`.

También funciona abriendo `index.html` con doble clic, ya que todas las imágenes son archivos locales.

## Funcionalidades

- Catálogo de 8 productos con búsqueda por nombre y filtro por categoría.
- Carrito con agregar, quitar una unidad, eliminar producto y control de existencias.
- Cupones `BELLA10`, `BORSA15` y `ESTILO20` con mensajes de error y éxito.
- Códigos de pedido únicos con formato `PED-0000`.
- Resumen por categoría con unidades y subtotal.
- Diseño adaptable a computadora, tableta y celular.

## Antes de entregar

- Verifica que la carpeta `imagenes/` y la carpeta `reporte/` se suban junto con los tres archivos principales.
- Sube todo al repositorio de GitHub de la pareja.

## Notas técnicas

- `"use strict"` al inicio de `app.js` y script cargado con `defer`.
- Todo el programa está dentro de la función `iniciar()`.
- No se usa `innerHTML`: el contenido se crea con `createElement`, `DocumentFragment` y `textContent`.
- El carrito y el catálogo se actualizan sin recargar la página.
