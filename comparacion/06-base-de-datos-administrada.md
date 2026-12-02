# Base de datos administrada: ¿la tiene? ¿cuánto cuesta?

**Responsable: Nicolas Diaz** 

## Proveedor 1 · Hiperescala: AWS

### Datos

- **¿La tiene?** **Sí.** Amazon RDS (PostgreSQL, MySQL, MariaDB, SQL Server, etc.) y también Aurora.
- **Opción más chica:** RDS for PostgreSQL en **db.t4g.micro**, Single-AZ.
- **Costo aproximado (solo la instancia, on-demand):**
  - us-east-1 (Virginia): ~USD 12/mes.
  - sa-east-1 (São Paulo, la más cercana a Uruguay): ~USD 25/mes.
  - Aparte se cobran el almacenamiento, los backups que pasen lo incluido y la transferencia de datos.
- **Modelo de cobro:** por hora de instancia, desde que se crea hasta que se detiene o borra.
- **Ojo:** las instancias T4g/T3 corren en modo *Unlimited*: si el promedio de CPU de 24 h pasa la línea base, se cobran créditos de CPU extra.
- **Free Tier:** con el Free plan, RDS se puede usar con los créditos en **db.t3.micro y db.t4g.micro** (MySQL, PostgreSQL, MariaDB, SQL Server). Las cuentas creadas antes del 15/07/2025 tienen el esquema viejo: 750 h/mes durante 12 meses.
- **Lo que gestiona AWS:** parches, backups automáticos, monitoreo y alta disponibilidad (Multi-AZ, pagando más).

### Fuente

- https://aws.amazon.com/rds/postgresql/pricing/
- https://aws.amazon.com/rds/pricing/
- https://aws.amazon.com/rds/free/
- https://aws.amazon.com/free/database/
- https://www.bytebase.com/dbcost/rds/instance/db.t4g.micro/ (sitio de terceros que resume los precios; confirmar con la calculadora oficial: https://calculator.aws/)

### Fecha de consulta

- 02/12/2026

## Proveedor 2 · IaaS simple: DigitalOcean

### Datos

- **¿La tiene?** **Sí.** DigitalOcean Managed Databases (PostgreSQL, MySQL, Valkey/Caching, MongoDB, Kafka, OpenSearch).
- **Opción más chica:** cluster PostgreSQL de **un solo nodo, 1 GiB de RAM**: **desde USD 15/mes**.
- **Almacenamiento extra:** USD 0,215 por GiB por mes.
- **Alta disponibilidad:** desde USD 30/mes el nodo primario de 2 GiB / 1 vCPU, más al menos un nodo standby al mismo precio.
- **Réplicas de solo lectura:** desde USD 15/mes.
- **Backups:** el anuncio original de DO dice que los backups diarios están incluidos sin costo. La página de precios actual no lo aclara.
- **Trial:** los USD 200 de crédito del trial se pueden usar en Managed Databases (ver archivo 03).

### Fuente

- https://docs.digitalocean.com/products/databases/postgresql/details/pricing/
- https://www.digitalocean.com/pricing/managed-databases
- https://try.digitalocean.com/managed-databases-postgresql
- https://www.digitalocean.com/blog/announcing-managed-databases-for-postgresql

### Fecha de consulta

- 02/12/2026

## Proveedor 3 · PaaS: Railway

### Datos

- **¿La tiene?** **Sí, a medias.** Se puede agregar PostgreSQL (también MySQL, Redis, MongoDB) con un clic en el proyecto (*Create → Database*). Pero no es un producto aparte con precio fijo: es un **servicio más del proyecto**, preconfigurado para correr la base de datos.
- **Costo:** **no tiene precio fijo**. Se cobra por uso igual que cualquier servicio:
  - RAM: USD 10 por GB/mes.
  - CPU: USD 20 por vCPU/mes.
  - Almacenamiento (volumen): USD 0,15 por GB/mes.
  - Egress: USD 0,05 por GB.
  - Todo se cobra por minuto.
- **Límites de almacenamiento por plan:** Free 0,5 GB por volumen; Hobby 5 GB por volumen; Pro más (ampliable).
- **En la práctica:** una base chica entra dentro de los USD 5 de uso incluidos en el plan Hobby (USD 5/mes), junto con el bot, si el consumo es bajo.
- **Ojo:** al ser un servicio preconfigurado, hay menos funciones "administradas" que en RDS o DO (alta disponibilidad, réplicas, etc.).

### Fuente

- https://docs.railway.com/pricing
- https://docs.railway.com/pricing/plans
- https://docs.railway.com/reference/pricing
- https://station.railway.com/questions/postgres-pricing-question-d64cad37 (foro oficial de Railway: las bases son servicios preconfigurados con el mismo modelo de precio)
- https://station.railway.com/questions/hobby-plan-is-volume-storage-limit-5-f29be926 (foro oficial: límites de volumen por plan)

### Fecha de consulta

- 02/12/2026

## Resumen para la tabla comparativa

| | AWS | DigitalOcean | Railway |
|---|---|---|---|
| ¿Tiene BD administrada? | Sí (RDS / Aurora) | Sí (Managed Databases) | Sí, como servicio preconfigurado del proyecto |
| Opción más chica | RDS PostgreSQL db.t4g.micro | 1 nodo, 1 GiB RAM | Servicio Postgres según uso |
| Costo mensual | ~USD 12 (Virginia) / ~USD 25 (São Paulo), más almacenamiento | Desde USD 15 | Por uso (USD 0,15/GB de volumen + RAM/CPU); puede entrar en los USD 5 del Hobby |
| ¿Gratis con el trial/free? | Sí, con los créditos del Free plan | Sí, con los USD 200 del trial | Free plan: volumen de 0,5 GB |
