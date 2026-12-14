/* ============================================================
   TEMPO REAL · Auditoría Musicológica — src/app.js (COMPLETO)
   ============================================================ */

const GENEROS_Y_PALABRAS_ODIADAS = [
  "reggaeton","regueton","reguetón","urbano","bachata","guaracha","champeta","trap","trap soul","dembow","merengue","corridos","chicha","música popular","musica popular","ranchera","mariachi","banda","despecho","cantina","k-pop","korean pop","boy band","teen pop","post-teen pop","canadian pop","latin pop","pop reggaeton","electrocumbia","hyperpop","bubblegum","perreo","bellakeo","tumbado","bélico","belico","malianteo","cumbia villera","exotica","exótica","vallenato","vallenato moderno","nueva ola","balada","ballad","latin ballad","balada romántica","romantic","cortavenas","plancha","música de plancha","música campesina","bolero moderno","old school reggaeton","hip hop","cumbia","hip-hop","rap","drill","phonk","boom bap","grime","hip hop latino","reggae en español","urbano latino","hip hop mexicano","house latino","techengue","tech house","tribal house","rkt","turreo","trap argentino"
];

const CONTAMINACION_EXTERNA = [
  "feid","karol g","bad bunny","j balvin","maluma","anuel aa","ozuna","daddy yankee","wisin","yandel","don omar","jowell","randy","nicky jam","tego calderón","tego calderon","ivy queen","arcángel","arcangel","de la ghetto","farruko","rauw alejandro","myke towers","jhayco","jhay cortez","sech","dalex","lenny tavárez","lenny tavarez","justin quiles","manuel turizo","camilo","sebastián yatra","sebastian yatra","piso 21","cnco","nicki nicole","bizarrap","duki","tiago pzk","maria becerra","emilia mernes","tini stoessel","lali esposito","quevedo","rosalía","rosalia","c. tangana","plan b","chencho corleone","maldy","zion & lennox","ñengo flow","nengo flow","cosculluela","farina","natti natasha","becky g","anitta","luísa sonza","luisa sonza","young miko","gabriel mora","tainy","bryant myers","eladio carrión","eladio carrion","noriel","darell","almighty","jon z","kendo kaponi","baby rasta","alexis y fido","trebol clan","hector el father","héctor el father","tito el bambino","magnate y valentino","rkm & ken-y","rakim y ken-y","mishelle master boys","blessd","ryan castro","kris r","pirlo","dfzm","westcol","de la rose","beéle","beele","kapo","boza","danny ocean","jiggy drama","micro tdh","mau y ricky","evaluna","greeicy","rafael pina","lobo","eddie o. cruz","kenny vazquez","mike bahía","mike bahia","llane","chocquibtown","goyo","tostao","slow mike","syko","ñejo","nejo","dalmata","julio voltio","jking","jory boy","mc davo","fatboi","akapellah","dj maff","snow tha product","totoy el frio","fetty wap","300 entertainment","el alfa","tokischa","rochy rd","chimbala","bulin 47","kiko el crazy","yailin","la más viral","la mas viral","shadow blow","mozart la para","lírico en la casa","lirico en la casa","haraca kiko","braulio fogon","angel dior","fetti031","ceky viciny","la insuperable","dowba montana","faraón love shady","faraon love shady","dj victor cardenas","victor cardenas","fumaratto","marcela reyes","dj tiago","juan magán","juan magan","osmani garcia","gente de zona","jacob forever","el micha","yilberking","sebastian roldan","john arrubla","axel house","mesita","bandido","j rodis","aleteo beatz","cornetto","daniel parranda","david valencia","dayvi","dimelo yssa","dj dasten","dj fellon","dj goozo","dj monkey white","dj pereira","dj rocka","dylan moreno","ed martínez","fercho pargas","griimpa","jacobo palacio","javier aguirre","jc arcila","jhondiez","jilbertin mundo","joseph qas","karen méndez","kelly ruiz","las ratas","leeb","linares","lozvan","manco the sound","manguito","martinwhite","massianello","michael ortiz","mr jeison","nati g","nico parga","papuxxx","revelo","samanta duque","santiago cardona","sergio acosta","shaeli","susan díaz","yilberking","romeo santos","aventura","prince royce","juan luis guerra","frank reyes","antony santos","luis vargas","raulin rodriguez","zacarias ferreira","joe veras","hector acosta","el torito","toby love","xtreme","leslie grace","dani j","grupo extra","kewin cosmos","pinto picasso","elvis martinez","ricky martin","omega el fuerte","ala jaza","sujeto oro 24","tulile","amara la negra","silvio mora","los hermanos rosario","elvis crespo","olga tañón","olga tanon","eddy herrera","sergio vargas","wilfrido vargas","fernando villalona","kinito méndez","kinito mendez","rikarena","oro sólido","oro solido","proyecto uno","ilegales","fulanito","sandy & papo","miriam cruz","milly quezada","la makina","el sentir de la bachata","merengue de amor","fanny lu","arce cumbia","victor benachí","peso pluma","natanael cano","fuerza regida","junior h","eslabon armado","grupo frontera","carin león","carin leon","christian nodal","luis r conriquez","tito double p","gabito ballesteros","chino pacas","oscar maydon","xavi","marca mp","marca registrada","grupo firme","banda ms","la arrolladora","calibre 50","los dos carnales","gerardo ortiz","alfredo olivas","julión álvarez","julion alvarez","edén muñoz","eden munoz","espinosa paz","intocable","grupo pesado","diego herrera","joss favela","regulo caro","el komander","mr. black","mr black","kevin florez","kevin flórez","twister el rey","young f","bazurto all stars","charles king","louis towers","el sayayin","el afinaito","papo man","koffe el kafetero","yeison jiménez","yeison jimenez","darío gómez","dario gomez","charrito negro","jessi uribe","paola jara","pipe bueno","dj jailton","luis alberto posada","johnny rivera","jhonny rivera","alzate","francy","arelys henao","marbelle","giovanny ayala","uriel henao","el andariego","hernán gómez","hernan gomez","luisito muñoz","jhon alex castaño","jhon alex castano","fernando burbano","andrés cepeda","andres cepeda","k-ramones","mariachi","ranchenato","alfonso assia","justin bieber","justin timberlake","bts","one direction","psy","kerli","fools garden","taio cruz","chino & nacho","blackpink","twice","stray kids","exo","seventeen","newjeans","aespa","le sserafim","enhypen","ateez","red velvet","itzy","got7","monsta x","bigbang","2ne1","liam payne","louis tomlinson","niall horan","2 chainz","harry styles","camila cabello","olivia rodrigo","billie eilish","meghan trainor","austin mahone","cody simpson","jojo siwa","megan thee stallion","doja cat","ice spice","lil nas x","6ix9ine","lil pump","lil xan","xxxtentacion","ty dolla $ign","juice wrld","lil uzi vert","travis scott","nicki minaj","nicky minaj","cardi b","young thug","gunna","lil baby","kodak black","tyga","french montana","dj khaled","bad gyal","iggy azalea","peter manjarres","peter manjarrés","martin elias","silvestre dangond","martín elías","churo diaz","churo díaz","mono zabaleta","elder dayan","elder dayán","luifer cuello","kvras","cayito dangond","orlando liñan","orlando liñán","ana del castillo","diego daza","karen lizarazo","carlos vives","fonseca","bacilos","morat","juan palau"
];

