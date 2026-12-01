# Plan gratuito o trial: límites y si pide tarjeta

**Responsable:** 
Emmanuel Aristov
> Todos los datos se consultaron el **01/12/2026**. Los precios y condiciones cambian: verificar antes de entregar.

## Proveedor 1 · Hiperescala: AWS

### Datos

- **Tipo de oferta:** Free Tier para cuentas nuevas, con dos opciones: *Free plan* o *Paid plan*.
- **Créditos:** USD 100 al registrarse, más hasta USD 100 extra completando actividades en la consola (USD 20 por cada una de 5 actividades). Total: hasta USD 200.
- **Duración del Free plan:** termina a los 6 meses o cuando se agotan los créditos, lo que pase primero. No se puede extender.
- **Vencimiento de créditos:** si se pasa al Paid plan, los créditos que sobren se pueden usar hasta 12 meses desde que se creó la cuenta.
- **Límites:** el Free plan no da acceso a todos los servicios (quedan afuera los que consumirían el crédito muy rápido). Mientras se esté en el Free plan no se cobra nada.
- **Elegibilidad:** solo para clientes nuevos de AWS, que nunca hayan tenido cuenta.
- **¿Pide tarjeta?** ⚠️ Por lo general no, pero por prevensión de fraude pueden solicitarlo en cualquier momento.

### Fuente

- https://aws.amazon.com/free
- https://aws.amazon.com/free/free-tier-faqs/
- https://aws.amazon.com/free/terms
- https://aws.amazon.com/start-here/
- https://aws.amazon.com/resources/create-account/
- https://aws.amazon.com/about-aws/whats-new/2025/07/aws-free-tier-credits-month-free-plan
- https://aws.amazon.com/blogs/aws/aws-free-tier-update-new-customers-can-get-started-and-explore-aws-with-up-to-200-in-credits/

### Fecha de consulta

- 01/12/2026

## Proveedor 2 · IaaS simple: DigitalOcean

### Datos

- **Tipo de oferta:** trial con crédito (no hay plan gratuito permanente).
- **Crédito:** USD 200 que hay que usar en 60 días.
- **Al terminar:** el crédito que no se usó se pierde a los 60 días. Los recursos que sigan activos se cobran a precio normal.
- **Si se pasa de USD 200 durante el trial:** el excedente se cobra a la tarjeta.
- **Qué cubre:** cualquier servicio de infraestructura (todos los planes de Droplets, Spaces, Block Storage, Load Balancers, Managed Databases, App Platform).
- **Restricciones:** no se puede usar para minar criptomonedas.
- **Elegibilidad:** clientes nuevos que nunca hayan pagado ni usado el trial antes.
- **¿Pide tarjeta?** **Sí.** Pide tarjeta válida para verificar identidad; durante el trial no se cobra. La comunidad de DO menciona PayPal como alternativa.

### Fuente

- https://try.digitalocean.com/freetrialoffer
- https://try.digitalocean.com/developerbrand
- https://try.digitalocean.com/build-a-modern-cloud
- https://digitalocean.com/community/questions/is-there-a-digitalocean-free-trial-available

### Fecha de consulta

- 01/12/2026

## Proveedor 3 · PaaS: Railway

### Datos

- **Tipo de oferta:** trial de 30 días y después plan *Free* permanente.
- **Trial:** crédito único de USD 5 que vence a los 30 días. Los servicios **no** se duermen y permite dominios propios, cron jobs y elegir región. Cuando pasan los 30 días o se gastan los USD 5, la cuenta pasa al plan Free.
- **Free plan:** USD 1 de uso por mes (no se acumula de un mes al otro). Los servicios corren *serverless*: se duermen tras 5 a 10 minutos sin tráfico saliente y despiertan con la siguiente request. No tiene dominios propios, cron jobs ni elección de región. Cuando se termina el USD 1, los servicios se detienen hasta el próximo ciclo (los volúmenes se conservan).
- **Recursos (Free):** hasta 1 vCPU / 0,5 GB de RAM por servicio y 0,5 GB de volumen. 1 proyecto (5 durante el trial).
- **Verificación:** hay un *Limited Trial* y un *Full Trial*. Para el completo hay que verificar la cuenta en railway.com/verify.
- **Para tener algo 24/7:** hay que pasar al plan Hobby (USD 5/mes con USD 5 de uso incluido).
- **¿Pide tarjeta?** **No**, ni el trial ni el plan Free.

### Fuente

- https://docs.railway.com/pricing/free-plan
- https://docs.railway.com/pricing/free-trial
- https://docs.railway.com/pricing/plans
- https://docs.railway.com/pricing/faqs
- https://railway.com/pricing

### Fecha de consulta

- 01/12/2026

## Resumen para la tabla comparativa

| | AWS | DigitalOcean | Railway |
|---|---|---|---|
| Tipo | Créditos + Free plan | Trial con crédito | Trial + plan Free |
| Monto / cupo | Hasta USD 200 | USD 200 | USD 5 una vez, después USD 1/mes |
| Duración | 6 meses (o hasta agotar el crédito) | 60 días | Trial de 30 días, después Free sin vencimiento |
| ¿Se duerme? | No | No | En el Free sí, tras 5–10 min sin tráfico |
| ¿Pide tarjeta? | Depende (fuentes contradictorias) | Sí | No |
