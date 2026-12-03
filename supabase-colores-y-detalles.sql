alter table productos add column if not exists colores text[] not null default '{}';
alter table productos add column if not exists detalles text[] not null default '{}';
alter table producto_medios add column if not exists color text;
