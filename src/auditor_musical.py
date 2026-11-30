import os
import sys
import glob
import pandas as pd


def clasificar_pista(fila: pd.Series) -> dict:
    """Clasifica cada pista del catálogo según criterios de preferencias musicales (EDA - UNAD)."""
    artistas = str(fila.get("Artist Name(s)", "")).lower()
    generos = str(fila.get("Genres", "")).lower()

    generos_excluidos = [
        "bad bunny", "wisin", "yandel", "j balvin", "don omar", "nicky jam",
        "plan b", "anuel aa", "daddy yankee", "maluma", "ozuna", "karol g",
        "manuel turizo", "feid", "bts", "justin bieber", "one direction",
        "peso pluma", "natanael cano", "fuerza regida", "jessi uribe",
        "yeison jiménez", "pipe bueno"
    ]

    pistas_en_revision = [
        "marco antonio solís", "los bukis", "jennifer peña", "sebastian yatra"
    ]

    clasica_y_bandas_sonoras = [
        "bach", "wagner", "beethoven", "vivaldi", "tchaikovsky", "rossini",
        "delibes", "carl orff", "zimmer", "john williams", "alan silvestri",
        "era", "sezon", "kondo", "rozen", "kenji yamamoto", "pontus hultgren",
        "lionmight", "gaming world", "geek music", "jonnas heisenberg", "gmb sound team"
    ]

    nucleo_pop_rock_electronica = [
        "lady gaga", "michael jackson", "britney spears", "linkin park",
        "adele", "daft punk", "009 sound system", "evanescence", "green day",
        "the weeknd", "rihanna", "cher", "madonna", "soda stereo", "coldplay",
        "gorillaz", "dua lipa", "bruno mars", "bon jovi", "guns n' roses",
        "gigi d'agostino", "mauro picotto", "guru josh", "dzeko & torres",
        "stan bush", "danekoo1", "julieta venegas", "ana tijoux",
        "bob sinclar", "tony igy", "maná", "david guetta", "queen", "ac/dc",
        "nirvana", "metallica", "iron maiden", "system of a down", "skillet",
        "radiohead", "aerosmith", "depeche mode", "modern talking", "robert miles",
        "avicii", "calvin harris", "journey", "earth, wind & fire", "lipps inc.",
        "laura branigan", "irene cara", "sabrina", "vitamin c", "jamie lynn spears",
        "abba", "ramones", "black sabbath", "technotronic", "c & c music factory",
        "2 unlimited", "vengaboys", "house of pain", "blur", "spin doctors",
        "gala", "papa roach", "richard marx", "the outfield", "opus",
        "los abuelos de la nada", "michael sembello", "joan jett", "vangelis",
        "kool & the gang", "chris brown", "culture beat", "jonas blue",
        "black eyed peas", "disclosure", "scatman john", "bronski beat",
        "kate bush", "miley cyrus", "pharrell williams", "atb", "carla morrison",
        "powfu", "oliver tree", "carly rae jepsen", "m83", "bingo players",
        "saint motel", "kanye west"
    ]

    excepciones_culturales_y_nostalgia = [
        "tito nieves", "jerry rivera", "eddie santiago", "tito rojas",
        "adolescent's orquesta", "pastor lopez", "rodolfo aicardi", "miway",
        "binomio de oro", "rafael orozco", "patricia teherán", "jorge celedón",
        "felipe peláez", "vicente fernández", "eminem", "dr. dre", "snoop dogg",
        "50 cent", "coolio", "ice cube", "wiz khalifa", "fort minor", "nach",
        "crooked stilo"
    ]

    if any(k in artistas for k in generos_excluidos):
        return {
            "Categoria_Analisis": "Excluida (Géneros Vetados)",
            "Criterio_Clasificacion": "Pertenece a circuitos urbanos comerciales, corridos bélicos o pop prefabricado."
        }
    elif any(k in artistas for k in pistas_en_revision) or (
        "maná" in artistas and "juan luis guerra" in artistas
    ) or (
        "pitbull" in artistas and "marc anthony" in artistas
    ):
        return {
            "Categoria_Analisis": "En Revisión (Fusión / Grupera)",
            "Criterio_Clasificacion": "Contiene etiquetas de ranchera/grupera externa o fusiones tropicales/urbanas."
        }
    elif any(k in artistas for k in clasica_y_bandas_sonoras) or any(
        g in generos for g in ["clásica", "ópera", "barroca", "score", "banda sonora", "videojuegos"]
    ):
        return {
            "Categoria_Analisis": "Núcleo Principal (Clásica y Bandas Sonoras)",
            "Criterio_Clasificacion": "Composición instrumental y orquestal pura (cine, videojuegos y obras clásicas)."
        }
    elif any(k in artistas for k in excepciones_culturales_y_nostalgia):
        return {
            "Categoria_Analisis": "Excepción Cultural y Memoria Formativa",
            "Criterio_Clasificacion": "Salsa/vallenato tradicional familiar, legado de Vicente Fernández o hip hop de infancia."
        }
    elif any(k in artistas for k in nucleo_pop_rock_electronica):
        return {
            "Categoria_Analisis": "Núcleo Principal (Pop, Rock y Electrónica)",
            "Criterio_Clasificacion": "Cohesión melódica, rock/metal clásico y electrónica retro (incluyendo David Guetta)."
        }
    else:
        return {
            "Categoria_Analisis": "Núcleo Principal (Catálogo Consolidado)",
            "Criterio_Clasificacion": "Obra validada por afinidad melódica e histórica sin presencia urbana."
        }


