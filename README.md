# AeroPark — Proyecto de desarrollo web

Proyecto académico individual de una web de reserva de parking en aeropuerto, realizado con HTML5, CSS3, Bootstrap 5.3 y JavaScript.

## 1. Requisitos
- Navegador actualizado.
- Conexión a Internet para cargar Bootstrap desde CDN y la imagen remota de portada.
- No necesita servidor ni base de datos.

## 2. Cómo ejecutar
1. Descarga y descomprime el proyecto.
2. Abre la carpeta `aeropark`.
3. Abre `index.html` en el navegador.
4. Pulsa **Reservar plaza**, completa todos los campos y confirma.
5. Se mostrará el justificante de reserva. Los datos se guardan en `localStorage` del navegador.

También puedes abrir la carpeta con Visual Studio Code y utilizar la extensión Live Server.

## 3. Páginas y plantillas utilizadas
- `index.html`: plantilla tipo landing page con hero, navegación, tarjetas de servicios y sección de pasos.
- `reservar.html`: plantilla tipo checkout con formulario por secciones y resumen lateral del precio.
- `confirmacion.html`: plantilla tipo justificante/factura con tabla de detalles e impresión.

Son tres estructuras de página diferenciadas, personalizadas con una hoja de estilos común.

## 4. Componentes y contenidos Bootstrap
- Navbar responsive y botón toggler.
- Sistema de rejilla `container`, `row` y `col-*`.
- Cards, badges, botones y alertas.
- Formularios y validación visual.
- Tabla responsive.
- Utilidades de espaciado, alineación, color y tipografía.

## 5. Contenidos CSS del temario
- Selectores de etiquetas (`body`, `a`), clases (`.service-card`) y pseudoclases (`:hover`, `:focus`).
- Variables CSS en `:root`.
- Texto: `font-family`, `font-size`, `font-weight`, `line-height`, `text-transform`.
- Imágenes: `width`, `height`, `object-fit`, `border-radius`.
- Contenedores: `width`, `max-width`, `padding`, `margin`, `display`, `position`, `box-sizing`.
- Tablas: bordes, relleno, fondos alternos y cabecera.
- Responsive design mediante media queries.
- Estilos de impresión con `@media print`.

## 6. Funcionalidades JavaScript
- Cálculo de duración y precio según modalidad y fechas.
- Validación de campos obligatorios y coherencia de fechas.
- Generación de localizador de reserva.
- Almacenamiento y lectura de datos con `localStorage`.
- Renderizado del justificante y opción de imprimir.

## 7. Comentarios y GitHub
El código contiene comentarios explicativos. Para entregar:
1. Crea un repositorio público llamado `aeropark`.
2. Sube las carpetas `css`, `js` y los archivos HTML y README.
3. Incluye en la entrega la URL del repositorio.
4. No subas datos personales reales: utiliza datos ficticios en las pruebas.

## 8. Nota académica
La web es una simulación de reserva. No hay disponibilidad real, pasarela de pago, envío de correos ni emisión de facturas fiscales. El cálculo de precio es ilustrativo.
