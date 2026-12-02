# Pasos para ir de un repo de GitHub a una URL pública

**Responsable: Emmanuel Aristov** 

> Todos los datos se consultaron el **02/12/2026**.

## Proveedor 1 · Hiperescala: AWS

### Datos

AWS no tiene un "conectá tu repo y listo" sencillo para backends:

- **App Runner** (el servicio que hacía eso) **dejó de aceptar clientes nuevos el 30/04/2026**. Una cuenta nueva ya no lo puede usar.
- AWS recomienda como reemplazo **ECS Express Mode**, pero no lee el repo directamente: necesita una **imagen de contenedor ya subida** (en Amazon ECR o en otro registry).

**Camino A: VM (EC2), el más directo para el bot**

1. Crear la cuenta de AWS y elegir la región.
2. Lanzar una instancia **EC2** (Ubuntu), crear o descargar el par de claves SSH y, en el *Security Group*, abrir el puerto 22 (SSH) y el puerto del bot (80/443 o el que use).
3. Conectarse por SSH usando la IP pública de la instancia.
4. Instalar git y el runtime del bot (Node/Python), o Docker.
5. `git clone https://github.com/<usuario>/<repo>.git`, instalar dependencias y cargar las variables de entorno (token del bot, etc.).
6. Dejarlo corriendo como servicio (systemd, pm2 o `docker compose up -d`) para que se reinicie solo.
7. La URL pública es la **IP pública / DNS público de EC2**. Para que no cambie al reiniciar, asignar una **Elastic IP**. Para HTTPS hace falta un dominio y un certificado (por ejemplo Nginx + Let's Encrypt).

**Camino B: contenedor con ECS Express Mode**

1. Agregar un `Dockerfile` al repo.
2. Construir la imagen y subirla a **Amazon ECR** (a mano o con GitHub Actions).
3. En la consola de ECS, crear un servicio **Express Mode** indicando la URI de la imagen, el *task execution role* y el *infrastructure role*.
4. AWS crea el servicio en Fargate con load balancer, HTTPS y una URL del tipo `https://<servicio>.ecs.<region>.on.aws/`.
5. Para el deploy automático en cada push existe la acción oficial `aws-actions/amazon-ecs-deploy-express-service`.

**Dificultad:** alta comparada con las otras dos (permisos IAM, red, security groups).

### Fuente

- https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html
- https://aws.amazon.com/apprunner/
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-overview.html
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-create-full.html
- https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-getting-started.html
- https://github.com/aws-actions/amazon-ecs-deploy-express-service
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html

### Fecha de consulta

- 02/12/2026

## Proveedor 2 · IaaS simple: DigitalOcean

### Datos

**Camino con Droplet (VM)**

1. Crear la cuenta y subir la clave SSH pública al panel (Settings → Security → Add SSH Key).
2. *Create → Droplet*: elegir la imagen (Ubuntu), el plan (el más chico arranca en USD 4/mes), el datacenter y la clave SSH.
3. Copiar la **IP pública** del Droplet desde el panel y conectarse: `ssh root@<IP>`.
4. (Recomendado) Crear un usuario no-root y activar el firewall.
5. Instalar git y el runtime del bot (o Docker).
6. `git clone https://github.com/<usuario>/<repo>.git`, instalar dependencias y configurar las variables de entorno.
7. Dejarlo corriendo como servicio (systemd, pm2 o Docker) para que sobreviva a reinicios.
8. La URL pública es la **IP del Droplet**. Para HTTPS, apuntar un dominio a esa IP y poner Nginx + Let's Encrypt.

**Alternativa:** DigitalOcean también tiene **App Platform** (su PaaS), que despliega directo desde un repo de GitHub, pero eso ya no es IaaS.

**Dificultad:** media (hay que administrar el servidor, pero es una sola VM sin la complejidad de AWS).

### Fuente

- https://docs.digitalocean.com/products/droplets/getting-started/quickstart/
- https://docs.digitalocean.com/products/droplets/getting-started/recommended-droplet-setup/
- https://docs.digitalocean.com/products/droplets/how-to/connect-with-ssh/
- https://www.digitalocean.com/community/tutorials/how-to-host-a-node-js-app-on-digital-ocean
- https://www.digitalocean.com/pricing

### Fecha de consulta

- 02/12/2026

## Proveedor 3 · PaaS: Railway

### Datos

1. Crear la cuenta en Railway y vincularla con GitHub (si no está vinculada, Railway lo pide).
2. Dashboard → **New Project** → **Deploy from GitHub repo**.
3. Buscar y elegir el repo del bot.
4. Elegir **Deploy Now**, o **Add variables** para cargar antes el token del bot y demás variables de entorno.
5. Railway detecta el lenguaje o framework, hace el build y despliega automáticamente.
6. En el servicio: **Settings → Networking → Public Networking → Generate Domain**. Railway da una URL `*.up.railway.app` con HTTPS automático y detecta solo el puerto si la app escucha en uno.
7. A partir de ahí, **cada push a la rama vinculada redespliega solo**.

**Dificultad:** baja (no hay servidor que administrar).

⚠️ En el plan Free los servicios se duermen cuando están inactivos (ver archivo 03).

### Fuente

- https://docs.railway.com/quick-start
- https://docs.railway.com/getting-started
- https://docs.railway.com/guides/public-networking
- https://docs.railway.com/deploy/exposing-your-app
- https://docs.railway.com/guides/vibe-coding-deploy

### Fecha de consulta

- 02/12/2026

## Resumen para la tabla comparativa

| | AWS | DigitalOcean | Railway |
|---|---|---|---|
| Cómo se despliega | VM EC2 con git clone, o imagen Docker a ECR + ECS Express Mode | Droplet (VM) con SSH + git clone | Conectar el repo de GitHub desde el panel |
| Deploy automático con push | Solo con GitHub Actions | No (manual o con un CI propio) | Sí, nativo |
| URL pública | IP de EC2 / Elastic IP, o `*.ecs.<region>.on.aws` | IP del Droplet | `*.up.railway.app` (Generate Domain) |
| HTTPS | Manual en EC2; automático en ECS Express | Manual (Nginx + Let's Encrypt) | Automático |
| Dificultad | Alta | Media | Baja |
