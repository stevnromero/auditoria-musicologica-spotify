<div align="center">
  <img src="logo.png" alt="Logo TEMPO REAL" width="260">
</div>

# 🎵 Auditoría Musicológica, Inteligencia Musical y Gestión del Ciclo Sonoro (*Club TEMPO REAL*)

**Autor:** Steven Romero  
**Auditoría y Consenso Musical:** Jairo, Andrea & Bernard  
**Proyecto Aplicado:** Sistema Automatizado de Curaduría Musical, Consola Auto-DJ PWA & Concepto Club *TEMPO REAL* (*Pure Music Only*)  
**Contexto:** Proyecto Académico — Primer Semestre (UNAD)  
**Ubicación:** Bogotá D.C., Colombia  
**Fecha:** Diciembre de 2026  

---

## 1. ¿En qué consiste la Inteligencia Musical?

De acuerdo con la teoría de las inteligencias múltiples propuesta por Howard Gardner (1983), la **inteligencia musical** es la capacidad cognitiva y sensible para percibir, discriminar, transformar y expresar las formas musicales. No se limita únicamente a la interpretación de un instrumento o al canto, sino que abarca también la **escucha crítica, la apreciación estética y la regulación emocional** a través del sonido.

Sus componentes principales incluyen:

* **Percepción estructural:** Capacidad para identificar ritmo, tono, timbre, armonía y complejidad compositiva dentro de una obra (como en la música clásica, el *score* sinfónico o el rock progresivo/orquestal).
* **Discriminación auditiva:** Habilidad para diferenciar producciones con riqueza melódica e instrumental frente a fórmulas comerciales repetitivas, ruido estridente o baja elaboración artística.
* **Conexión emocional y memoria formativa:** Asociación consciente de piezas musicales con recuerdos de infancia, identidad personal, resiliencia psicológica y estados de ánimo específicos.

---

## 2. Comportamiento para el Cuidado del Ciclo Musical

El **ciclo musical** comprende las etapas de creación artística, producción, curaduría, consumo y preservación del patrimonio sonoro. El comportamiento del oyente es determinante para mantener la salud de este ecosistema y evitar que la homogeneización comercial desplace la diversidad cultural.

Para cuidar el ciclo musical de forma consciente, se aplican las siguientes conductas:

1. **Curaduría activa y automatizada frente al consumo pasivo:** Evitar depender exclusivamente de algoritmos de tendencias o listas hipercomerciales, construyendo bibliotecas auditadas y depuradas mediante ciencia de datos y algoritmos de filtrado en Python (bajo el estándar *Pure Music Only*) basados en criterios de calidad melódica y significado personal.
2. **Preservación de la memoria histórica y generacional:** Mantener vigentes obras clásicas, bandas sonoras de cine y videojuegos, composiciones instrumentales y referentes históricos (décadas de los 60, 70, 80, 90 y 2000) junto con expresiones folclóricas tradicionales (como la salsa brava de orquesta o el vallenato tradicional).
3. **Filtrado crítico y erradicación de anti-música:** Establecer límites algorítmicos estrictos frente a pistas corruptas y contenidos que promueven la saturación rítmica o la monotonía sin aporte lírico o armónico (erradicando automáticamente géneros de ruido comercial como el reguetón, la bachata, los corridos bélicos, la guaracha, la champeta, el merengue estridente, el pop plástico y el rap moderno externo), priorizando piezas que aporten bienestar mental y comodidad auditiva.
4. **Intercambio cultural y respeto social:** Compartir recomendaciones musicales argumentadas con pares (ejercicio de curaduría colaborativa) y respetar la diversidad de gustos en espacios compartidos sin imponer preferencias mediante ruido invasivo.

---

## 3. Arquitectura Automatizada: Música vs. Anti-Música

El repositorio implementa un pipeline reproducible en Python (`Pandas`, `NumPy`, `Matplotlib`, `re` y `google-genai`) que evalúa cualquier exportación CSV de Spotify sin importar su tamaño:

