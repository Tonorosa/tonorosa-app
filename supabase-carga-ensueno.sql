-- Ejecutar después de supabase-tallas-2-a-12-y-whatsapp.sql y supabase-colores-y-detalles.sql
begin;

delete from producto_medios;
delete from producto_tallas;
delete from productos;
delete from colecciones;

insert into colecciones (id, slug, nombre, descripcion, temporada, imagen_url, activa, destacada, orden) values
  (1, 'ensueno', 'Ensueño', 'Un jardín de emociones, donde cada detalle florece.', 'Lanzamiento 2026', 'productos/camelia/5.jpg', true, true, 1);

insert into productos (id, slug, nombre, descripcion, colores, detalles, precio, categoria, coleccion_id, imagen_url, agotado, activo, orden, creado_en) values
  (1, 'camelia', 'Camelia', E'Camelia reúne la calidez de las texturas y la elegancia de las capas en un diseño de inspiración romántica, pensado para destacar con naturalidad.

El conjunto está formado por un vestido de silueta recta y largo midi, con abertura lateral, acompañado de una capa corta superpuesta. Esta pieza superior presenta mangas amplias y un lazo frontal; sus terminaciones en encaje aportan contraste y movimiento. El vestido suma textura y carácter, mientras la combinación de materiales crea una composición armoniosa y llena de matices.

Una propuesta especial para esos días en los que cada detalle cuenta: Camelia combina presencia y delicadeza sin perder la frescura propia de la infancia.', array['Camel', 'Oliva', 'Rosado'], array['Vestido de silueta recta y largo midi', 'Abertura lateral en la falda', 'Bolero corto de diseño envolvente', 'Mangas amplias con transparencias', 'Delicadas terminaciones en encaje', 'Lazo decorativo en la parte frontal']::text[], 165900, 'Conjuntos', 1, 'productos/camelia/1.jpg', false, true, 1, now()),
  (2, 'azalea', 'Azalea', E'Azalea transforma una silueta cómoda en una pieza con encanto propio. Sus líneas amplias y detalles delicados invitan a disfrutar la infancia con libertad y estilo.

Este enterizo sin mangas presenta tirantes anchos y escote cuadrado, con una silueta holgada que cae en perneras amplias. Los paneles y aplicaciones de encaje crean contrastes sobre la prenda y resaltan su construcción, mientras la combinación de texturas enriquece el diseño.

Versátil y lleno de personalidad, Azalea acompaña los movimientos y la espontaneidad de las niñas con un diseño que no pasa inadvertido.', array['Beige', 'Rosado'], array['Enterizo de una sola pieza', 'Tirantes anchos con botones decorativos', 'Escote cuadrado', 'Cuerpo de silueta recta', 'Pernera larga de corte amplio', 'Detalles de volantes en la parte inferior', 'Aplicaciones decorativas de encaje']::text[], 145900, 'Enterizos', 1, 'productos/azalea/1.jpg', false, true, 2, now()),
  (3, 'jazmin', 'Jazmín', E'Jazmín evoca la delicadeza de un jardín en flor. Un conjunto de dos piezas que combina volúmenes fluidos, detalles ornamentales y una estética suave y femenina.

El top, de silueta ligeramente amplia y escote cuadrado, se distingue por sus tirantes adornados con volantes de encaje y pequeños lazos. Se acompaña de un pantalón de pernera recta y amplia, con pretina elástica y cordón ajustable. Las aplicaciones de encaje en la cintura y a lo largo del lateral, junto con las cintas decorativas, aportan relieve y ritmo al diseño.

Con su juego de texturas y adornos, Jazmín acompaña celebraciones, encuentros y momentos cotidianos que merecen un toque extraordinario lleno de dulzura, libertad y un encanto propio.', array['Rosado', 'Camel'], array['Conjunto de dos piezas', 'Blusa de silueta ligeramente acampanada', 'Escote recto', 'Tirantes con volantes de encaje', 'Lazos decorativos en los hombros', 'Pantalón largo de pierna ancha', 'Pretina con elástico y cordón ajustable', 'Aplicaciones de encaje en los laterales del pantalón', 'Pequeños lazos decorativos como detalle de acabado']::text[], 149900, 'Conjuntos', 1, 'productos/jazmin/1.jpg', false, true, 3, now()),
  (4, 'girasol', 'Girasol', E'Girasol es una expresión de dulzura y alegría, un enterizo que evoca la frescura de los días soleados y el encanto de los pequeños detalles.

Su diseño de silueta corta y sin mangas presenta un escote redondeado, enmarcado por delicados volantes que recorren los hombros. La cintura marcada da paso a un short de corte ligeramente amplio, con terminaciones onduladas que aportan movimiento y delicadeza. En la espalda, sus tirantes cruzados y un hermoso lazo ajustable añaden un toque especial que complementa el diseño.

Los sutiles detalles decorativos realzan la prenda, mientras sus acabados cuidadosamente trabajados reflejan una estética romántica y femenina.

Girasol es ese enterizo que acompaña las sonrisas, los juegos y los momentos especiales de la infancia, llenándolos de frescura y encanto.', array['Amarillo', 'Rosado'], array['Silueta corta y sin mangas', 'Escote redondeado con volantes', 'Cintura marcada', 'Short de corte ligeramente amplio', 'Terminaciones con volantes en el bajo', 'Espalda con tirantes cruzados', 'Lazo posterior ajustable', 'Bordados calados y detalles delicados']::text[], 129900, 'Enterizos', 1, 'productos/girasol/1.jpg', false, true, 4, now()),
  (5, 'anturio', 'Anturio', E'Anturio destaca por su sencillez elegante: un vestido que combina una silueta fluida con detalles de encaje y volantes, creando un diseño encantador que destaca por su feminidad y personalidad.

Su caída amplia ofrece movimiento y libertad. El escote cuadrado y los tirantes anchos enmarcan delicadamente el diseño, mientras que las aplicaciones verticales de encaje en el delantero estilizan visualmente la silueta. Su falda incorpora delicados niveles de volantes, realzados con encaje y transparencias que aportan textura, volumen y un acabado romántico.

Una elección encantadora para celebraciones y encuentros en los que la elegancia se expresa a través de los detalles.', array['Palo de rosa', 'Beige', 'Terracota', 'Camel'], array['Silueta amplia y caída fluida', 'Escote cuadrado', 'Tirantes anchos', 'Aplicaciones verticales de encaje en el delantero', 'Falda amplia con niveles de volantes', 'Detalles de encaje y transparencias en la falda', 'Terminaciones delicadas en los bordes']::text[], 149900, 'Vestidos', 1, 'productos/anturio/1.jpg', false, true, 5, now()),
  (6, 'magnolia', 'Magnolia', E'Magnolia evoca la dulzura de los jardines en flor a través de un diseño lleno de movimiento, delicadeza y encanto. Un vestido que combina la elegancia de las líneas verticales con detalles románticos que hacen de cada momento algo especial.

Su silueta de corte evasé y largo asimétrico destaca por un cuerpo de caída fluida y tirantes anchos, realzados con delicadas aplicaciones decorativas. La falda, de vuelo ligero, incorpora un delicado juego de capas con transparencias, encajes y volantes que aportan movimiento y volumen al diseño. Sus franjas verticales le dan contraste, mientras los acabados de encaje en el bajo completan su estética romántica.

Magnolia es un vestido pensado para celebrar la magia de crecer, acompañando esos momentos memorables con una combinación de delicadeza, movimiento y elegancia.', array['Rosado', 'Amarillo trigo'], array['Silueta evasé de caída fluida', 'Diseño sin mangas', 'Tirantes anchos con detalles decorativos', 'Estampado de franjas verticales', 'Falda con vuelo y largo asimétrico', 'Capas inferiores con transparencias', 'Aplicaciones de encaje y volantes', 'Terminaciones delicadas en el bajo']::text[], 219900, 'Vestidos', 1, 'productos/magnolia/1.jpg', false, true, 6, now()),
  (7, 'primavera', 'Primavera', E'Primavera es una celebración de la dulzura y la imaginación, un vestido que combina detalles románticos con un toque divertido y lleno de personalidad. Su diseño transmite frescura y alegría, convirtiendo cada momento en una pequeña ocasión para florecer.

Su silueta de corte recto y largo sobre la rodilla destaca por un cuerpo de líneas sencillas, acompañado de mangas cortas tipo mariposa confeccionadas en delicado encaje. La falda incorpora un acabado de doble volante que aporta movimiento y volumen, realzado con terminaciones de encaje que mantienen la armonía del diseño. En el centro, una aplicación decorativa de conejita en tono fucsia añade un acento encantador y divertido que contrasta con la suavidad del vestido.

Primavera es ese vestido que invita a jugar, sonreír y disfrutar cada instante, combinando la delicadeza de los detalles con la espontaneidad propia de la infancia.', array['Rosado', 'Amarillo'], array['Silueta de corte recto', 'Largo sobre la rodilla', 'Mangas cortas tipo mariposa', 'Aplicaciones de encaje en las mangas', 'Falda con doble volante', 'Terminaciones decorativas en encaje', 'Aplicación frontal de conejita en contraste fucsia', 'Diseño de inspiración romántica con un toque divertido']::text[], 129900, 'Vestidos', 1, 'productos/primavera/1.jpg', false, true, 7, now()),
  (8, 'dalia', 'Dalia', E'Dalia es una combinación de frescura, estilo y delicadeza, un conjunto que celebra la personalidad de cada niña a través de prendas versátiles y detalles que marcan la diferencia.

Está compuesto por una blusa de silueta corta, cuello redondo y mangas cortas ligeramente amplias, con un diseño posterior que sorprende por su abertura circular y delicados lazos ajustables. Se complementa con un pantalón de tiro alto y pernera amplia, cuya silueta de caída fluida aporta movimiento y estiliza el conjunto. Sus detalles laterales de encaje y delicados lazos decorativos en las piernas añaden un toque romántico, mientras los bolsillos posteriores completan el diseño con un acabado funcional.

Dalia es ideal para niñas que disfrutan expresar su estilo con naturalidad, sin dejar de lado la comodidad y el encanto de los pequeños detalles.', array['Rosado'], array['Conjunto de dos piezas', 'Blusa corta de cuello redondo', 'Mangas cortas de acabado ligeramente amplio', 'Espalda con abertura circular y lazos ajustables', 'Pantalón de tiro alto', 'Pernera amplia y silueta de caída fluida', 'Detalles laterales de encaje', 'Lazos decorativos en las piernas', 'Bolsillos posteriores']::text[], 175900, 'Conjuntos', 1, 'productos/dalia/1.jpg', false, true, 8, now()),
  (9, 'rocio', 'Rocío', E'Rocío combina frescura, delicadeza y un aire desenfadado en un conjunto pensado para niñas que disfrutan expresando su personalidad a través de cada detalle. Su tonalidad rosa y sus acabados especiales crean una combinación encantadora, perfecta para lucir con estilo y naturalidad.

Está compuesto por una camisa de silueta ligeramente holgada, cuello clásico y cierre frontal con botones. Sus mangas largas con puños aportan un acabado elegante, mientras los flecos laterales y posteriores añaden textura, movimiento y un toque distintivo al diseño. Se complementa con un short de tiro medio, pretina con elástico posterior y bolsillos laterales, que favorecen una silueta cómoda y relajada.

Rocío es ese conjunto que combina la inspiración clásica de una camisa con detalles modernos y llenos de personalidad, ideal para acompañar desde los planes cotidianos hasta las ocasiones especiales.', array['Rosado', 'Beige'], array['Conjunto de dos piezas', 'Camisa de silueta ligeramente holgada', 'Cuello camisero clásico', 'Cierre frontal con botones', 'Mangas largas con puños', 'Aplicaciones de flecos en laterales y espalda', 'Short de tiro medio', 'Pretina con elástico en la parte posterior', 'Bolsillos laterales']::text[], 155900, 'Conjuntos', 1, 'productos/rocio/1.jpg', false, true, 9, now()),
  (10, 'clavel', 'Clavel', E'Delicado, romántico y lleno de encanto. El vestido Clavel es una invitación a disfrutar la magia de los pequeños momentos con un estilo que enamora. Su suave tono rosa, los detalles bordados y los delicados acabados de encaje crean una combinación encantadora. El gran lazo blanco en la cintura, acompañado de sus largas cintas, se convierte en el detalle protagonista de una prenda pensada para hacer especial cada ocasión.

Un vestido para crear recuerdos inolvidables y hacer florecer la dulzura de cada niña.', array['Rosado', 'Blanco'], array['Escote cuadrado con delicados detalles de encaje', 'Mangas cortas con terminación de volantes', 'Cuerpo con bordados calados que aportan delicadeza', 'Cintura decorada con un gran lazo blanco y cintas largas', 'Falda con diseño de volantes y terminaciones de encaje']::text[], 179900, 'Vestidos', 1, 'productos/clavel/1.jpg', false, true, 10, now()),
  (11, 'azucena', 'Azucena', E'Elegancia, dulzura y encanto se unen en Azucena, un vestido que celebra la belleza de los detalles sencillos. Su diseño de líneas delicadas y silueta con vuelo transmite frescura y romanticismo. Los lazos laterales aportan un toque especial y femenino, mientras que el delicado acabado de la falda realza su movimiento, creando una prenda encantadora para acompañar momentos inolvidables.

Una creación pensada para brillar con naturalidad, donde cada detalle convierte la sencillez en algo extraordinario.', array['Beige', 'Rosado', 'Negro'], array['Escote cuadrado que aporta un toque elegante', 'Mangas cortas con diseño ligeramente amplio', 'Lazos decorativos laterales con largas cintas', 'Falda con silueta ligeramente acampanada', 'Volante inferior con delicados detalles de encaje']::text[], 175900, 'Vestidos', 1, 'productos/azucena/1.jpg', false, true, 11, now()),
  (12, 'lirio', 'Lirio', E'Delicadeza, encanto y movimiento en un conjunto que enamora a primera vista. Lirio combina el blanco y el rosa empolvado en una propuesta llena de detalles especiales, perfecta para acompañar los momentos más bonitos de la infancia.

Su blusa blanca de silueta ligeramente holgada destaca por sus mangas con volumen, delicados bordados y terminaciones de encaje. Un lazo lateral aporta un toque encantador que hace la diferencia. Se complementa con una falda rosa de pretina elástica, silueta ligeramente evasé y un volante en el ruedo, adornado con bordados y encaje.

Un conjunto para crear recuerdos bonitos, celebrar momentos especiales y disfrutar la infancia con estilo.', array['Camel', 'Beige', 'Rosado'], array['Conjunto de dos piezas: blusa y falda', 'Blusa con escote redondo y mangas cortas con volumen', 'Bordados y encajes decorativos', 'Lazo lateral en la blusa', 'Falda corta con pretina elástica', 'Volante inferior que aporta movimiento']::text[], 159900, 'Conjuntos', 1, 'productos/lirio/1.jpg', false, true, 12, now()),
  (13, 'margarita', 'Margarita', E'Frescura, dulzura y un toque de alegría se encuentran en Margarita, un conjunto que destaca por su delicada combinación de amarillo pastel y blanco. Una propuesta encantadora, llena de detalles especiales, perfecta para niñas que disfrutan vestir con estilo y naturalidad.

Está compuesto por una blusa amarilla de silueta ligeramente holgada, escote redondo y mangas cortas con vuelo, adornadas con delicados bordados y terminaciones de encaje. Sus detalles decorativos en encaje blanco, que recorren los hombros y el frente, aportan un contraste especial y un acabado muy femenino. Se complementa con un pantalón blanco de silueta amplia y caída relajada, que aporta movimiento y comodidad.

Un conjunto lleno de luz y encanto, ideal para paseos, celebraciones y esos momentos especiales que merecen un look inolvidable.', array['Amarillo', 'Verde', 'Rosado'], array['Conjunto de dos piezas: blusa y pantalón', 'Blusa de escote redondo', 'Mangas cortas con vuelo', 'Detalles bordados y terminaciones de encaje', 'Aplicaciones decorativas de encaje blanco', 'Pantalón largo de silueta amplia']::text[], 169900, 'Conjuntos', 1, 'productos/margarita/1.jpg', false, true, 13, now()),
  (14, 'gerbera', 'Gerbera', E'Dulzura, frescura y encanto se unen en Gerbera, un conjunto de dos piezas que destaca por su delicada combinación de rosa pastel y blanco. Su diseño lleno de volantes, lazos y detalles de encaje crea una propuesta romántica y encantadora, perfecta para acompañar los días más especiales de la infancia.

Está compuesto por una blusa de tirantes delgados, escote recto y botones decorativos en el frente. Sus delicados lazos ajustables en los hombros aportan un detalle especial, mientras que los volantes superpuestos en blanco, con bordados y terminaciones de encaje, crean movimiento y textura. Se complementa con un pantalón largo de silueta amplia y relajada, que aporta comodidad y libertad de movimiento.

Gerbera: un conjunto que enamora por sus detalles y combina comodidad con un estilo delicado y lleno de personalidad. Ideal para paseos, celebraciones y momentos especiales.', array['Rosado', 'Beige', 'Camel'], array['Conjunto de dos piezas: blusa y pantalón', 'Blusa de tirantes delgados', 'Lazos decorativos ajustables en los hombros', 'Botones decorativos en el frente', 'Volantes superpuestos en contraste blanco', 'Detalles bordados y terminaciones de encaje', 'Pantalón largo de silueta amplia']::text[], 149900, 'Conjuntos', 1, 'productos/gerbera/1.jpg', false, true, 14, now()),
  (15, 'orquidea', 'Orquídea', '', array['Rosado', 'Beige'], '{}', 0, 'Conjuntos', 1, 'productos/orquidea/1.jpg', false, false, 15, now());

insert into producto_tallas (producto_id, talla_id, agotado)
select p.id, t.id, false from productos p cross join tallas t where t.activa;

insert into producto_medios (id, producto_id, tipo, url, alt, orden, color) values
  (101, 1, 'imagen', 'productos/camelia/1.jpg', 'Camelia en color Camel', 1, 'Camel'),
  (102, 1, 'imagen', 'productos/camelia/2.jpg', 'Camelia en color Oliva', 2, 'Oliva'),
  (103, 1, 'imagen', 'productos/camelia/3.jpg', 'Camelia en color Oliva', 3, 'Oliva'),
  (104, 1, 'imagen', 'productos/camelia/4.jpg', 'Camelia en color Oliva', 4, 'Oliva'),
  (105, 1, 'imagen', 'productos/camelia/5.jpg', 'Camelia', 5, null),
  (201, 2, 'imagen', 'productos/azalea/1.jpg', 'Azalea en color Beige', 1, 'Beige'),
  (202, 2, 'imagen', 'productos/azalea/2.jpg', 'Azalea en color Beige', 2, 'Beige'),
  (203, 2, 'imagen', 'productos/azalea/3.jpg', 'Azalea en color Beige', 3, 'Beige'),
  (204, 2, 'imagen', 'productos/azalea/4.jpg', 'Azalea en color Rosado', 4, 'Rosado'),
  (301, 3, 'imagen', 'productos/jazmin/1.jpg', 'Jazmín en color Rosado', 1, 'Rosado'),
  (302, 3, 'imagen', 'productos/jazmin/2.jpg', 'Jazmín en color Rosado', 2, 'Rosado'),
  (303, 3, 'imagen', 'productos/jazmin/3.jpg', 'Jazmín en color Camel', 3, 'Camel'),
  (304, 3, 'imagen', 'productos/jazmin/4.jpg', 'Jazmín en color Camel', 4, 'Camel'),
  (305, 3, 'imagen', 'productos/jazmin/5.jpg', 'Jazmín en color Camel', 5, 'Camel'),
  (306, 3, 'imagen', 'productos/jazmin/6.jpg', 'Jazmín en color Camel', 6, 'Camel'),
  (401, 4, 'imagen', 'productos/girasol/1.jpg', 'Girasol en color Amarillo', 1, 'Amarillo'),
  (402, 4, 'imagen', 'productos/girasol/2.jpg', 'Girasol en color Amarillo', 2, 'Amarillo'),
  (403, 4, 'imagen', 'productos/girasol/3.jpg', 'Girasol en color Amarillo', 3, 'Amarillo'),
  (404, 4, 'imagen', 'productos/girasol/4.jpg', 'Girasol en color Amarillo', 4, 'Amarillo'),
  (501, 5, 'imagen', 'productos/anturio/1.jpg', 'Anturio en color Palo de rosa', 1, 'Palo de rosa'),
  (502, 5, 'imagen', 'productos/anturio/2.jpg', 'Anturio en color Palo de rosa', 2, 'Palo de rosa'),
  (601, 6, 'imagen', 'productos/magnolia/1.jpg', 'Magnolia en color Rosado', 1, 'Rosado'),
  (602, 6, 'imagen', 'productos/magnolia/2.jpg', 'Magnolia en color Rosado', 2, 'Rosado'),
  (603, 6, 'imagen', 'productos/magnolia/3.jpg', 'Magnolia en color Rosado', 3, 'Rosado'),
  (604, 6, 'imagen', 'productos/magnolia/4.jpg', 'Magnolia en color Rosado', 4, 'Rosado'),
  (701, 7, 'imagen', 'productos/primavera/1.jpg', 'Primavera en color Rosado', 1, 'Rosado'),
  (702, 7, 'imagen', 'productos/primavera/2.jpg', 'Primavera en color Rosado', 2, 'Rosado'),
  (703, 7, 'imagen', 'productos/primavera/3.jpg', 'Primavera en color Rosado', 3, 'Rosado'),
  (704, 7, 'imagen', 'productos/primavera/4.jpg', 'Primavera en color Rosado', 4, 'Rosado'),
  (705, 7, 'imagen', 'productos/primavera/5.jpg', 'Primavera en color Amarillo', 5, 'Amarillo'),
  (706, 7, 'imagen', 'productos/primavera/6.jpg', 'Primavera en color Amarillo', 6, 'Amarillo'),
  (801, 8, 'imagen', 'productos/dalia/1.jpg', 'Dalia en color Rosado', 1, 'Rosado'),
  (802, 8, 'imagen', 'productos/dalia/2.jpg', 'Dalia en color Rosado', 2, 'Rosado'),
  (803, 8, 'imagen', 'productos/dalia/3.jpg', 'Dalia en color Rosado', 3, 'Rosado'),
  (901, 9, 'imagen', 'productos/rocio/1.jpg', 'Rocío en color Rosado', 1, 'Rosado'),
  (902, 9, 'imagen', 'productos/rocio/2.jpg', 'Rocío en color Rosado', 2, 'Rosado'),
  (903, 9, 'imagen', 'productos/rocio/3.jpg', 'Rocío en color Rosado', 3, 'Rosado'),
  (904, 9, 'imagen', 'productos/rocio/4.jpg', 'Rocío en color Rosado', 4, 'Rosado'),
  (905, 9, 'imagen', 'productos/rocio/5.jpg', 'Rocío en color Rosado', 5, 'Rosado'),
  (906, 9, 'imagen', 'productos/rocio/6.jpg', 'Rocío en color Rosado', 6, 'Rosado'),
  (907, 9, 'imagen', 'productos/rocio/7.jpg', 'Rocío en color Rosado', 7, 'Rosado'),
  (1001, 10, 'imagen', 'productos/clavel/1.jpg', 'Clavel en color Rosado', 1, 'Rosado'),
  (1002, 10, 'imagen', 'productos/clavel/2.jpg', 'Clavel en color Rosado', 2, 'Rosado'),
  (1003, 10, 'imagen', 'productos/clavel/3.jpg', 'Clavel en color Rosado', 3, 'Rosado'),
  (1004, 10, 'imagen', 'productos/clavel/4.jpg', 'Clavel en color Rosado', 4, 'Rosado'),
  (1101, 11, 'imagen', 'productos/azucena/1.jpg', 'Azucena en color Beige', 1, 'Beige'),
  (1102, 11, 'imagen', 'productos/azucena/2.jpg', 'Azucena en color Beige', 2, 'Beige'),
  (1103, 11, 'imagen', 'productos/azucena/3.jpg', 'Azucena en color Beige', 3, 'Beige'),
  (1104, 11, 'imagen', 'productos/azucena/4.jpg', 'Azucena en color Negro', 4, 'Negro'),
  (1105, 11, 'imagen', 'productos/azucena/5.jpg', 'Azucena en color Negro', 5, 'Negro'),
  (1106, 11, 'imagen', 'productos/azucena/6.jpg', 'Azucena en color Negro', 6, 'Negro'),
  (1201, 12, 'imagen', 'productos/lirio/1.jpg', 'Lirio', 1, null),
  (1202, 12, 'imagen', 'productos/lirio/2.jpg', 'Lirio', 2, null),
  (1203, 12, 'imagen', 'productos/lirio/3.jpg', 'Lirio', 3, null),
  (1204, 12, 'imagen', 'productos/lirio/4.jpg', 'Lirio', 4, null),
  (1205, 12, 'imagen', 'productos/lirio/5.jpg', 'Lirio', 5, null),
  (1301, 13, 'imagen', 'productos/margarita/1.jpg', 'Margarita en color Amarillo', 1, 'Amarillo'),
  (1302, 13, 'imagen', 'productos/margarita/2.jpg', 'Margarita en color Amarillo', 2, 'Amarillo'),
  (1303, 13, 'imagen', 'productos/margarita/3.jpg', 'Margarita en color Amarillo', 3, 'Amarillo'),
  (1304, 13, 'imagen', 'productos/margarita/4.jpg', 'Margarita en color Amarillo', 4, 'Amarillo'),
  (1305, 13, 'imagen', 'productos/margarita/5.jpg', 'Margarita en color Amarillo', 5, 'Amarillo'),
  (1306, 13, 'imagen', 'productos/margarita/6.jpg', 'Margarita en color Amarillo', 6, 'Amarillo'),
  (1307, 13, 'imagen', 'productos/margarita/7.jpg', 'Margarita en color Amarillo', 7, 'Amarillo'),
  (1401, 14, 'imagen', 'productos/gerbera/1.jpg', 'Gerbera en color Rosado', 1, 'Rosado'),
  (1402, 14, 'imagen', 'productos/gerbera/2.jpg', 'Gerbera en color Rosado', 2, 'Rosado'),
  (1403, 14, 'imagen', 'productos/gerbera/3.jpg', 'Gerbera en color Rosado', 3, 'Rosado'),
  (1501, 15, 'imagen', 'productos/orquidea/1.jpg', 'Orquídea en color Beige', 1, 'Beige'),
  (1502, 15, 'imagen', 'productos/orquidea/2.jpg', 'Orquídea en color Rosado', 2, 'Rosado'),
  (1503, 15, 'imagen', 'productos/orquidea/3.jpg', 'Orquídea', 3, null),
  (1504, 15, 'imagen', 'productos/orquidea/4.jpg', 'Orquídea', 4, null);

commit;
