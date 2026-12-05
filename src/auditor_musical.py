# -*- coding: utf-8 -*-
"""auditor_musical.py

Script oficial de auditoría musicológica, clasificación por Tier Lists (S+ a D)
y depuración de catálogo para el proyecto Club TEMPO REAL / UNAD (338 temas).
"""

import os
import sys
import glob
import pandas as pd


def asignar_tier(fila: pd.Series) -> str:
    """Asigna el rango jerárquico (S+ a D) según el Informe Maestro de Curaduría Musical."""
    artistas = str(fila.get("Artist Name(s)", "")).lower()
    cancion = str(fila.get("Track Name", "")).lower()
    generos = str(fila.get("Genres", "")).lower()

    # RANGO D: Vetados / Fuera de Lista (Cero Tolerancia: Reguetón, Bachata, Trap, Guaracha, Champeta, Pop Adolescente)
    vetados = [
        "bad bunny", "wisin", "yandel", "j balvin", "don omar", "nicky jam",
        "plan b", "anuel aa", "daddy yankee", "maluma", "ozuna", "karol g",
        "manuel turizo", "feid", "jowell", "randy", "tego calderón", "mr. black",
        "justin timberlake", "bts", "psy", "justin bieber", "one direction",
        "peso pluma", "natanael cano", "fuerza regida", "jessi uribe",
        "yeison jiménez", "pipe bueno", "lil peep", "romeo santos", "aventura",
        "prince royce", "juan luis guerra"
    ]
    # Excepción puntual: "Bendita Tu Luz" de Maná con Juan Luis Guerra es Rango B (no Rango D)
    if "bendita tu luz" in cancion and "maná" in artistas:
        return "B"

    if any(k in artistas for k in vetados) or ("work" in cancion and "rihanna" in artistas):
        return "D"
    if any(g in generos for g in ["reggaeton", "bachata", "guaracha", "champeta", "trap latino"]):
        return "D"
    if "shakira" in artistas and any(g in generos for g in ["urbano", "reggaeton", "trap"]):
        return "D"

    # RANGO S+: Obras Maestras Inmortales / Intocables / Leyendas Eternas / Monstruos
    s_plus_artistas = [
        "kondo", "kenji yamamoto", "super mario 64", "gmb sound team",
        "hans zimmer", "john williams", "beethoven", "vivaldi", "bach",
        "wagner", "tchaikovsky", "michael jackson", "whitney houston",
        "queen", "linkin park", "led zeppelin", "daft punk", "stardust",
        "thomas bangalter", "tiësto", "héctor lavoe", "willie colón",
        "el gran combo", "grupo niche", "joe arroyo", "celia cruz",
        "rubén blades", "richie ray", "bobby cruz"
    ]
    if any(k in artistas for k in s_plus_artistas):
        return "S+"

    # RANGO S: Épica Cinematográfica / Íconos Supremos / Titanes / Leyendas Trance / Salsa Brava
    s_artistas = [
        "alan silvestri", "carl orff", "rossini", "delibes", "michael hunter",
        "justice", "madonna", "lady gaga", "cher", "céline dion", "adele",
        "george michael", "abba", "kate bush", "ac/dc", "guns n' roses",
        "the rolling stones", "nirvana", "evanescence", "system of a down",
        "coldplay", "radiohead", "david bowie", "robert miles", "atb",
        "darude", "gigi d'agostino", "moby", "sidewalks and skeletons",
        "oscar d'león", "la dimensión latina", "fruko", "tito puente",
        "frankie ruiz", "tito nieves", "eddie santiago", "gilberto santa rosa",
        "ismael rivera", "cheo feliciano", "la-33"
    ]
    # Excepción: remix Club 69 de Madonna va a Rango A
    if "nothing really matters" in cancion and "peter rauhofer" in artistas:
        return "A"
    if any(k in artistas for k in s_artistas):
        return "S"

    # RANGO A+: Nostalgia Anime / Realeza Moderna / Peso Pesado / EDM Melódico / Vallenato Tradicional
    a_plus_artistas = [
        "ricardo silva", "adrian barba", "aaron montalvo", "anthony lo re",
        "bee gees", "irene cara", "vangelis", "the weeknd", "bruno mars",
        "alicia keys", "beyoncé", "roxette", "britney spears", "rihanna",
        "a-ha", "tears for fears", "tevin campbell", "lana del rey",
        "crowded house", "green day", "bon jovi", "aerosmith",
        "red hot chili peppers", "scorpions", "black sabbath", "metallica",
        "iron maiden", "eagles", "toto", "lynyrd skynyrd", "muse",
        "soda stereo", "heart", "avicii", "swedish house mafia",
        "calvin harris", "bob sinclar", "eric prydz", "disclosure",
        "alice deejay", "la bouche", "snap!", "corona", "patricia teherán",
        "rafael orozco", "binomio de oro", "jerry rivera", "maelo ruiz",
        "luis enrique", "víctor manuelle", "andy montañez", "sonora matancera",
        "the latin brothers", "roberto roena", "tito rojas"
    ]
    if any(k in artistas for k in a_plus_artistas) or "eye of the tiger" in cancion:
        return "A+"

    # RANGO A: Cruces Épicos / Pop Sólido / Nu Metal & Britpop / Himnos de Pista / Leyendas Decembrinas
    a_artistas = [
        "eminem", "stan bush", "dua lipa", "kylie minogue", "sia",
        "christina aguilera", "ariana grande", "onerepublic", "m83",
        "twenty one pilots", "nelly furtado", "la oreja de van gogh",
        "desireless", "shakira", "limp bizkit", "papa roach",
        "three days grace", "breaking benjamin", "seether", "oasis",
        "the verve", "blur", "kiss", "ramones", "depeche mode",
        "the cranberries", "dragonforce", "maná", "rata blanca",
        "david guetta", "martin garrix", "benny benassi", "alesso",
        "axwell", "madeon", "technotronic", "2 unlimited", "culture beat",
        "gala", "eiffel 65", "fancy", "pastor lopez", "rodolfo aicardi",
        "corraleros de majagual", "lisandro meza", "alfredo gutierrez",
        "afrosound", "vicente fernández", "marco antonio solís", "los bukis",
        "rey ruiz", "david pabon", "lebrón brothers", "galy galiano",
        "billo's caracas boys", "dr. dre", "snoop dogg", "50 cent",
        "ice cube", "coolio", "jay-z", "jaÿ-z", "fort minor"
    ]
    if any(k in artistas for k in a_artistas):
        return "A"

    # RANGO B: Toques Gamer / Fiesta Limpia / Himnos Noventeros / House Tropical / Excepciones Tropicales
    b_artistas = [
        "zarcort", "itowngameplay", "jamie lynn spears", "drake bell",
        "will smith", "pharrell williams", "ava max", "katy perry",
        "ed sheeran", "maroon 5", "backstreet boys", "*nsync", "spice girls",
        "black eyed peas", "bebe rexha", "taylor swift", "miley cyrus",
        "carly rae jepsen", "zara larsson", "ellie goulding", "aleks syntek",
        "carlos baute", "nickelback", "3 doors down", "hoobastank", "sum 41",
        "skillet", "the rasmus", "joan jett", "foreigner", "air supply",
        "europe", "survivor", "poison", "chuck berry", "vilma palma",
        "los abuelos de la nada", "robin schulz", "kygo", "nero", "don diablo",
        "duck sauce", "a-trak", "edward maya", "alexandra stan", "o-zone",
        "vengaboys", "haddaway", "dr. alban", "scooter", "modern talking",
        "009 sound system", "royal gigolos", "jorge celedón",
        "felipe peláez", "los 50 de joselito", "los tupamaros", "orquesta aragón",
        "willie gonzalez", "viti ruiz", "tony vega", "nelson y sus estrellas"
    ]
    if any(k in artistas for k in b_artistas):
        return "B"

    # RANGO C: Excepciones Puntuales / Pasan Raspando
    return "C"