const S_PLUS_ARTISTAS = ["kondo","kenji yamamoto","super mario 64","gmb sound team","rozen","pontus hultgren","sezon","gaming world","jonnas heisenberg","lionmight","hans zimmer","john williams","beethoven","vivaldi","bach","wagner","tchaikovsky","michael jackson","whitney houston","queen","linkin park","led zeppelin","pink floyd","the beatles","john lennon","daft punk","stardust","thomas bangalter","tiësto","héctor lavoe","hector lavoe","willie colón","willie colon","el gran combo","grupo niche","joe arroyo","celia cruz","rubén blades","ruben blades","richie ray","bobby cruz"];
const S_ARTISTAS = ["alan silvestri","carl orff","rossini","delibes","era","michael hunter","danny elfman","al green","james brown","louis armstrong","justice","madonna","lady gaga","cher","prince","céline dion","adele","elton john","george michael","wham!","abba","kate bush","ac/dc","guns n' roses","the rolling stones","nirvana","evanescence","system of a down","coldplay","radiohead","david bowie","bob marley","robert miles","atb","darude","gigi d'agostino","moby","cyndi lauper","sidewalks and skeletons","oscar d'león","oscar d'leon","r.e.m.","la dimensión latina","fruko","tito puente","frankie ruiz","tito nieves","eddie santiago","gilberto santa rosa","ismael rivera","cheo feliciano","mon rivera","adalberto santiago","la-33"];
const A_PLUS_ARTISTAS = ["ricardo silva","adrian barba","aaron montalvo","anthony lo re","bee gees","irene cara","michael sembello","berlin","vangelis","the weeknd","bruno mars","alicia keys","beyoncé","roxette","britney spears","rihanna","a-ha","tears for fears","eurythmics","alphaville","a flock of seagulls","laura branigan","cutting crew","billy ocean","starship","bonnie tyler","earth, wind & fire","gloria gaynor","dido","tevin campbell","lana del rey","crowded house","patrice rushen","gorillaz","dead by sunrise","green day","bon jovi","aerosmith","red hot chili peppers","scorpions","black sabbath","metallica","judas priest","iron maiden","eagles","toto","lynyrd skynyrd","muse","soda stereo","heart","avicii","swedish house mafia","calvin harris","bob sinclar","eric prydz","disclosure","ace of base","alice deejay","la bouche","snap!","corona","patricia teherán","rafael orozco","binomio de oro","jerry rivera","maelo ruiz","luis enrique","víctor manuelle","victor manuelle","andy montañez","sonora matancera","the latin brothers","roberto roena","tito rojas","hansel y raul","la suprema corte","luisito ayala","puerto rican power","orquesta inmensidad","edgar joel","ray de la paz","alfredo linares","tnt band","sexteto juventud","charanga america","wayne gorbea","original de manzanillo","los satélites","los satelites","los jovenes del hierro","cheo andujar","avenged sevenfold"];
const A_ARTISTAS = ["eminem","coolio","stan bush","paramore","the white stripes","kid cudi","ratatat","hombres g","la unión","los enanitos verdes","caifanes","los prisioneros","la ley","juanes","julieta venegas","drowning pool","alejandro fernández","the calling","bad wolves","dua lipa","kylie minogue","sia","christina aguilera","ariana grande","onerepublic","m83","mgmt","capital cities","foster the people","glass animals","twenty one pilots","nelly furtado","alanis morissette","stromae","miki matsubara","videoclub","the beach boys","kool & the gang","lipps inc.","la oreja de van gogh","miranda!","desireless","shakira","limp bizkit","papa roach","three days grace","breaking benjamin","seether","oasis","the verve","blur","kiss","ramones","depeche mode","x-ecutioners","the cranberries","dragonforce","maná","rata blanca","david guetta","martin garrix","benny benassi","alesso","axwell","madeon","guru josh","mauro picotto","c & c music factory","robin s","technotronic","2 unlimited","culture beat","gala","eiffel 65","fancy","pastor lopez","rodolfo aicardi","corraleros de majagual","lisandro meza","alfredo gutierrez","afrosound","la sonora dinamita","los melódicos","armando hernandez","el combo de las estrellas","adolfo echeverria","vicente fernández","marco antonio solís","los bukis","rey ruiz","david pabon","david pabón","lebrón brothers","los hijos de puerto rico","orquesta los adolecente","galy galiano","billo's","dr. dre","snoop dogg","50 cent","ice cube","jay-z","jaÿ-z","fort minor","nach","miguel morales","los diablitos","jesús manuel estrada","jesus manuel estrada","los inquietos del vallenato","nelson velasquez","nelson velásquez","los chiches del vallenato","los gigantes del vallenato","hebert vargas","diomedes díaz","diomedes diaz","otto serge","los hermanos zuleta","silvio brito","ivan villazon","iván villazón","beto zabaleta","sagitario","victor nain","jesús manuel","omar geles","jean carlos centeno","jorge oñate","jorge onate","alejo durán","alejo duran","escalona","rafael escalona","leandro díaz","leandro diaz","calixto ochoa","emiliano zuleta","poncho zuleta","los betos","farid ortiz","adanies díaz","adanies diaz","marcos díaz","marcos diaz","armando mendoza","el caballero gaucho","los playas","románticos del vallenato","romanticos del vallenato"];
const B_ARTISTAS = ["4 non blondes","zarcort","itowngameplay","jamie lynn spears","drake bell","will smith","pharrell williams","post malone","teddybears","ava max","katy perry","ed sheeran","maroon 5","backstreet boys","*nsync","new kids on the block","spice girls","black eyed peas","usher","clean bandit","robbie williams","savage garden","vanessa carlton","daniel powter","john newman","jason mraz","kesha","jessie j","tom odell","lewis capaldi","benson boone","lorde","rockwell","rick astley","sabrina","september","saint motel","the strumbellas","bebe rexha","taylor swift","miley cyrus","carly rae jepsen","zara larsson","ellie goulding","aleks syntek","carlos baute","belinda","jesse & joy","axel","cabas","manuel medrano","carla morrison","magic!","enrique iglesias","nickelback","3 doors down","hoobastank","sum 41","skillet","the rasmus","joan jett","foreigner","air supply","europe","survivor","poison","chuck berry","vilma palma","los abuelos de la nada","opus","house of pain","mc hammer","macklemore","canserbero","chris brown","robin schulz","kygo","nero","don diablo","duck sauce","a-trak","edward maya","alexandra stan","o-zone","vengaboys","haddaway","dr. alban","scooter","modern talking","baltimora","whigfield","scatman john","a touch of class","junior senior","dan balan","yves larock","white town","f.r. david","danekoo1","egzod","vanze","009 sound system","royal gigolos","jorge celedón","felipe peláez","los embajadores vallenatos","los 50 de joselito","los tupamaros","orquesta aragón","willie gonzalez","willie gonzález","viti ruiz","tony vega","nelson y sus estrellas","hernán rojas","los warahuaco","la gran banda caleña","lucho y rafa","leonel ospina","jose muñoz","gildardo montoya","joaquin bedoya","hernan dario","bernardo sanchez","las chicas del can","jennifer peña","sabrina carpenter","sonny & cher","cascada","kelly rowland","tove lo","drake","laura pausini","natalie imbruglia","the primitives","b.j. thomas","teriyaki boyz","ludacris","sammy adams","djo","chad kroeger","wiz khalifa","alan walker","vitamin c","animi","artificial fear","seal","nelly","jennifer lopez","pitbull","akon","travie mccoy","b.o.b","jordin sparks"];
const C_ARTISTAS = ["flo rida","sean paul","lmfao","jason derulo","charlie puth","shawn mendes","selena gomez","naughty boy","iyaz","gym class heroes","robin thicke","24kgoldn","kina","powfu","sombr","ravyn lenae","oliver tree","imagine dragons","crazy town","lifehouse","new radicals","spin doctors","the outfield","richard marx","living colour","cheap trick","pilot","remy zero","arrows to athens","crooked stilo","the chainsmokers","alok","felix jaehn","seeb","bingo players","tony igy","yolanda be cool","jack ü","skrillex","david may","janji","miway","kanye west","kaleth morales"];

