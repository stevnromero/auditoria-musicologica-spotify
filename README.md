<div align="center">
  <img src="logo.png" alt="Logo TEMPO REAL" width="260">
</div>

# 🎵 Auditoría Musicológica, Inteligencia Musical y Gestión del Ciclo Sonoro (*Club TEMPO REAL*)

**Autor:** Steven Romero  
**Auditoría y Consenso Musical:** Jairo, Andrea & Bernard  
**Proyecto Aplicado:** Sistema Automatizado de Curaduría Musical & Concepto Club *TEMPO REAL* (*Pure Music Only*)  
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

El repositorio implementa un pipeline reproducible en Python (`Pandas`, `NumPy`, `Matplotlib` y expresiones regulares `re`) que evalúa cualquier exportación CSV de Spotify sin importar su tamaño:

* **Detección de integridad y pistas corruptas:** Descarta automáticamente registros fantasma de Spotify (títulos vacíos, artistas nulos o duración `0 ms`).
* **Blindaje Whitelist (`S+` a `C`):** Protege el *Núcleo Principal* (música clásica, *scores* de cine/videojuegos, rock/metal clásico, pop synth 80s–2000s, electrónica melódica) y las *Excepciones Culturales* (salsa clásica de orquesta, vallenato tradicional, música decembrina y hip hop clásico formativo), además de colaboraciones puntuales auditadas.
* **Erradicación Dinámica (`Rango D`):** Analiza artista, álbum, sello discográfico y etiquetas de género para expulsar automáticamente circuitos urbanos comerciales, pop adolescente y rap moderno fuera de la lista aprobada, generando métricas acústicas (`Energy` vs. `Valence`) y exportando el catálogo limpio en `playlist_depurada_unad.csv`.

---

## 4. Matrices DOFA Aplicadas a la Inteligencia y Gestión Musical

### 4.1 Matriz DOFA del Entorno Musical Actual (Consumo y Ecosistema)

| **FORTALEZAS (Internas)** | **DEBILIDADES (Internas)** |
| :--- | :--- |
| • Desarrollo de criterio auditivo selectivo basado en calidad melódica, instrumental y compositiva.<br>• Implementación de un motor automatizado en Python (`.py` y cuaderno `.ipynb`) capaz de auditar, limpiar registros corruptos y jerarquizar catálogos de cualquier tamaño.<br>• Vínculo emocional sólido con obras de valor artístico, bandas sonoras (*soundtracks*) y clásicos atemporales. | • Necesidad de mantener actualizadas las reglas de excepción ante nuevas colaboraciones híbridas.<br>• Sesgo generacional o rechazo estricto hacia ciertos ritmos modernos que puede limitar la exploración de fusiones experimentales.<br>• Subjetividad inherente al clasificar obras híbridas o excepciones puntuales dentro de una misma jerarquía (*Tier List*). |
| **OPORTUNIDADES (Externas)** | **AMENAZAS (Externas)** |
| • Acceso global a archivos históricos, música clásica, *scores* cinematográficos y discografías completas en plataformas de *streaming*.<br>• Posibilidad de aplicar ciencia de datos (métricas acústicas como *Energy*, *Valence*, *Danceability* e *Instrumentalness*) para estudiar preferencias.<br>• Creación de comunidades de intercambio musical y espacios conceptuales (como el modelo *TEMPO REAL*) con criterios afines. | • Dominio de algoritmos comerciales que priorizan la viralidad pasajera sobre la complejidad musical.<br>• Saturación de producciones estandarizadas, estridentes y de baja calidad compositiva en espacios públicos.<br>• Pérdida gradual de referentes musicales históricos en las nuevas generaciones por falta de curaduría crítica. |

---

### 4.2 Matriz DOFA de Estrategias de Acción (Cruce Estratégico)

| Estrategia | Acción Concreta para Cuidar el Ciclo Musical |
| :--- | :--- |
| **Estrategia FO** *(Fortalezas + Oportunidades)* | Utilizar herramientas de análisis de datos y clasificación automatizada por rangos (*Tier Lists* de `S+` a `D`) para estructurar bibliotecas personales que integren música clásica, bandas sonoras y clásicos históricos, preservando su vigencia frente a las modas pasajeras. |
| **Estrategia FA** *(Fortalezas + Amenazas)* | Aplicar protocolos algorítmicos estrictos de curaduría consciente en listas propias para blindar la experiencia auditiva contra la contaminación comercial, pistas corruptas y el ruido estridente. |
| **Estrategia DO** *(Debilidades + Oportunidades)* | Automatizar la clasificación, depuración y auditoría de nuevas canciones mediante scripts en Python (`auditor_musical.py`) y cuadernos analíticos (`.ipynb`) que evalúen metadatos objetivos de audio en segundos, eliminando la revisión manual repetitiva. |
| **Estrategia DA** *(Debilidades + Amenazas)* | Mantener un margen controlado de excepciones culturales, familiares y de infancia (salsa clásica, folclor tradicional, música ranchera clásica y hip hop clásico de videojuegos/cine) para conservar el equilibrio entre el rigor musical y la convivencia social. |

---

## 5. Aplicación Conceptual: Santuario Musical *TEMPO REAL*

Como síntesis visual y práctica de estos protocolos de curaduría y prevención contra la contaminación acústica comercial, se plantea el modelo conceptual **TEMPO REAL (*Pure Music Only*)**:

<div align="center">
  <img src="club.png" alt="Club TEMPO REAL Modo Tech Extremo" width="760">
  <br>
  <em>Representación conceptual de un espacio auditivo protegido con protocolos de seguridad acústica y filtrado automatizado de anti-música.</em>
</div>

---

## 6. Referencias

* Gardner, H. (1983). *Frames of mind: The theory of multiple intelligences*. Basic Books.
* Rentfrow, P. J., & Gosling, S. D. (2003). The do re mi's of everyday life: The structure and personality correlates of music preferences. *Journal of Personality and Social Psychology*, *84*(6), 1236–1256.
* Spotify AB. (2026). *Spotify Web API: Audio Features & Track Metadata Documentation*. Spotify for Developers.