def clasificar_pista(fila: pd.Series) -> dict:
    """Clasifica cada pista del catálogo según criterios de curaduría musicológica (UNAD / TEMPO REAL)."""
    artistas = str(fila.get("Artist Name(s)", "")).lower()
    cancion = str(fila.get("Track Name", "")).lower()
    generos = str(fila.get("Genres", "")).lower()

    # 1. Géneros y artistas vetados (Protocolo Cero Tolerancia)
    generos_excluidos = [
        "bad bunny", "wisin", "yandel", "j balvin", "don omar", "nicky jam",
        "plan b", "anuel aa", "daddy yankee", "maluma", "ozuna", "karol g",
        "manuel turizo", "feid", "jowell", "randy", "tego calderón", "mr. black",
        "bts", "justin bieber", "justin timberlake", "one direction", "psy",
        "peso pluma", "natanael cano", "fuerza regida", "jessi uribe",
        "yeison jiménez", "pipe bueno", "lil peep", "romeo santos", "aventura",
        "prince royce"
    ]

    # 2. Pistas en revisión por etiquetas gruperas o fusiones puntuales
    pistas_en_revision = [
        "marco antonio solís", "los bukis", "jennifer peña", "sebastian yatra"
    ]

    # 3. Núcleo Clásica, Ópera y Bandas Sonoras (Cine y Videojuegos)
    clasica_y_bandas_sonoras = [
        "bach", "wagner", "beethoven", "vivaldi", "tchaikovsky", "rossini",
        "delibes", "carl orff", "zimmer", "john williams", "alan silvestri",
        "era", "sezon", "kondo", "rozen", "kenji yamamoto", "pontus hultgren",
        "lionmight", "gaming world", "geek music", "jonnas heisenberg",
        "gmb sound team", "michael hunter"
    ]
    generos_clasicos_validos = [
        "ópera", "barroca", "score", "banda sonora", "música de videojuegos",
        "piano clásico", "música orquestal", "ballet"
    ]

    # 4. Excepciones Culturales y Memoria Formativa (Salsa, Vallenato, Tropical, Vicente y Rap de Infancia)
    excepciones_culturales_y_nostalgia = [
        "héctor lavoe", "willie colón", "el gran combo", "grupo niche",
        "joe arroyo", "celia cruz", "rubén blades", "richie ray", "bobby cruz",
        "oscar d'león", "la dimensión latina", "fruko", "tito puente",
        "frankie ruiz", "tito nieves", "eddie santiago", "gilberto santa rosa",
        "ismael rivera", "cheo feliciano", "la-33", "jerry rivera",
        "maelo ruiz", "luis enrique", "víctor manuelle", "andy montañez",
        "sonora matancera", "the latin brothers", "roberto roena", "tito rojas",
        "adolescent's orquesta", "orquesta los adolecente", "rey ruiz",
        "david pabon", "lebrón brothers", "galy galiano", "willie gonzalez",
        "viti ruiz", "tony vega", "nelson y sus estrellas", "orquesta aragón",
        "wayne gorbea", "cheo andujar", "ray de la paz", "sexteto juventud",
        "charanga america", "los jovenes del hierro", "velvet salsa",
        "los satélites", "orquesta inmensidad", "adalberto santiago",
        "los hijos de puerto rico", "orquesta original de manzanillo",
        "mon rivera", "alfredo linares", "tnt band", "hernán rojas",
        "los warahuaco", "la gran banda caleña", "las chicas del can",
        "pastor lopez", "rodolfo aicardi", "corraleros de majagual",
        "lisandro meza", "alfredo gutierrez", "afrosound", "miway",
        "billo's caracas boys", "binomio de oro", "rafael orozco",
        "patricia teherán", "jorge celedón", "felipe peláez",
        "los 50 de joselito", "los tupamaros", "jose muñoz", "leonel ospina",
        "el combo de las estrellas", "armando hernandez", "los melódicos",
        "adolfo echeverria", "joaquin bedoya", "lucho y rafa", "hernan dario",
        "bernardo sanchez", "gildardo montoya", "vicente fernández",
        "eminem", "dr. dre", "snoop dogg", "50 cent", "coolio", "ice cube",
        "wiz khalifa", "fort minor", "nach", "crooked stilo"
    ]

    # 5. Núcleo Principal: Pop, Rock, Metal y Electrónica Retro/Melódica
    nucleo_pop_rock_electronica = [
        "lady gaga", "michael jackson", "britney spears", "linkin park",
        "adele", "daft punk", "stardust", "thomas bangalter", "009 sound system",
        "evanescence", "green day", "the weeknd", "rihanna", "cher", "madonna",
        "soda stereo", "coldplay", "gorillaz", "dua lipa", "bruno mars",
        "bon jovi", "guns n' roses", "gigi d'agostino", "mauro picotto",
        "guru josh", "dzeko & torres", "stan bush", "danekoo1", "julieta venegas",
        "ana tijoux", "bob sinclar", "tony igy", "maná", "david guetta", "queen",
        "ac/dc", "nirvana", "metallica", "iron maiden", "system of a down",
        "skillet", "radiohead", "aerosmith", "depeche mode", "modern talking",
        "robert miles", "avicii", "calvin harris", "journey", "earth, wind & fire",
        "lipps inc.", "laura branigan", "irene cara", "sabrina", "vitamin c",
        "jamie lynn spears", "abba", "ramones", "black sabbath", "technotronic",
        "c & c music factory", "2 unlimited", "vengaboys", "house of pain",
        "blur", "spin doctors", "gala", "papa roach", "richard marx",
        "the outfield", "opus", "los abuelos de la nada", "michael sembello",
        "joan jett", "vangelis", "kool & the gang", "chris brown", "culture beat",
        "jonas blue", "black eyed peas", "disclosure", "scatman john",
        "bronski beat", "kate bush", "miley cyrus", "pharrell williams", "atb",
        "carla morrison", "powfu", "oliver tree", "carly rae jepsen", "m83",
        "bingo players", "saint motel", "kanye west", "crowded house", "fancy",
        "heart", "desireless", "kiss", "david bowie", "the cranberries",
        "sidewalks and skeletons", "led zeppelin", "royal gigolos", "tiësto",
        "post malone", "ace of base", "roxette", "sean paul", "living colour",
        "lynyrd skynyrd", "toto", "x-ecutioners", "chuck berry", "zarcort",
        "flo rida", "aleks syntek", "jesse & joy", "the jacksons", "bonnie tyler",
        "egzod", "whitney houston", "foreigner", "white town", "air supply",
        "savage garden", "backstreet boys", "dido", "the strumbellas",
        "carlos baute", "robin schulz", "justice", "yeah yeah yeahs", "duck sauce",
        "darude", "a touch of class", "snap!", "new radicals", "corona",
        "rata blanca", "elton john", "janji", "la bouche", "iyaz",
        "enrique iglesias", "charlie puth", "lorde", "sombr", "nelly",
        "vanessa carlton", "eric prydz", "robin s", "stromae", "swedish house mafia",
        "edward maya", "jennifer lopez", "lewis capaldi", "sia",
        "the rolling stones", "eagles", "céline dion", "survivor",
        "louis armstrong", "wham!", "europe", "alok", "alesso", "ava max",
        "christina aguilera", "moby", "vilma palma", "wos", "beyoncé",
        "lifehouse", "canserbero", "24kgoldn", "magic!", "glass animals",
        "miki matsubara", "bob marley", "will smith", "la oreja de van gogh",
        "mgmt", "f.r. david", "ravyn lenae", "nelly furtado", "seal",
        "september", "muse", "shakira", "katy perry", "red hot chili peppers",
        "martin garrix", "oasis", "ariana grande", "bebe rexha", "jason derulo",
        "mike posner", "selena gomez", "naughty boy", "cabas", "robin thicke",
        "lilly wood", "videoclub", "ellie goulding", "haddaway", "daniel powter",
        "george michael", "cutting crew", "billy ocean", "axwell", "rema",
        "don diablo", "fun.", "spice girls", "john newman", "john lennon",
        "a flock of seagulls", "new kids on the block", "the beach boys",
        "poison", "imagine dragons", "zara larsson", "clean bandit",
        "manuel medrano", "breaking benjamin", "3 doors down", "sum 41",
        "crazy town", "the verve", "hoobastank", "the rasmus",
        "alanis morissette", "eurythmics", "kygo", "the chainsmokers",
        "remy zero", "maroon 5", "miranda!", "jack ü", "omi", "zayn",
        "jordin sparks", "rockwell", "tevin campbell", "onerepublic",
        "robbie williams", "b.o.b", "mc hammer", "yves larock",
        "foster the people", "alicia keys", "alexandra stan", "yolanda be cool",
        "arrows to athens", "christina perri", "passenger", "benson boone",
        "shawn mendes", "alphaville", "taylor swift", "capital cities",
        "rick astley", "jason mraz", "jessie j", "dan balan", "usher", "pitbull",
        "neon trees", "scooter", "lmfao", "gym class heroes"
    ]

    rango_tier = asignar_tier(fila)

    # Evaluación jerárquica estricta
    if (
        rango_tier == "D"
        or any(k in artistas for k in generos_excluidos)
        or ("work" in cancion and "rihanna" in artistas)
    ):
        return {
            "Categoria_Analisis": "Excluida (Géneros Vetados)",
            "Criterio_Clasificacion": "Pertenece a circuitos urbanos comerciales, bachata, trap, guaracha o pop prefabricado.",
            "Rango_Tier": "D"
        }
    elif any(k in artistas for k in pistas_en_revision) or (
        "maná" in artistas and "juan luis guerra" in artistas
    ) or (
        "pitbull" in artistas and "marc anthony" in artistas
    ):
        return {
            "Categoria_Analisis": "En Revisión (Fusión / Grupera)",
            "Criterio_Clasificacion": "Contiene etiquetas de ranchera/grupera externa o fusiones tropicales/urbanas.",
            "Rango_Tier": rango_tier
        }
    elif any(k in artistas for k in clasica_y_bandas_sonoras) or (
        ("música clásica" in generos and "electrónica" not in generos)
        or any(g in generos for g in generos_clasicos_validos)
    ):
        return {
            "Categoria_Analisis": "Núcleo Principal (Clásica y Bandas Sonoras)",
            "Criterio_Clasificacion": "Composición instrumental y orquestal pura (cine, videojuegos y obras clásicas).",
            "Rango_Tier": rango_tier
        }
    elif any(k in artistas for k in excepciones_culturales_y_nostalgia):
        return {
            "Categoria_Analisis": "Excepción Cultural y Memoria Formativa",
            "Criterio_Clasificacion": "Salsa/vallenato tradicional familiar, legado de Vicente Fernández o hip hop de infancia.",
            "Rango_Tier": rango_tier
        }
    elif any(k in artistas for k in nucleo_pop_rock_electronica):
        return {
            "Categoria_Analisis": "Núcleo Principal (Pop, Rock y Electrónica)",
            "Criterio_Clasificacion": "Cohesión melódica, rock/metal clásico y electrónica retro/melódica.",
            "Rango_Tier": rango_tier
        }
    else:
        return {
            "Categoria_Analisis": "Núcleo Principal (Catálogo Consolidado)",
            "Criterio_Clasificacion": "Obra validada por afinidad melódica e histórica sin presencia urbana.",
            "Rango_Tier": rango_tier
        }