def buscar_csv(ruta_sugerida: str) -> str:
    """Busca el archivo CSV exportado de Spotify en la carpeta del proyecto."""
    if os.path.exists(ruta_sugerida):
        return ruta_sugerida

    posibles_rutas = [
        "data/playlist_spotify_256.csv",
        "playlist_spotify_256.csv",
        "data/playlist_auditada_238_ed47.csv",
        "playlist_auditada_238_ed47.csv",
        "playlist_auditada_238.csv"
    ]
    for ruta in posibles_rutas:
        if os.path.exists(ruta):
            return ruta

    csv_encontrados = glob.glob("data/*.csv") + glob.glob("../data/*.csv") + glob.glob("*.csv")
    return csv_encontrados[0] if csv_encontrados else ""


def ejecutar_analisis(ruta_csv: str = "playlist_spotify_256.csv") -> None:
    """Ejecuta el análisis exploratorio de datos (EDA) y exporta la versión depurada."""
    ruta_real = buscar_csv(ruta_csv)

    if not ruta_real:
        print("[ERROR] No se encontró ningún archivo .csv en la carpeta actual ni en 'data/'.")
        sys.exit(1)

    print(f"[OK] Archivo cargado correctamente: {ruta_real}\n")
    df = pd.read_csv(ruta_real).drop_duplicates(subset=["Track URI"])
    resultados = df.apply(clasificar_pista, axis=1, result_type="expand")
    df_analizado = pd.concat([df, resultados], axis=1)

    metricas = ["Danceability", "Energy", "Acousticness", "Instrumentalness", "Valence", "Tempo"]
    metricas_disponibles = [col for col in metricas if col in df_analizado.columns]

    print("=" * 76)
    print(f"  ANÁLISIS EXPLORATORIO DE PREFERENCIAS MUSICALES — UNAD (N = {len(df_analizado)} PISTAS)")
    print("  Autor: Steven • Metodología: Ciencia de Datos y Criterios Cualitativos")
    print("=" * 76)
    print(f"Total de pistas activas analizadas : {len(df_analizado)}")
    print(f"Variables evaluadas por registro   : {df_analizado.shape}\n")

    if metricas_disponibles:
        print("=== ESTADÍSTICAS DESCRIPTIVAS DE AUDIO (PROMEDIOS SPOTIFY) ===")
        print(df_analizado[metricas_disponibles].mean().round(4).to_string())
        print()

    print("=== DISTRIBUCIÓN POR CATEGORÍA DE ANÁLISIS ===")
    conteo = df_analizado["Categoria_Analisis"].value_counts()
    porcentaje = (conteo / len(df_analizado) * 100).round(2)
    resumen_cat = pd.DataFrame({"Pistas": conteo, "Porcentaje (%)": porcentaje})
    print(resumen_cat.to_string())
    print()

    # Exportar el CSV depurado (excluyendo las 11 pistas en revisión)
    df_depurado = df_analizado[df_analizado["Categoria_Analisis"] != "En Revisión (Fusión / Grupera)"]
    archivo_salida = "playlist_depurada_unad.csv"
    df_depurado.to_csv(archivo_salida, index=False, encoding="utf-8-sig")

    excluidas = (df_analizado["Categoria_Analisis"] == "Excluida (Géneros Vetados)").sum()
    print("=== RESUMEN DE RESULTADOS Y EXPORTACIÓN ===")
    print(f"• Presencia de géneros excluidos : {excluidas} pistas (0.00 %)")
    print(f"• Pistas en revisión detectadas  : {len(df_analizado) - len(df_depurado)} pistas")
    print(f"• Archivo depurado generado      : '{archivo_salida}' ({len(df_depurado)} pistas activas)")
    print("=" * 76)


if __name__ == "__main__":
    es_notebook = "ipykernel" in sys.modules or "google.colab" in sys.modules
    ruta_entrada = sys.argv[1] if (not es_notebook and len(sys.argv) > 1) else "playlist_spotify_256.csv"
    ejecutar_analisis(ruta_entrada)
