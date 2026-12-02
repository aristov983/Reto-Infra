# Qué modelo ofrece (IaaS, PaaS...) y qué gestionás vos

## Proveedor 1 · Hiperescala: AWS

### Datos

- **Modelo de servicio:** Ofrece principalmente **IaaS** (alquiler de servidores virtuales como Amazon EC2 o Amazon Lightsail), aunque también tiene opciones **PaaS** y bases de datos listas para usar.
- **Qué gestiona AWS:** Todo lo físico: los edificios (centros de datos), las máquinas reales, los cables de red, los discos y el sistema que divide un servidor físico en varios virtuales.
- **Qué gestionás vos:** Si alquilás un servidor virtual (Lightsail o EC2), te entregan una computadora vacía en la nube. Vos tenés que instalar y actualizar el sistema operativo (Linux), configurar la seguridad y los accesos, instalar Node.js para que corra el bot, configurar los certificados de seguridad web (HTTPS), subir el código y encargarte de que el programa no se caiga. Si contratás aparte su base de datos administrada (RDS), AWS se ocupa de mantenerla funcionando y vos solo guardás los pedidos.

### Fuente

- https://aws.amazon.com/es/compliance/shared-responsibility-model/

### Fecha de consulta

- 01/12/2026

## Proveedor 2 · IaaS simple: DigitalOcean

### Datos

- **Modelo de servicio:** Principalmente **IaaS** simple (servidores virtuales llamados *Droplets*), además de algunas herramientas **PaaS** y bases de datos administradas.
- **Qué gestiona DigitalOcean:** Los centros de datos, los servidores físicos, la conexión a internet y el funcionamiento básico de la máquina virtual.
- **Qué gestionás vos:** Al igual que en AWS, al contratar un Droplet recibís un servidor Linux limpio. Queda a tu cargo mantener el sistema operativo al día, configurar el firewall para evitar ataques, instalar Node.js, configurar la salida a internet segura (HTTPS), subir el código del bot y hacer copias de seguridad si no pagás el extra de respaldos automáticos.

### Fuente

- https://www.digitalocean.com/security/shared-responsibility-model

### Fecha de consulta

- 01/12/2026

## Proveedor 3 · PaaS: Railway

### Datos

- **Modelo de servicio:** **PaaS** (Plataforma como Servicio) puro, pensado para subir el código y que funcione sin configurar servidores.
- **Qué gestiona Railway:** Absolutamente toda la parte técnica del servidor: el sistema operativo, las actualizaciones de seguridad, la instalación de Node.js, la dirección web pública con certificado HTTPS automático y el mantenimiento de la base de datos.
- **Qué gestionás vos:** Únicamente el código del bot, las contraseñas o claves de WhatsApp y los datos de los pedidos. No tenés que tocar ni mantener ningún servidor.

### Fuente

- https://docs.railway.com/

### Fecha de consulta

- 01/12/2026

## Resumen para la tabla comparativa

| Proveedor 1 (AWS) | Proveedor 2 (DigitalOcean) | Proveedor 3 (Railway) |
|---|---|---|
| IaaS (Lightsail/EC2) con opciones PaaS: AWS pone la máquina física y vos configurás y mantenés el sistema operativo, seguridad, Node.js, código y datos | IaaS simple (Droplets): DigitalOcean pone el servidor virtual y vos mantenés Linux, seguridad, Node.js, código y datos | PaaS puro: Railway se encarga de todo el servidor y la red; vos solo subís el código del bot, las claves y manejás los datos |
```[cite: 6]