/* ---------- PARSER CSV ---------- */
function parseCSV(texto, separador = ",") {
  const filas = []; let fila = [], campo = "", enComillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (enComillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') enComillas = false;
      else campo += c;
    } else {
      if (c === '"') enComillas = true;
      else if (c === separador) { fila.push(campo); campo = ""; }
      else if (c === "\n" || c === "\r") {
        if (campo !== "" || fila.length) { fila.push(campo); filas.push(fila); fila = []; campo = ""; }
        if (c === "\r" && texto[i + 1] === "\n") i++;
      } else campo += c;
    }
  }
  if (campo !== "" || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}
function detectarSeparador(texto) {
  const primera = texto.split("\n")[0];
  const conteo = { ",": 0, ";": 0, "\t": 0 };
  for (const c of primera) if (c in conteo) conteo[c]++;
  return Object.entries(conteo).sort((a, b) => b[1] - a[1])[0][0];
}

/* ---------- NORMALIZACIÓN ---------- */
function normalizarPista(obj) {
  const g = (k) => obj[k] ?? obj[k.toLowerCase()] ?? "";
  return {
    artistas: String(g("Artist Name(s)") || g("artista") || g("artist") || "").trim(),
    cancion:  String(g("Track Name") || g("cancion") || g("track") || "").trim(),
    generos:  String(g("Genres") || g("generos") || g("genre") || "").trim(),
    album:    String(g("Album Name") || g("album") || "").trim(),
    sello:    String(g("Record Label") || g("sello") || "").trim(),
    duracion: Number(g("Duration (ms)") || g("duracion") || 1) || 0,
    tierCSV:  String(g("Rango_Tier") || g("tier") || "").trim().toUpperCase()
  };
}

