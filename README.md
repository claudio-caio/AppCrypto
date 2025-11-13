# Criptomoneda - Dashboard de Cripto y Noticias

Aplicación React que muestra:
- Listado de criptomonedas con métricas clave
- Detalle de cada moneda (precio, estadísticas, histórico con gráfico)
- Listado de exchanges
- Noticias relacionadas al mundo cripto

Usa RTK Query para el consumo de APIs, Ant Design como sistema de UI, react-chartjs-2/Chart.js para gráficos y varias utilidades para formateo y parsing de contenido.


## Requisitos
- Node.js 18+ (recomendado LTS)
- npm 8+


## Instalación y ejecución
1) Instalar dependencias
   npm install

2) Configurar variables de entorno
   Crear un archivo .env en la raíz del proyecto con las siguientes claves (ver sección Variables de entorno):
   REACT_APP_RAPIDAPI_KEY=...
   REACT_APP_RAPIDAPI_HOST=...
   REACT_APP_CRYPTO_BASE_URL=...
   REACT_APP_NEWSDATA_BASE_URL=...
   REACT_APP_NEWSDATA_API_KEY=...

3) Ejecutar en modo desarrollo
   npm start
   Abrirá http://localhost:3000

4) Generar build de producción
   npm run build


## Estructura principal
- src/app/store.js: configuración de Redux store y middlewares de RTK Query
- src/services/cryptoApi.js: endpoints para datos de criptomonedas (CoinRanking vía RapidAPI)
- src/services/cryptoNewsApi.js: endpoints para noticias (NewsData.io)
- src/components/*: vistas y componentes (Homepage, Cryptocurrencies, CryptoDetails, Exchanges, News, LineChart, Navbar, Loader)


## Variables de entorno (.env)
Estas claves son leídas por los servicios:

Criptomonedas (CoinRanking a través de RapidAPI):
- REACT_APP_RAPIDAPI_KEY: tu API Key de RapidAPI
- REACT_APP_RAPIDAPI_HOST: host de la API (ej: coinranking1.p.rapidapi.com)
- REACT_APP_CRYPTO_BASE_URL: base URL de la API (ej: https://coinranking1.p.rapidapi.com)

Noticias (NewsData.io):
- REACT_APP_NEWSDATA_BASE_URL: base URL de la API (ej: https://newsdata.io/api/1)
- REACT_APP_NEWSDATA_API_KEY: tu API Key de NewsData.io

Ejemplo de .env (no uses estas llaves en producción):
REACT_APP_RAPIDAPI_KEY=tu_key_de_rapidapi
REACT_APP_RAPIDAPI_HOST=coinranking1.p.rapidapi.com
REACT_APP_CRYPTO_BASE_URL=https://coinranking1.p.rapidapi.com
REACT_APP_NEWSDATA_BASE_URL=https://newsdata.io/api/1
REACT_APP_NEWSDATA_API_KEY=tu_key_de_newsdata


## Dependencias instaladas
Aplicación (dependencies en package.json):
- react, react-dom: core de React 19
- react-router-dom: ruteo del SPA
- @reduxjs/toolkit, react-redux: estado global y RTK Query para data fetching
- @ant-design/icons, antd: librería de UI y sus iconos
- axios: cliente HTTP usado puntualmente
- chart.js, react-chartjs-2: gráficos del histórico de precios
- html-react-parser: para transformar HTML a elementos React (p.ej. descripciones de monedas)
- millify: formateo de números grandes (volumen, market cap)
- moment: utilidades de fecha
- web-vitals: métricas de rendimiento (CRA)
- react-scripts: scripts de Create React App

Testing/dev:
- @testing-library/react, @testing-library/jest-dom, @testing-library/dom, @testing-library/user-event


## APIs utilizadas y enlaces oficiales
- CoinRanking (vía RapidAPI) para datos de criptomonedas
  - Portal de RapidAPI (host/colección): https://rapidapi.com/Coinranking/api/coinranking1
  - Documentación CoinRanking: https://developers.coinranking.com/api
  - Ejemplos de endpoints usados en el proyecto (ver src/services/cryptoApi.js):
    - GET /coins?limit={count}
    - GET /coin/{coinId}
    - GET /coin/{coinId}/history?timePeriod={timePeriod}
    - GET /exchanges

- NewsData.io para noticias generales/negocios relacionadas a “crypto”
  - Sitio oficial: https://newsdata.io
  - Documentación API: https://newsdata.io/documentation
  - Endpoint base usado (ver src/services/cryptoNewsApi.js):
    - GET /latest?apikey={API_KEY}&q={newsCategory}&language=en&category=business


## Detalles técnicos relevantes
- RTK Query
  - Se definen dos APIs: cryptoApi y cryptoNewsApi con createApi + fetchBaseQuery
  - Los hooks generados automáticamente (useGetCryptosQuery, useGetCryptoDetailsQuery, useGetCryptoHistoryQuery, useGetExchangesQuery, useGetCryptoNewsQuery) son utilizados en componentes para el fetching y caching de datos

- Seguridad de claves
  - Las claves se exponen como REACT_APP_* por requerimiento de CRA para inyectarlas en el bundle. No coloques claves reales en repos públicos.
  - Añade .env a .gitignore (ya incluido) para evitar subirlas al repositorio.

- UI/UX
  - Ant Design provee layout, tipografías, tablas, tarjetas y componentes de navegación
  - Los gráficos de históricos usan LineChart con react-chartjs-2/Chart.js


## Scripts de npm
- npm start: arranca el servidor de desarrollo (CRA)
- npm run build: genera artefactos de producción en /build
- npm test: corre la suite de tests (Testing Library + Jest)
- npm run eject: expone la configuración de CRA (irreversible)


## Solución de problemas comunes
- La app no arranca y muestra errores de variables de entorno
  - Verifica el archivo .env y que las variables comiencen con REACT_APP_
  - Reinicia el servidor después de cambiar .env

- 401/403 al llamar a las APIs
  - Revisa que tus API keys sean válidas y estén bien escritas
  - Verifica que el host y base URL coincidan con el proveedor

- CORS o errores de red
  - Asegúrate de usar exactamente el host de RapidAPI configurado para tu suscripción
  - Revisa el estado del servicio en las páginas oficiales


## Licencia
Este proyecto es educativo. Asegúrate de cumplir los Términos de uso de las APIs (CoinRanking y NewsData.io) y de no exponer credenciales sensibles en repos públicos.