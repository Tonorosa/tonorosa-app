delete from producto_tallas where talla_id in (select id from tallas where nombre in ('14', '16'));
update tallas set activa = false where nombre in ('14', '16');
update configuracion set whatsapp = '573186830058' where id = 1;