/* ---------- AUDITORÍA ---------- */
function auditarPista(pista) {
  const artistas = pista.artistas.toLowerCase();
  const cancion  = pista.cancion.toLowerCase();
  const generos  = pista.generos.toLowerCase();
  const album    = pista.album.toLowerCase();
  const sello    = pista.sello.toLowerCase();

  if (!cancion || cancion === "nan" || !artistas || artistas === "nan" || pista.duracion <= 0) {
    return { estado: "REPROBADA", motivo: "Pista corrupta / sin metadatos", tier: "D" };
  }

  const excepciones = [
    { t: () => cancion.includes("bendita tu luz") && artistas.includes("maná"), tier: "B" },
    { t: () => cancion.includes("nothing really matters") && artistas.includes("peter rauhofer"), tier: "A" },
    { t: () => cancion.includes("eye of the tiger"), tier: "A+" },
    { t: () => cancion.includes("work") && artistas.includes("rihanna"), tier: "D" },
    { t: () => artistas.includes("shakira") && /urbano|reggaeton|trap/.test(generos), tier: "D" },
    { t: () => artistas.includes("bebe rexha") && artistas.includes("nicki minaj"), tier: "B" },
    { t: () => artistas.includes("bruno mars") && artistas.includes("cardi b"), tier: "A+" },
    { t: () => artistas.includes("kylie minogue"), tier: "A" },
    { t: () => artistas.includes("ariana grande") && artistas.includes("iggy azalea"), tier: "A" },
    { t: () => artistas.includes("dua lipa") && artistas.includes("dababy"), tier: "A" },
    { t: () => artistas.includes("the weeknd") && artistas.includes("playboi carti"), tier: "A+" },
    { t: () => artistas.includes("jesús manuel"), tier: "A" },
    { t: () => artistas.includes("justin bieber"), tier: "D" },
    { t: () => artistas.includes("the chainsmokers"), tier: "A" },
    { t: () => artistas.includes("vicente fernández"), tier: "A" },
    { t: () => artistas.includes("miway"), tier: "C" }
  ];
  for (const ex of excepciones) {
    if (ex.t()) return { estado: ex.tier === "D" ? "REPROBADA" : "APROBADA", motivo: "Excepción manual (lista)", tier: ex.tier };
  }

  const unaPalabra = ["merengue","bachata","exótica","guaracha","trap","hip hop","champeta","corridos bélicos","corrido","ranchera","mariachi","música popular","música campesina","cumbia","electrocumbia","chicha"];
  if (unaPalabra.includes(generos.trim())) return { estado: "REPROBADA", motivo: "Género vetado: " + generos.trim(), tier: "D" };

  if (CONTAMINACION_EXTERNA.some(c => artistas.includes(c) || album.includes(c) || sello.includes(c))) {
    return { estado: "REPROBADA", motivo: "Artista/álbum/sello en lista de vetados", tier: "D" };
  }

  const blancas = [
    { l: S_PLUS_ARTISTAS, t: "S+" }, { l: S_ARTISTAS, t: "S" },
    { l: A_PLUS_ARTISTAS, t: "A+" }, { l: A_ARTISTAS, t: "A" },
    { l: B_ARTISTAS, t: "B" },       { l: C_ARTISTAS, t: "C" }
  ];
  for (const { l, t } of blancas) {
    if (l.some(k => artistas.includes(k))) return { estado: "APROBADA", motivo: "Lista blanca " + t, tier: t };
  }

  if (GENEROS_Y_PALABRAS_ODIADAS.some(p => generos.includes(p) || album.includes(p) || cancion.includes(p))) {
    return { estado: "REPROBADA", motivo: "Género vetado por palabra clave", tier: "D" };
  }

  return { estado: "APROBADA", motivo: "Sin vetos detectados", tier: pista.tierCSV || "C" };
}

