begin;

delete from carrusel_slides;

insert into carrusel_slides (id, tipo, url, url_movil, titulo, subtitulo, texto_boton, enlace, orden, activo) values
  (1, 'imagen', 'productos/carrusel/1.jpg', 'productos/carrusel/1-movil.jpg', 'Colección Ensueño', 'Un jardín de emociones, donde cada detalle florece.', 'Ver colección', '/colecciones/ensueno', 1, true),
  (2, 'imagen', 'productos/carrusel/2.jpg', 'productos/carrusel/2-movil.jpg', 'Vestidos para soñar', 'Encajes, volantes y colores suaves para sus días especiales.', 'Ver vestidos', '/catalogo?categoria=Vestidos', 2, true),
  (3, 'imagen', 'productos/carrusel/3.jpg', 'productos/carrusel/3-movil.jpg', 'Conjuntos con encanto', 'Piezas que combinan entre sí y brillan juntas.', 'Ver conjuntos', '/catalogo?categoria=Conjuntos', 3, true);

commit;
