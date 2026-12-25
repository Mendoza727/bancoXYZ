# BancoXYZ

App móvil para consultar el saldo, transferir dinero y agendar transferencias. Hecha con Expo y React Native.

Necesita el backend: [backend-bank](https://github.com/Mendoza727/backend-bank).

## Funciones

- Inicio de sesión, con el token guardado en el almacenamiento seguro del celular
- Entrada y confirmación de transferencias con huella o Face ID (opcional)
- Saldo disponible, con opción de ocultarlo
- Transferencias para hoy o agendadas para otra fecha
- Verificación del destinatario por documento antes de enviar
- Reintentos seguros: si se cae la conexión, una transferencia no se cobra dos veces
- Lista de transferencias con filtros por nombre, valor y fecha
- Aviso cuando la sesión vence (dura una hora)

## Tecnologías

- Expo SDK 58, React Native 0.88 y TypeScript
- Expo Router para la navegación
- React Native Paper para los componentes
- TanStack Query para los datos del servidor
- axios, expo-secure-store y expo-local-authentication, cada uno aislado en un adaptador
- Jest y React Native Testing Library

## Requisitos

- Node.js 22.13 o superior de la línea 22, 24.3 o superior de la línea 24, o 26 en adelante
- Docker Desktop, para el backend
- Un celular con Expo Go compatible con el SDK 58, o un emulador de Android

## Instalación

### 1. Backend

Sigue el [README del backend](https://github.com/Mendoza727/backend-bank#readme). Antes de continuar, `http://localhost:3000/health` debe responder y debes haber ejecutado `npm run db:seed`, que crea el usuario de prueba.

### 2. App

```bash
git clone https://github.com/Mendoza727/bancoXYZ.git
cd bancoXYZ
npm ci
```

Copia `.env.example` como `.env.local` y pon la dirección del backend:

```env
EXPO_PUBLIC_API_URL=http://TU_IP:3000
```

| Dónde corre la app | Dirección |
| --- | --- |
| Celular, en el mismo Wi-Fi que el computador | `http://IP_DEL_COMPUTADOR:3000` |
| Emulador de Android | `http://10.0.2.2:3000` |

En Windows, la IP sale con `ipconfig`. En un celular no sirve `localhost`, porque apunta al propio celular.

> Las variables `EXPO_PUBLIC_` quedan visibles dentro de la app. No pongas secretos ahí.

## Ejecución

```bash
npx expo start
```

Escanea el código QR con Expo Go (en iPhone, con la cámara) o presiona `a` para abrir el emulador de Android.

Usuario de prueba, creado por el backend:

| Dato | Valor |
| --- | --- |
| Correo | `prueba@bancoxyz.com` |
| Contraseña | `Prueba123!` |
| Destinatarios | `900000001`, `900000002` y `1000000001` |

Face ID no funciona en Expo Go para iPhone: necesita una versión compilada. La huella en Android sí funciona.

El splash definitivo no se ve en Expo Go; solo en una versión compilada.

## Pruebas

```bash
npm test             # todas las pruebas
npm run test:watch   # se repiten al guardar
npm run lint         # estilo y errores comunes
npx tsc --noEmit     # tipos
```

Las pruebas simulan el backend: no necesitan Docker ni crean transferencias. Cubren los helpers, el mapper, el formulario de transferencia, el reintento con la misma clave, el vencimiento de la sesión y la huella.

## Arquitectura

```
pantalla → hook (TanStack Query) → action → adaptador HTTP → axios → backend
```

| Carpeta en `src` | Contenido |
| --- | --- |
| `app` | Rutas de Expo Router; cada archivo solo muestra una pantalla |
| `screens` | Pantallas |
| `components` | Piezas visuales reutilizables |
| `hooks` | Carga, error y caché de los datos |
| `actions` | Una petición por archivo |
| `domain/entities` | Los datos como los usa la app |
| `infrastructure/mappers` | Traducción de la respuesta de la API a una entidad |
| `config` | Adaptadores, tema y helpers |
| `providers` | Sesión del usuario |

### Decisiones

- **Adaptadores:** solo un archivo importa axios y solo uno importa SecureStore. Cambiar de librería no afecta al resto de la app.
- **Huella o Face ID:** desbloquea en el celular la sesión guardada. La contraseña nunca se guarda y el backend no participa en esa confirmación.
- **Sin cobros dobles:** cada transferencia lleva una `Idempotency-Key`. Los reintentos con los mismos datos usan la misma clave y el backend la reconoce.
- **Fechas como texto `AAAA-MM-DD`, en hora de Bogotá:** así el día no cambia por la zona horaria del celular.
- **Filtros en el celular:** la API devuelve la lista completa, sin paginar.

### Límites conocidos

- La API no indica el estado de una transferencia. La app muestra "Agendada" si la fecha es posterior a hoy y "Enviada" si no.
- Solo se puede transferir a los contactos del usuario, y todavía no hay forma de agregar uno.
- Una transferencia agendada que falla por falta de saldo desaparece de la lista, sin aviso.

## Problemas comunes

| Problema | Solución |
| --- | --- |
| El celular no conecta | Abre `http://IP_DEL_COMPUTADOR:3000/health` en su navegador. Si no carga, revisa el Wi-Fi y el firewall. |
| Un endpoint responde 404, pero `/health` funciona | Reconstruye el backend: `docker compose up -d --build api` |
| Cambiaste `.env.local` y no se nota | Reinicia con `npx expo start --clear` |
| `Cannot find name 'process'` en el editor | Inicia la app una vez, para que Expo genere `expo-env.d.ts` |

## Licencia

Consulta [LICENSE](LICENSE).