/* ---------- ESTADO ---------- */
let pistas = [];
let filtroActual = "TODOS";
let mediaAudio = {};
let mediaVideo = [];

const $ = (id) => document.getElementById(id);
const dropzone = $("dropzone");
const fileInput = $("fileInput");
const nombreArchivo = $("nombreArchivo");
const tbody = $("tbodyAuditoria");

/* ---------- SLUG + CONVENCIÓN MEDIA ---------- */
function slug(s) {
  return String(s || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}
function clavesPista(p) {
  const a = slug(p.artistas), c = slug(p.cancion);
  return [`${a}__${c}`, `${a}_${c}`, `${a}-${c}`, `${c}`, `${c}__${a}`, `${c}_${a}`];
}
function urlAudioPara(p) {
  for (const k of clavesPista(p)) if (mediaAudio[k]) return mediaAudio[k];
  return `audio/${slug(p.artistas)}__${slug(p.cancion)}.mp3`;
}
function urlVideoPara(i = 0) {
  if (mediaVideo.length) return mediaVideo[Math.min(i, mediaVideo.length - 1)];
  return "video/video1.mp4";
}

/* ---------- CARGA MEDIA AUTO ---------- */
async function cargarMediaAutomatica() {
  const manifiestos = ["media_manifest.json","datos/media_manifest.json","archivos.json","datos/archivos.json","media.json"];
  for (const url of manifiestos) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const json = await res.json();
      if (Array.isArray(json.audios)) {
        json.audios.forEach(a => {
          if (typeof a === "string") mediaAudio[slug(a.replace(/\.[^.]+$/, ""))] = a;
          else if (a && (a.ruta || a.src || a.archivo)) {
            const ruta = a.ruta || a.src || a.archivo;
            mediaAudio[slug(a.clave || a.nombre || ruta.replace(/\.[^.]+$/, ""))] = ruta;
          }
        });
      } else if (json.audios && typeof json.audios === "object") {
        Object.entries(json.audios).forEach(([k, v]) => mediaAudio[slug(k)] = String(v));
      }
      if (Array.isArray(json.videos)) {
        mediaVideo = json.videos.map(v => typeof v === "string" ? v : (v.ruta || v.src || v.archivo)).filter(Boolean);
      } else if (typeof json.video === "string") {
        mediaVideo = [json.video];
      }
      break;
    } catch (err) { console.warn("[media] no se pudo leer", url, err); }
  }
  aplicarRutasDelCatalogo();
  renderVideoFrame();
}
function aplicarRutasDelCatalogo() {
  pistas.forEach(p => {
    const raw = p._raw || {};
    const ruta = raw.audio || raw.mp3 || raw.archivo_audio || raw.Audio || "";
    if (ruta) mediaAudio[slug(p.artistas) + "__" + slug(p.cancion)] = ruta;
    const v = raw.video || raw.mp4 || raw.archivo_video || "";
    if (v && !mediaVideo.includes(v)) mediaVideo.push(v);
  });
}
function renderVideoFrame() {
  const video = $("video");
  if (!video) return;
  const src = urlVideoPara(0);
  const source = video.querySelector("source");
  if (source) source.setAttribute("src", src);
  else { const s = document.createElement("source"); s.src = src; s.type = "video/mp4"; video.appendChild(s); }
  video.load();
}
function actualizarPreviewFrame(tipo, src, titulo) {
  const frame = $("previewFrame");
  if (!frame) return;
  frame.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;background:#05070d;color:#e2e8f0;font-family:JetBrains Mono,monospace;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;}h3{margin:0 0 10px;color:#22d3ee;font-size:.8rem;letter-spacing:1px;text-transform:uppercase;}${tipo==="audio"?"audio{width:92%;}":"video{width:96%;max-height:85vh;border-radius:10px;background:#000;}"}</style></head><body><h3>${titulo}</h3>${tipo==="audio"?`<audio controls autoplay src="${src}"></audio>`:`<video controls autoplay src="${src}"></video>`}</body></html>`;
}

