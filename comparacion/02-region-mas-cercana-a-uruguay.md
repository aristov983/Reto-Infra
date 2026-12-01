# Región más cercana a Uruguay

**Responsable: Nicolas Diaz** 

## Proveedor 1 · Hiperescala: AWS

### Datos

- **Región más cercana:** América del Sur (São Paulo, Brasil) — `sa-east-1`.
- **Latencia estimada desde Uruguay:** ~30 – 50 ms.
- **Detalle técnico:** Es el único proveedor de los tres evaluados que cuenta con infraestructura completa de cómputo y bases de datos ubicada dentro de Sudamérica, logrando el menor tiempo de respuesta hacia Uruguay.

<img width="1889" height="450" alt="Screenshot 2026-12-01 204659" src="https://github.com/user-attachments/assets/a0751705-bd97-4c68-8ea3-fa5e50a7f802" />

### Fuente

- https://docs.aws.amazon.com/es_es/global-infrastructure/latest/regions/aws-regions.html

### Fecha de consulta

- 01/12/2026

## Proveedor 2 · IaaS simple: DigitalOcean

### Datos

- **Región más cercana:** Costa Este de Estados Unidos (Nueva York / Atlanta) — `nyc1`, `nyc3` o `atl1`.
- **Latencia estimada desde Uruguay:** ~130 – 160 ms.
- **Detalle técnico:** No dispone de centros de datos en Sudamérica para cómputo (Droplets) ni bases de datos administradas (solo cuenta con puntos de presencia en Brasil para la CDN de almacenamiento Spaces), por lo que la ubicación óptima es la costa este de EE. UU.

<img width="1659" height="286" alt="image" src="https://github.com/user-attachments/assets/b72ece1b-ca05-4722-b6f6-92f80ada3974" />


### Fuente

- https://docs.digitalocean.com/platform/regional-availability/

### Fecha de consulta

- 01/12/2026

## Proveedor 3 · PaaS: Railway

### Datos

- **Región más cercana:** Costa Este de Estados Unidos (Virginia) — `us-east4` (`us-east4-eqdc4a`).
- **Latencia estimada desde Uruguay:** ~130 – 160 ms.
- **Detalle técnico:** No posee regiones de despliegue en Sudamérica. Su centro de datos más cercano se encuentra en Virginia (EE. UU.), lo cual resulta adecuado para un bot de WhatsApp dado que la API de Meta opera principalmente desde servidores en Estados Unidos y una diferencia de ~100 ms frente a Brasil es imperceptible en mensajería de texto.

<img width="1347" height="415" alt="image" src="https://github.com/user-attachments/assets/0f49d86a-bf8f-4af9-ba2b-37ea8d83a685" />


### Fuente

- https://docs.railway.com/deployments/regions

### Fecha de consulta

- 01/12/2026

## Resumen para la tabla comparativa

| Proveedor 1 (AWS) | Proveedor 2 (DigitalOcean) | Proveedor 3 (Railway) |
|---|---|---|
| São Paulo, Brasil (`sa-east-1`) — ~30–50 ms | Nueva York / Atlanta, EE. UU. (`nyc1`/`nyc3`/`atl1`) — ~130–160 ms | Virginia, EE. UU. (`us-east4`) — ~130–160 ms |
```[cite: 3]
