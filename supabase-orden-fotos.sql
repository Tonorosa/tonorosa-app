-- Fotos con fondo primero; las de fondo blanco al final.
begin;

update producto_medios as m set orden = v.orden
from (values
  (204,1),(201,2),(202,3),(203,4),
  (1101,1),(1102,2),(1104,3),(1103,4),(1105,5),(1106,6),
  (101,1),(105,2),(102,3),(103,4),(104,5),
  (401,1),(404,2),(402,3),(403,4),
  (603,1),(604,2),(601,3),(602,4),
  (701,1),(702,2),(705,3),(703,4),(704,5),(706,6)
) as v(id, orden)
where m.id = v.id;

update productos set imagen_url = 'productos/azalea/4.jpg' where slug = 'azalea';
update productos set imagen_url = 'productos/magnolia/3.jpg' where slug = 'magnolia';

commit;