/* ---------- CARGA MANUAL ---------- */
dropzone?.addEventListener("click", () => fileInput.click());
dropzone?.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
dropzone?.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
dropzone?.addEventListener("drop", (e) => { e.preventDefault(); dropzone.classList.remove("dragover"); if (e.dataTransfer.files.length) procesarArchivo(e.dataTransfer.files[0]); });
fileInput?.addEventListener("change", (e) => { if (e.target.files.length) procesarArchivo(e.target.files[0]); });

function procesarArchivo(file) {
  if (nombreArchivo) nombreArchivo.textContent = "📄 " + file.name;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const texto = e.target.result;
      let datos = [];
      if (file.name.toLowerCase().endsWith(".json")) {
        const parsed = JSON.parse(texto);
        datos = Array.isArray(parsed) ? parsed : (parsed.pistas || parsed.tracks || parsed.canciones || []);
      } else {
        const sep = detectarSeparador(texto);
        const filas = parseCSV(texto, sep);
        const cab = filas[0].map(c => c.trim());
        datos = filas.slice(1).map(f => {
          const o = {};
          cab.forEach((c, i) => { o[c] = f[i] ?? ""; });
          return o;
        });
      }
      cargarPistas(datos);
    } catch (err) {
      alert("Error leyendo archivo: " + err.message);
    }
  };
  reader.readAsText(file, "UTF-8");
}