* **Detección de integridad y enriquecimiento IA:** Descarta automáticamente registros fantasma de Spotify (títulos vacíos, artistas nulos o duración `0 ms`) y resuelve géneros vacíos mediante herencia de catálogo, modelos activos de **Gemini** y análisis acústico local.
* **Blindaje Whitelist (`S+` a `C`):** Protege el *Núcleo Principal* (música clásica, *scores* de cine/videojuegos, rock/metal clásico, pop synth 80s–2000s, electrónica melódica) y las *Excepciones Culturales* (salsa clásica de orquesta, vallenato tradicional, música decembrina y hip hop clásico formativo), además de colaboraciones puntuales auditadas.
* **Erradicación Dinámica (`Rango D`):** Analiza artista, álbum, sello discográfico y etiquetas de género para expulsar automáticamente circuitos urbanos comerciales, pop adolescente y rap moderno fuera de la lista aprobada, generando métricas acústicas (`Energy` vs. `Valence`), el informe interactivo de **Trayectoria Definitiva por Artista** y exportando el catálogo limpio en `playlist_depurada_unad.csv`.

---

## 4. Consola Multimedia Auto-DJ, YouTube Music (`web_remix`), Compilación Autónoma (PWA) y Sala Grupal IA

Además del análisis exploratorio, el sistema integra un ecosistema web completo desplegado en **GitHub Pages** (`docs/`):

