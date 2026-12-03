begin;

update productos
set
  descripcion = E'Orquídea reúne dulzura y delicadeza en un conjunto de aire romántico, pensado para los días en que cada detalle cuenta.

Una blusa sin mangas con bordado calado floral y volante superpuesto de encaje, junto a una falda corta de vuelo suave con encaje en el ruedo y un bolsillo decorado. Un diseño que acompaña juegos y celebraciones con ternura y personalidad.',
  detalles = array[
    'Conjunto de dos piezas: blusa y falda.',
    'Blusa sin mangas con cuello redondo.',
    'Bordado calado floral.',
    'Volante de encaje en el bajo de la blusa.',
    'Falda corta de vuelo suave.',
    'Encaje bordado en el ruedo y en el bolsillo.',
    'Incluye accesorio para el cabello a juego.'
  ]::text[]
where slug = 'orquidea';

update productos
set detalles = array_append(detalles, 'Incluye accesorio para el cabello a juego.')
where not ('Incluye accesorio para el cabello a juego.' = any(detalles));

commit;