function cargarPistas(datos) {
  pistas = datos.map(d => {
    const p = normalizarPista(d);
    const v = auditarPista(p);
    return { ...p, ...v, _raw: d };
  });
  aplicarRutasDelCatalogo();
  renderizar();
  $("reproducciones")?.classList.add("visible");
  renderVideoFrame();
}

/* ---------- RENDER TABLA ---------- */
function renderizar() {
  const filtradas = filtroActual === "TODOS"
    ? pistas
    : pistas.filter(p => filtroActual === "APROBADAS" ? p.estado === "APROBADA" : p.estado === "REPROBADA");

  const total = pistas.length;
  const ok = pistas.filter(p => p.estado === "APROBADA").length;
  const bad = total - ok;

  if ($("numTotal")) $("numTotal").textContent = total;
  if ($("numAprobadas")) $("numAprobadas").textContent = ok;
  if ($("numReprobadas")) $("numReprobadas").textContent = bad;

  if (!tbody) return;

  if (!filtradas.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:2rem;font-family:'JetBrains Mono',monospace;">// Sin resultados para este filtro</td></tr>`;
    renderListaRepro([]);
    return;
  }

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  tbody.innerHTML = filtradas.map(p => {
    const esOk = p.estado === "APROBADA";
    const badge = badgeTierHTML(p.tier);
    return `
      <tr>
        <td>${esc(p.artistas)}</td>
        <td>${esc(p.cancion)}</td>
        <td>${esc(p.generos)}</td>
        <td>${badge}</td>
        <td class="${esOk ? "estado-aprobado" : "estado-reprobado"}">${esOk ? "✅ APROBADA" : "❌ REPROBADA"}</td>
        <td class="motivo">${esc(p.motivo)}</td>
      </tr>`;
  }).join("");

  renderListaRepro(filtradas.filter(p => p.estado === "APROBADA"));
}