* **Consola Auto-DJ Licenciada con YouTube Music (`Gradio` + `docs/index.html`):**
  * **Extracción en YouTube Music (`web_remix`) y Blindaje de Voz Original:** Consulta directamente el catálogo oficial de **YouTube Music** (`yt-dlp` con `player_client: ["web_remix"]`) cruzando artista, canción y álbum del CSV (`Album Name` + `"Provided to YouTube by"`). Valida cada pista mediante verificación embebida (`TVHTML5_SIMPLY_EMBEDDED_PLAYER`), metadatos (`oEmbed`), **prioridad por chulito oficial verificado** (`channel_is_verified`), coincidencia exacta de canal (`- Topic`, `VEVO`, oficial) y **sellos discográficos inequívocos** (*Codiscos*, *Sentir Vallenato*, *Discos Fuentes*, *Fania*, *Sony*, *Universal*, *Warner*, *Nintendo*, etc.), erradicando karaokes, covers, *bootlegs*, remixes no solicitados y videos cortos (*Shorts*).
  * **Separación Limpia Audio vs. Video y Cero Saltos Forzados a Spotify:** **🎧 Audio Original** (consola vectorial SVG con ecualizador animado) reproduce el máster puro de estudio (`- Topic` / YouTube Music / *Official Audio* / *Official Lyric Video*), usando respaldo oficial solo cuando no existe pista Topic separada; **🎬 Video Completo** prioriza el videoclip oficial verificado y, únicamente si no existe, pasa al respaldo licenciado de audio/*lyric video* dentro de YouTube, sin derivaciones forzadas hacia Spotify.
  * **Estabilidad Anti-Congelamiento, Candado en Controles y PWA:** Emplea un contenedor de `200px x 200px` (`clip-path: inset(50%)`), arranque inteligente `mute() -> unMute()` al iniciar la reproducción (`PLAYING`), candado temporal en los controles de playlist para evitar colisiones de clics, salto automático únicamente cuando ninguna fuente licenciada de la pista logra reproducirse, pantalla de bienvenida con emblema oficial (`logo.png`), fichas fotográficas en vivo (Deezer JSONP y Wikimedia API), letras sincronizadas (LRCLIB) e instalación directa en celular o PC (`manifest-consola.json` + `sw.js`).
* **Compilación Web Autónoma (`generar_html_autonomo`):** Audita en paralelo todo el catálogo aprobado (con control de concurrencia de 8 hilos) e incrusta el JSON directamente dentro de `docs/index.html` (`window.PLAYLIST_EMBEBIDA`), eliminando dependencias externas.
* **Sala Interactiva de Debate Curatorial (`docs/chat.html`):** Chat grupal conectado a la API de **Gemini** donde **Jairo, Bernard y Andrea** debaten en tiempo real sobre música con historial exportable a `.txt`.

---

## 5. Síntesis Comparativa de Evolución Técnica del Sistema

| **Dimensión / Problema** | **Iteraciones Iniciales** | **Arquitectura Final Consolidada** | **Impacto en la Consola** |
|---|---|---|---|
| **Motor de búsqueda multimedia** | Scraping HTML manual bloqueado por IP de Google Colab (`15–20s` por canción). | **`yt-dlp` (`extract_flat=True`) + YouTube Music (`web_remix`)** y verificación `TVHTML5_SIMPLY_EMBEDDED_PLAYER`. | Respuesta en **< 1.5 segundos**, cero bloqueos por IP de nube y acceso directo al catálogo oficial de estudio. |
| **Autenticidad de voz y sellos** | Subcadenas cortas y sellos ambiguos que dejaban pasar covers o remixes en artistas de nombres cortos. | **Prioridad por chulito verificado (`channel_is_verified`)**, coincidencia exacta de canal (`- Topic`, `VEVO`, oficial) y **sellos discográficos inequívocos**. | **100% voz original** de estudio; erradicación total de covers, karaokes, *bootlegs* y remixes no solicitados. |
| **Separación Audio vs. Video** | En **🎧 Audio Original** sonaban intros o efectos de videoclips oficiales o salían avisos de error. | **🎧 Audio Original** usa máster puro de estudio (`- Topic` / YouTube Music / *Official Lyric Video*); **🎬 Video Completo** prioriza el videoclip oficial con respaldo licenciado. | Sonido limpio de álbum en Audio y videoclips oficiales blindados en Video, sin mensajes de error en pantalla. |
| **Estabilidad del reproductor** | Iframes de `1px` suspendidos por Chrome/Edge (`00:00 / 00:00` congelado) o saltos bruscos en cadena. | **Contenedor `200px x 200px` (`clip-path: inset(50%)`)**, arranque `mute() -> unMute()` en `PLAYING`, candado en controles y salto solo si fallan todos los enlaces. | Cero congelamientos al iniciar, cero clics duplicados y transición continua en Auto-DJ sin derivar a Spotify. |
| **Compilación Web (`GitHub Pages`)** | Dependía de archivos `.json` externos o cachés desactualizados. | **Incrustación directa (`window.PLAYLIST_EMBEBIDA`)** vía `generar_html_autonomo(..., forzar_reauditoria=True)` sobre `index.html` con `logo.png`. | Aplicación web estática (PWA) 100% autónoma, instalable y lista para publicar en **GitHub Pages**. |

---

## 6. Matrices DOFA Aplicadas a la Inteligencia y Gestión Musical

### 6.1 Matriz DOFA del Entorno Musical Actual (Consumo y Ecosistema)

| **FORTALEZAS (Internas)** | **DEBILIDADES (Internas)** |
| :--- | :--- |
## 6. Matrices DOFA Aplicadas a la Inteligencia y Gestión Musical

### 6.1 Matriz DOFA del Entorno Musical Actual (Consumo y Ecosistema)

| **FORTALEZAS (Internas)** | **DEBILIDADES (Internas)** |
| :--- | :--- |
| • Desarrollo de criterio auditivo selectivo basado en calidad melódica, instrumental y compositiva.<br>• Implementación de un motor automatizado en Python (`.py` y cuaderno `.ipynb`) capaz de auditar, limpiar registros corruptos y jerarquizar catálogos de cualquier tamaño.<br>• Integración de una Consola Auto-DJ PWA respaldada por YouTube Music (`web_remix`), prioridad por chulito oficial y sala grupal IA.<br>• Vínculo emocional sólido con obras de valor artístico, bandas sonoras (*soundtracks*) y clásicos atemporales. | • Necesidad de mantener actualizadas las reglas de excepción ante nuevas colaboraciones híbridas.<br>• Sesgo generacional o rechazo estricto hacia ciertos ritmos modernos que puede limitar la exploración de fusiones experimentales.<br>• Subjetividad inherente al clasificar obras híbridas o excepciones puntuales dentro de una misma jerarquía (*Tier List*). |
| **OPORTUNIDADES (Externas)** | **AMENAZAS (Externas)** |
| • Acceso global a archivos históricos, música clásica, *scores* cinematográficos y discografías completas en plataformas de *streaming*.<br>• Posibilidad de aplicar ciencia de datos (métricas acústicas como *Energy*, *Valence*, *Danceability* e *Instrumentalness*) e IA generativa para estudiar preferencias.<br>• Despliegue gratuito como *Progressive Web App* (PWA) en GitHub Pages para compartir espacios conceptuales como *TEMPO REAL*. | • Dominio de algoritmos comerciales que priorizan la viralidad pasajera sobre la complejidad musical.<br>• Saturación de producciones estandarizadas, estridentes y de baja calidad compositiva en espacios públicos.<br>• Pérdida gradual de referentes musicales históricos en las nuevas generaciones por falta de curaduría crítica. |

---

### 6.2 Matriz DOFA de Estrategias de Acción (Cruce Estratégico)

| **Estrategia** | **Acción Concreta para Cuidar el Ciclo Musical** |
| :--- | :--- |
| **Estrategia FO** *(Fortalezas + Oportunidades)* | Utilizar herramientas de análisis de datos, clasificación automatizada por rangos (*Tier Lists* de `S+` a `D`) y la Consola Auto-DJ PWA para estructurar bibliotecas personales que integren música clásica, bandas sonoras y clásicos históricos, preservando su vigencia frente a las modas pasajeras. |
| **Estrategia FA** *(Fortalezas + Amenazas)* | Aplicar protocolos algorítmicos estrictos de curaduría consciente, coincidencia exacta de canales oficiales y blindaje anti-karaoke en listas propias para proteger la experiencia auditiva contra la contaminación comercial, pistas corruptas y el ruido estridente. |
| **Estrategia DO** *(Debilidades + Oportunidades)* | Automatizar la clasificación, depuración, auditoría de enlaces en YouTube Music y compilación web mediante scripts en Python (`auditor_musical.py`), cuadernos analíticos (`.ipynb`) e inteligencia artificial (`Gemini`), eliminando la revisión manual repetitiva. |
| **Estrategia DA** *(Debilidades + Amenazas)* | Mantener un margen controlado de excepciones culturales, familiares y de infancia (salsa clásica, folclor tradicional, música ranchera clásica y hip hop clásico de videojuegos/cine) para conservar el equilibrio entre el rigor musical y la convivencia social. |

---

## 7. Aplicación Conceptual: Santuario Musical *TEMPO REAL*

Como síntesis visual y práctica de estos protocolos de curaduría y prevención contra la contaminación acústica comercial, se plantea el modelo conceptual **TEMPO REAL (*Pure Music Only*)**:

<div align="center">
  <img src="club.png" alt="Club TEMPO REAL Modo Tech Extremo" width="760">
  <br>
  <em>Representación conceptual de un espacio auditivo protegido con protocolos de seguridad acústica y filtrado automatizado de anti-música.</em>
</div>

---

## 8. Referencias

* Gardner, H. (1983). *Frames of mind: The theory of multiple intelligences*. Basic Books.
* Rentfrow, P. J., & Gosling, S. D. (2003). The do re mi's of everyday life: The structure and personality correlates of music preferences. *Journal of Personality and Social Psychology*, *84*(6), 1236–1256.
* Spotify AB. (2026). *Spotify Web API & IFrame Embed Documentation*. Spotify for Developers.