def buscar_csv(ruta_sugerida: str) -> str:
    """Busca el archivo CSV exportado de Spotify en la carpeta del proyecto."""
    if os.path.exists(ruta_sugerida):
        return ruta_sugerida

    posibles_rutas = [
        "data/playlist_auditada_338.csv",
        "playlist_auditada_338.csv",
        "data/playlist_auditada_331.csv",
        "playlist_auditada_331.csv",
        "data/Liked_Songs.csv",
        "Liked_Songs.csv"
    ]
    for ruta in posibles_rutas:
        if os.path.exists(ruta):
            return ruta

    csv_encontrados = sorted(
        glob.glob("data/*.csv") + glob.glob("../data/*.csv") + glob.glob("*.csv")
    )
    # Evitar leer como entrada el propio archivo de salida depurado
    csv_entrada = [c for c in csv_encontrados if "depurada" not in os.path.basename(c).lower()]
    return csv_entrada[0] if csv_entrada else ""


def ejecutar_analisis(ruta_csv: str = "data/playlist_auditada_338.csv") -> None:
    """Ejecuta el análisis exploratorio de datos (EDA) y exporta la versión depurada."""
    ruta_real = buscar_csv(ruta_csv)

    if not ruta_real:
        print("[ERROR] No se encontró ningún archivo .csv en la carpeta actual ni en 'data/'.")
        sys.exit(1)

    print(f"[OK] Archivo cargado correctamente: {ruta_real}\n")
    df = pd.read_csv(ruta_real).drop_duplicates(subset=["Track URI"])
    resultados = df.apply(clasificar_pista, axis=1, result_type="expand")

    # Reemplazar columnas previas de análisis si ya existían en el CSV
    cols_analisis = ["Categoria_Analisis", "Criterio_Clasificacion", "Rango_Tier"]
    df_limpio = df.drop(columns=[c for c in cols_analisis if c in df.columns])
    df_analizado = pd.concat([df_limpio, resultados], axis=1)

    metricas = ["Danceability", "Energy", "Acousticness", "Instrumentalness", "Valence", "Tempo"]
    metricas_disponibles = [col for col in metricas if col in df_analizado.columns]

    print("=" * 80)
    print(f"  AUDITORÍA MUSICOLÓGICA Y EDA — CLUB TEMPO REAL / UNAD (N = {len(df_analizado)} PISTAS)")
    print("  Curador: Steven • Auditoría y Criterio: Jairo • Cierre Oficial (338 Temas)")
    print("=" * 80)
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

    print("=== DISTRIBUCIÓN JERÁRQUICA POR TIER LIST (S+ A D) ===")
    orden_tiers = ["S+", "S", "A+", "A", "B", "C", "D"]
    conteo_tier = df_analizado["Rango_Tier"].value_counts().reindex(orden_tiers, fill_value=0)
    pct_tier = (conteo_tier / len(df_analizado) * 100).round(2)
    resumen_tier = pd.DataFrame({"Pistas": conteo_tier, "Porcentaje (%)": pct_tier})
    print(resumen_tier.to_string())
    print()

    # Exportar el CSV depurado (excluyendo pistas vetadas o en revisión)
    df_depurado = df_analizado[
        ~df_analizado["Categoria_Analisis"].isin(["Excluida (Géneros Vetados)", "En Revisión (Fusión / Grupera)"])
    ]
    archivo_salida = "data/playlist_depurada_unad.csv" if os.path.exists("data") else "playlist_depurada_unad.csv"
    df_depurado.to_csv(archivo_salida, index=False, encoding="utf-8-sig")

    excluidas = (df_analizado["Categoria_Analisis"] == "Excluida (Géneros Vetados)").sum()
    en_revision = (df_analizado["Categoria_Analisis"] == "En Revisión (Fusión / Grupera)").sum()
    print("=== RESUMEN DE AUDITORÍA CERRADA Y EXPORTACIÓN ===")
    print(f"• Presencia de géneros vetados   : {excluidas} pistas ({excluidas / len(df_analizado) * 100:.2f} %)")
    print(f"• Pistas en revisión detectadas  : {en_revision} pistas")
    print(f"• Archivo depurado generado      : '{archivo_salida}' ({len(df_depurado)} pistas activas)")
    print("=" * 80)


if __name__ == "__main__":
    ruta_arg = sys.argv[1] if len(sys.argv) > 1 else "data/playlist_auditada_338.csv"
    ejecutar_analisis(ruta_arg)