function badgeTierHTML(t) {
  const cls = t === "S+" ? "tier-Splus"
            : t === "S"  ? "tier-S"
            : t === "A+" ? "tier-Aplus"
            : t === "A"  ? "tier-A"
            : t === "B"  ? "tier-B"
            : t === "C"  ? "tier-C"
            : "tier-D";
  return `<span class="tier-badge ${cls}">${t || "—"}</span>`;
}

/* ---------- LISTA DE REPRODUCCIÓN AUTO ---------- */
function renderListaRepro(aprobadas) {
  const ul = $("listaRepro");
  if (!ul) return;

  if (!aprobadas.length) {
    ul.innerHTML = `<li style="justify-content:center;color:var(--muted);">// Sin pistas aprobadas para reproducir</li>`;
    return;
  }

  ul.innerHTML = aprobadas.map((p, i) => {
    const src = urlAudioPara(p);
    const badge = badgeTierHTML(p.tier);
    return `
      <li>
        <span>${badge} ${p.artistas} — ${p.cancion}</span>
        <button data-src="${src}" data-titulo="${p.artistas} — ${p.cancion}">▶</button>
      </li>`;
  }).join("");

  ul.querySelectorAll("button[data-src]").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.src;
      const audio = $("audio");
      if (audio) {
        audio.src = src;
        audio.play().catch(() => console.warn("No se encontró audio:", src));
      }
      actualizarPreviewFrame("audio", src, btn.dataset.titulo);
    });
  });
}

/* ---------- FILTROS / EXPORTAR / LIMPIAR ---------- */
$("filtros")?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filtro]");
  if (!btn) return;
  document.querySelectorAll("#filtros button").forEach(b => b.classList.remove("activo"));
  btn.classList.add("activo");
  filtroActual = btn.dataset.filtro;
  renderizar();
});

$("btnExportar")?.addEventListener("click", () => {
  if (!pistas.length) { alert("No hay pistas cargadas para exportar."); return; }
  const salida = {
    generado: new Date().toISOString(),
    total: pistas.length,
    aprobadas: pistas.filter(p => p.estado === "APROBADA").length,
    reprobadas: pistas.filter(p => p.estado === "REPROBADA").length,
    pistas: pistas.map(p => ({
      artista: p.artistas,
      cancion: p.cancion,
      generos: p.generos,
      album: p.album,
      tier: p.tier,
      estado: p.estado,
      motivo: p.motivo,
      audio: urlAudioPara(p)
    }))
  };
  const blob = new Blob([JSON.stringify(salida, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "auditoria_resultado.json";
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(a.href);
});

$("btnLimpiar")?.addEventListener("click", () => {
  pistas = [];
  filtroActual = "TODOS";
  if (nombreArchivo) nombreArchivo.textContent = "";
  document.querySelectorAll("#filtros button").forEach(b => b.classList.remove("activo"));
  document.querySelector("#filtros button[data-filtro='TODOS']")?.classList.add("activo");
  renderizar();
  $("reproducciones")?.classList.remove("visible");
});

/* ---------- CARGA AUTOMÁTICA DEL CATÁLOGO ---------- */
async function cargarAutomatico() {
  const fuentes = ["playlist_curada.json", "playlist_depurada_unad.csv"];
  for (const url of fuentes) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const texto = await res.text();
      let datos = [];

      if (url.endsWith(".json")) {
        const parsed = JSON.parse(texto);
        datos = Array.isArray(parsed) ? parsed : (parsed.pistas || parsed.tracks || parsed.canciones || []);
      } else {
        const sep = detectarSeparador(texto);
        const filas = parseCSV(texto, sep);
        if (filas.length < 2) continue;
        const cab = filas[0].map(c => c.trim());
        datos = filas.slice(1).map(f => {
          const o = {};
          cab.forEach((c, i) => { o[c] = f[i] ?? ""; });
          return o;
        });
      }

      if (datos.length) {
        if (nombreArchivo) nombreArchivo.textContent = "📄 " + url + " (auto)";
        cargarPistas(datos);
        return;
      }
    } catch (err) {
      console.warn("[catálogo] no se pudo cargar", url, err);
    }
  }
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  await cargarMediaAutomatica();
  await cargarAutomatico();
});
                                                                     
