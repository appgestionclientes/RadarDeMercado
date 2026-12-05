# 📡 Radar de Mercado

Web que busca **oportunidades claras** en tecnología (Nvidia, Micron, AMD, Broadcom, TSMC, ASML, Microsoft, SMH, Nasdaq 100), cripto (Bitcoin, Ethereum, Solana), oro y plata. Te las explica con la probabilidad, cuándo suele ocurrir el movimiento y por qué.

**Web:** https://appgestionclientes.github.io/RadarDeMercado/

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Toda la app: diseño, análisis y precios en vivo |
| `sw.js` | Hace que se pueda instalar y que abra al instante |
| `manifest.json` | Nombre, colores e iconos al instalarla |
| `icon-192.png`, `icon-512.png`, `icon-*-maskable.png` | Iconos de la app |
| `logo-splash.png` | Logo de la cabecera y de la pantalla de carga |
| `compartir.png` | Imagen que se ve al compartir el enlace |

## Primera vez

1. Abre la web y entra en **⚙️ Ajustes**.
2. Pega tu clave gratuita de **Twelve Data** (twelvedata.com → API Keys). Sirve para tener el histórico de acciones, oro y plata.
3. Pega tu clave de **Finnhub**. Sirve para los precios en vivo, las fechas de resultados y las noticias.
4. La primera vez descarga 12 años de datos y comprueba el método en el pasado (tarda 1-3 minutos). Después todo queda guardado en tu dispositivo y arranca en segundos.

Las claves se guardan **solo en tu navegador**: nunca se suben a GitHub.

## Cómo decide

- **Gemelos históricos:** busca los 60 momentos del pasado más parecidos a hoy y mira qué pasó después. La probabilidad se corrige con el historial real de aciertos del propio método.
- **Patrones validados:** combinaciones de señales que se cumplen hoy. Tienen que haber acertado al menos un 85% en el pasado y **volver a acertar** en datos que no se usaron para encontrarlas.
- **Suelos y techos:** 7 métodos para detectarlos y 12 pruebas para certificarlos.
- **Catalizadores:** Fed, resultados empresariales, vencimientos, halving, estacionalidad y señales técnicas.

Herramienta personal de análisis estadístico. No es asesoramiento financiero.
