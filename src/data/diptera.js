// =============================================================================
// CONTENIDO DEL CURSO — ORDEN DIPTERA
// Fuente: presentación 12Diptera.pptx (Profs. Javier Martínez y Francisco Serna)
// articulada con Borror & DeLong, cap. "34 Order Diptera - Flies".
//
// Este archivo es la ÚNICA fuente de contenido. Está diseñado para migrar
// directamente a filas de una base de datos (Supabase/PostgreSQL) en la Fase 2.
// Cada "lección" es una lista ordenada de ejercicios de tipos distintos.
// =============================================================================

const COURSE = {
  id: "entomologia-agricola",
  title: "Entomología",
  units: [
    // =========================================================================
    // SECCIÓN 1 — CARACTERES DIAGNÓSTICOS DEL ORDEN DIPTERA
    // Módulo inicial de contexto (taxonomía + mapa morfológico) y un módulo por
    // cada bloque de caracteres. Tipo "info" = tarjeta de repaso (no puntúa).
    // =========================================================================
    {
      id: "caracteres",
      order: "Diptera",
      title: "Sección 1 · Caracteres del Orden Diptera",
      lessons: [
        // ---------------------------------------------------------------------
        {
          id: "car-contexto",
          title: "Contexto general del orden",
          icon: "🗺️",
          exercises: [
            {
              type: "info",
              title: "¿Qué es el orden Diptera?",
              bullets: [
                "Diptera significa 'dos alas': solo el par de alas mesotorácicas es funcional.",
                "Las alas metatorácicas se reducen a halterios o balancines (perillas estriadas para el equilibrio en vuelo).",
                "Se estiman entre 125.000 y 150.000 especies descritas, en cerca de 150 familias.",
              ],
            },
            {
              type: "info",
              title: "Mapa taxonómico",
              bullets: [
                "Suborden Nematocera (longecornios): antenas largas, con más de 5 segmentos. Larva eucéfala y pupa obtecta.",
                "Suborden Brachycera (brevicornios): antenas cortas, de 3 a 5 segmentos o menos.",
                "Dentro de Brachycera: Orthorrhapha basales (Tabanidae, Asilidae, Stratiomyidae, Dolichopodidae) y Muscomorpha o Cyclorrhapha.",
                "Cyclorrhapha se divide en Aschiza (sin sutura ptilinal: Syrphidae, Phoridae) y Schizophora (con sutura ptilinal).",
                "Schizophora incluye Acalyptratae (calípteros reducidos) y Calyptratae (calípteros grandes: Muscoidea y Oestroidea).",
              ],
            },
            {
              type: "info",
              title: "Mapa morfológico: seis bloques de caracteres",
              bullets: [
                "1. Cabeza y órganos de los sentidos: antenas, arista, ojos, vértex, suturas frontales, aparato bucal.",
                "2. Tórax: proporciones de los segmentos, noto, subescutelo, pleura, notopleura, meron.",
                "3. Alas y órganos de vuelo: halterios, calípteros, pigmentación y venación.",
                "4. Patas y pretarso: proporciones, uñas, pulvilos, arolio, empodio.",
                "5. Abdomen y órganos reproductores: oviscapto, quetotaxia y pigmentación.",
                "6. Estados inmaduros y daño: pupa, larva y síntomas en la planta.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué sucede con el segundo par de alas (metatorácicas) en Diptera?",
              options: [
                "Se reducen a halterios o balancines",
                "Se transforman en élitros",
                "Se vuelven más grandes que el primer par",
                "Se fusionan con el primer par",
              ],
              answer: 0,
              explanation:
                "Las alas metatorácicas se reducen a halterios, perillas estriadas que aportan equilibrio inercial durante el vuelo.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un díptero tiene antenas largas, con más de 6 o 7 segmentos flagelares libres. ¿A qué suborden pertenece?",
              options: [
                "Nematocera",
                "Brachycera",
                "Schizophora",
                "Calyptratae",
              ],
              answer: 0,
              explanation:
                "Las antenas largas y multisegmentadas son típicas de Nematocera. En Brachycera las antenas son cortas (3 segmentos o menos).",
            },
            {
              type: "order",
              prompt:
                "Ordena estos grupos del más general (arriba) al más particular (abajo).",
              items: [
                "Diptera",
                "Brachycera",
                "Muscomorpha (Cyclorrhapha)",
                "Schizophora",
                "Calyptratae",
                "Oestroidea",
              ],
              explanation:
                "Diptera ⊃ Brachycera ⊃ Muscomorpha (Cyclorrhapha) ⊃ Schizophora ⊃ Calyptratae ⊃ Oestroidea (Tachinidae, Calliphoridae, Sarcophagidae).",
            },
            {
              type: "match",
              prompt:
                "Empareja cada bloque de caracteres con lo que se observa en él.",
              pairs: [
                {
                  left: "Cabeza y sentidos",
                  right: "Arista antenal, tipo de ojos, aparato bucal",
                },
                {
                  left: "Tórax",
                  right: "Subescutelo, setas notopleurales, meron",
                },
                {
                  left: "Alas",
                  right: "Halterios, calípteros, vena Sc, vena spuria",
                },
                {
                  left: "Patas y pretarso",
                  right: "Uñas, pulvilos, arolio, empodio",
                },
                {
                  left: "Abdomen",
                  right: "Oviscapto, quetotaxia y color de los terguitos",
                },
                {
                  left: "Estados inmaduros",
                  right: "Pupa, larva y tipo de daño en la planta",
                },
              ],
              explanation:
                "Estos seis bloques son la guía para identificar una familia: cada uno aporta caracteres que se desarrollan en los módulos siguientes.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Quieres comprobar si un díptero tiene vena spuria. ¿En qué bloque de caracteres debes mirar?",
              options: [
                "Alas y órganos de vuelo",
                "Patas y pretarso",
                "Cabeza y órganos de los sentidos",
                "Abdomen y órganos reproductores",
              ],
              answer: 0,
              explanation:
                "La vena spuria es un carácter de la venación alar (diagnóstico de Syrphidae).",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "car-cabeza",
          title: "Cabeza y órganos de los sentidos",
          icon: "👁️",
          exercises: [
            {
              type: "info",
              title: "Antenas y arista",
              bullets: [
                "Nematocera: antenas largas (más de 6 a 7 segmentos flagelares libres). Brachycera: antenas cortas (3 segmentos o menos).",
                "Pedicelo globoso o esférico que simula un segundo ojo: diagnóstico de Phoridae.",
                "Antena aristada: arista dorsal o apical sobre el flagelómero terminal. Antena estilada: termina en un estilo rígido o espina (Stratiomyidae).",
                "Arista desnuda o simple (sin pelos): Tachinidae. Arista plumosa o pectada: Drosophilidae. Plumosa solo en la mitad basal: Sarcophagidae.",
              ],
            },
            {
              type: "info",
              title: "Ojos, vértex y quetotaxia",
              bullets: [
                "Ojos holópticos: se tocan en la línea media (machos de Tabanidae y Bibionidae). Dicópticos: separados por una franja frontal (hembras de Tabanidae).",
                "Ojos reniformes con puente ocular (eye bridge) sobre las antenas: Sciaridae.",
                "Vértex hundido: Asilidae y Dolichopodidae. Místico ('barba'): Asilidae. Fascia prominente: Syrphidae.",
                "Setas postocelares divergentes: Agromyzidae. Convergentes: Drosophilidae.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia se reconoce por un pedicelo globoso que simula un segundo ojo?",
              options: ["Phoridae", "Syrphidae", "Tachinidae", "Tipulidae"],
              answer: 0,
              explanation:
                "El pedicelo globoso o esférico prominente es diagnóstico de Phoridae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Una antena termina en un estilo rígido multisegmentado o en una espina. ¿Qué familia ejemplifica este tipo (antena estilada)?",
              options: [
                "Stratiomyidae",
                "Drosophilidae",
                "Tachinidae",
                "Sarcophagidae",
              ],
              answer: 0,
              explanation:
                "La antena estilada, con estilo rígido o espina terminal, se ejemplifica en Stratiomyidae. La antena aristada lleva una arista dorsal o apical.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con el tipo de arista antenal.",
              pairs: [
                {
                  left: "Tachinidae",
                  right: "Arista desnuda o simple, sin pelos",
                },
                {
                  left: "Drosophilidae",
                  right: "Arista plumosa o pectada en toda su extensión",
                },
                {
                  left: "Sarcophagidae",
                  right: "Arista plumosa solo en su mitad basal",
                },
              ],
              explanation:
                "La arista desnuda es carácter fundamental de Tachinidae; en Drosophilidae es plumosa o pectada; en Sarcophagidae solo es plumosa en la mitad basal.",
            },
            {
              type: "match",
              prompt: "Empareja cada tipo de ojo con su descripción.",
              pairs: [
                {
                  left: "Ojos holópticos",
                  right:
                    "Se tocan en la línea media dorsal (machos de Tabanidae y Bibionidae)",
                },
                {
                  left: "Ojos dicópticos",
                  right:
                    "Separados por una franja frontal visible (hembras de Tabanidae)",
                },
                {
                  left: "Ojos reniformes",
                  right: "Con puente ocular sobre las antenas (Sciaridae)",
                },
              ],
              explanation:
                "En Tabanidae el macho es holóptico y la hembra dicóptica. El puente ocular (eye bridge) es diagnóstico de Sciaridae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "El vértex presenta una depresión marcada y profunda entre los dos ojos compuestos. ¿Qué familias muestran este carácter?",
              options: [
                "Asilidae y Dolichopodidae",
                "Tachinidae y Muscidae",
                "Syrphidae y Phoridae",
                "Culicidae y Tipulidae",
              ],
              answer: 0,
              explanation:
                "El vértex hundido es carácter de Asilidae y Dolichopodidae.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada carácter de la cabeza con la familia o el grupo que lo presenta.",
              pairs: [
                {
                  left: "Setas postocelares divergentes",
                  right: "Agromyzidae",
                },
                {
                  left: "Setas postocelares convergentes",
                  right: "Drosophilidae",
                },
                {
                  left: "Místico ('barba') de macroquetas",
                  right: "Asilidae",
                },
                {
                  left: "Fascia prominente",
                  right: "Syrphidae",
                },
              ],
              explanation:
                "Las setas postocelares divergentes diagnostican Agromyzidae y las convergentes Drosophilidae. El místico es de Asilidae y la fascia prominente de Syrphidae.",
            },
            {
              type: "fill-blank",
              prompt:
                "La sutura ptilinal, en forma de herradura, bordea un esclerito semilunar situado sobre la inserción antenal. Ese esclerito se llama ___.",
              answer: "lúnula",
              accepted: ["lúnula", "lunula"],
              explanation:
                "La lúnula es el esclerito semilunar dorsal a la inserción antenal; la sutura ptilinal la rodea.",
            },
            {
              type: "multiple-choice",
              prompt:
                "La sutura ptilinal permanente, que marca la presencia del ptilinum, caracteriza a la sección:",
              options: ["Schizophora", "Aschiza", "Nematocera", "Orthorrhapha"],
              answer: 0,
              explanation:
                "La sutura ptilinal es la marca de Schizophora dentro de Cyclorrhapha. Aschiza no la tiene.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con su tipo de aparato bucal del adulto.",
              pairs: [
                {
                  left: "Culicidae",
                  right: "Picador-chupador (probóscide alargada)",
                },
                {
                  left: "Tabanidae (hembras)",
                  right: "Cortador-lameador (estiletes y labio esponjoso)",
                },
                {
                  left: "Muscidae",
                  right: "Chupador-lameador (labelo expandido)",
                },
              ],
              explanation:
                "Culicidae punza con una probóscide alargada; las hembras de Tabanidae laceran el tejido y lamen la sangre; Muscidae ingiere fluidos con un labelo expandido.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "car-torax",
          title: "Tórax y quetotaxia",
          icon: "🦴",
          exercises: [
            {
              type: "info",
              title: "Segmentos, noto y subescutelo",
              bullets: [
                "Protórax vestigial (anillo delgado con el primer par de patas), mesotórax hipertrofiado (músculos del vuelo) y metatórax reducido (soporta halterios y patas).",
                "Sutura en 'V' mesonotal: Tipulidae. Noto jorobado o arqueado: Phoridae.",
                "Subescutelo convexo o embombado: Tachinidae. Plano o recto: Muscidae, Sarcophagidae, Calliphoridae.",
                "Microquetas subescutelares en el borde ventral: Anthomyiidae. Sin ellas: Muscidae.",
              ],
            },
            {
              type: "info",
              title: "Pleura, notopleura y meron",
              bullets: [
                "La sutura mesopleural divide la pleura en mesoepisterno (anterior) y mesoepímero (posterior).",
                "Cuatro setas notopleurales (dos grandes alternando con dos pequeñas): Sarcophagidae. Dos o tres setas notopleurales, todas grandes: Calliphoridae.",
                "Meron con hilera de setas rígidas: Tachinidae, Sarcophagidae y Calliphoridae. Meron desnudo: Muscidae, Anthomyiidae y Fanniidae.",
                "Coloración: rayas negras sobre fondo gris cenizo (Sarcophagidae); tonos metálicos azul o verde (Calliphoridae, Dolichopodidae).",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada segmento torácico con su condición.",
              pairs: [
                {
                  left: "Protórax",
                  right: "Vestigial: anillo delgado con el primer par de patas",
                },
                {
                  left: "Mesotórax",
                  right: "Hipertrofiado: alberga los músculos del vuelo",
                },
                {
                  left: "Metatórax",
                  right:
                    "Reducido: soporta los halterios y las patas metatorácicas",
                },
              ],
              explanation:
                "El mesotórax ocupa casi todo el tórax porque aloja los paquetes musculares que mueven las alas.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un surco esclerotizado transversal en forma de 'V' en el dorso del tórax es carácter de:",
              options: ["Tipulidae", "Phoridae", "Calliphoridae", "Muscidae"],
              answer: 0,
              explanation:
                "La sutura en 'V' mesonotal es característica de Tipulidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un tórax dorsal con curvatura pronunciada (noto jorobado) indica:",
              options: ["Phoridae", "Tipulidae", "Tachinidae", "Asilidae"],
              answer: 0,
              explanation:
                "El noto jorobado o arqueado es característico de Phoridae.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su carácter del subescutelo.",
              pairs: [
                {
                  left: "Tachinidae",
                  right: "Subescutelo convexo, embombado y evidente",
                },
                {
                  left: "Calliphoridae",
                  right: "Subescutelo plano, recto, no saliente",
                },
                {
                  left: "Anthomyiidae",
                  right: "Microquetas en el borde ventral del subescutelo",
                },
              ],
              explanation:
                "El subescutelo convexo es diagnóstico de Tachinidae. En Muscidae, Sarcophagidae y Calliphoridae es plano. Las microquetas subescutelares aparecen en Anthomyiidae y faltan en Muscidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia tiene cuatro setas notopleurales, con dos grandes alternando con dos pequeñas?",
              options: [
                "Sarcophagidae",
                "Calliphoridae",
                "Muscidae",
                "Tipulidae",
              ],
              answer: 0,
              explanation:
                "Cuatro setas notopleurales alternas son diagnósticas de Sarcophagidae. Calliphoridae tiene dos o tres, todas grandes.",
            },
            {
              type: "multiple-choice",
              prompt: "El meron desnudo, sin cerdas, se presenta en:",
              options: [
                "Muscidae, Anthomyiidae y Fanniidae",
                "Tachinidae, Sarcophagidae y Calliphoridae",
                "Solo en Tachinidae",
                "Ninguna familia de Calyptratae",
              ],
              answer: 0,
              explanation:
                "Tachinidae, Sarcophagidae y Calliphoridae tienen una hilera de setas rígidas en el meron. Muscidae, Anthomyiidae y Fanniidae lo tienen desnudo.",
            },
            {
              type: "fill-blank",
              prompt:
                "El esclerito pleural derivado de la coxa posterior, junto a la cavidad coxal metatorácica y al espiráculo, se llama ___.",
              answer: "meron",
              accepted: ["meron", "merocoxa"],
              explanation:
                "El meron (o merocoxa) es el esclerito pleural derivado de la coxa posterior.",
            },
            {
              type: "multiple-choice",
              prompt: "La sutura mesopleural divide la pleura en:",
              options: [
                "Mesoepisterno (anterior) y mesoepímero (posterior)",
                "Mesoepisterno (posterior) y mesoepímero (anterior)",
                "Notopleura y meron",
                "Escuto y escutelo",
              ],
              answer: 0,
              explanation:
                "La sutura mesopleural separa el mesoepisterno, que es anterior, del mesoepímero, que es posterior.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un tórax con rayas negras longitudinales sobre fondo gris cenizo es típico de:",
              options: [
                "Sarcophagidae",
                "Calliphoridae",
                "Dolichopodidae",
                "Culicidae",
              ],
              answer: 0,
              explanation:
                "Las bandas negras sobre gris cenizo caracterizan a Sarcophagidae. Calliphoridae y Dolichopodidae tienen tonos metálicos azul o verde.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "car-alas",
          title: "Alas y órganos de vuelo",
          icon: "🪽",
          exercises: [
            {
              type: "info",
              title: "Alas, halterios y calípteros",
              bullets: [
                "Solo hay un par de alas mesotorácicas membranosas; las metatorácicas son halterios.",
                "Calípteros desarrollados y opacos, que ocultan los halterios: Calyptratae y Tabanidae. Calípteros reducidos, con halterios a la vista: Acalyptratae y Nematocera.",
                "Alas hialinas (transparentes): Lonchaeidae. Alas enfuscadas, con bandas, motas o manchas: Tephritidae y Tabanidae.",
              ],
            },
            {
              type: "info",
              title: "Venación diagnóstica",
              bullets: [
                "Vena Sc acodada en ángulo recto (90°) hacia la costa: Tephritidae.",
                "Vena spuria: pliegue longitudinal que cruza la vena r-m sin llegar al margen. Diagnóstico absoluto de Syrphidae.",
                "Nódulo o engrosamiento en la confluencia de la vena r-m: Dolichopodidae.",
                "Celda discal poligonal y fenestras alares: Stratiomyidae.",
              ],
            },
            {
              type: "fill-blank",
              prompt:
                "Un díptero tiene un solo par de alas membranosas, las ___.",
              answer: "mesotorácicas",
              accepted: ["mesotoracicas", "mesotorácicas", "mesotoracicas"],
              explanation:
                "Las alas funcionales son las mesotorácicas. Las metatorácicas se reducen a halterios.",
            },
            {
              type: "multiple-choice",
              prompt: "Los halterios o balancines son:",
              options: [
                "Alas metatorácicas reducidas a perillas estriadas para el equilibrio inercial",
                "Lóbulos que protegen la base del ala",
                "Cerdas del escutelo",
                "Almohadillas del pretarso",
              ],
              answer: 0,
              explanation:
                "Son las alas metatorácicas reducidas a perillas estriadas, que dan equilibrio inercial en vuelo.",
            },
            {
              type: "match",
              prompt: "Empareja cada grupo con la condición de sus calípteros.",
              pairs: [
                {
                  left: "Calyptratae y Tabanidae",
                  right:
                    "Calípteros desarrollados y opacos, que ocultan los halterios",
                },
                {
                  left: "Acalyptratae y Nematocera",
                  right: "Calípteros reducidos, con halterios a la vista",
                },
              ],
              explanation:
                "Los calípteros son lóbulos membranosos en la base posterior del ala. Cuando están desarrollados cubren los halterios.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con el carácter alar que la distingue.",
              pairs: [
                {
                  left: "Tephritidae",
                  right: "Vena Sc acodada en ángulo recto (90°)",
                },
                {
                  left: "Syrphidae",
                  right: "Vena spuria que no alcanza el margen alar",
                },
                {
                  left: "Dolichopodidae",
                  right: "Nódulo esclerotizado en la vena r-m",
                },
                {
                  left: "Stratiomyidae",
                  right: "Celda discal poligonal y fenestras alares",
                },
              ],
              explanation:
                "Cada familia tiene un rasgo de venación propio que sirve para reconocerla a simple vista bajo la lupa.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un pliegue esclerotizado longitudinal cruza la vena r-m sin alcanzar el margen alar. Es la vena spuria, carácter de:",
              options: ["Syrphidae", "Tephritidae", "Tabanidae", "Culicidae"],
              answer: 0,
              explanation:
                "La vena spuria es el carácter diagnóstico absoluto de Syrphidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "La vena subcostal (Sc) se dobla en ángulo recto hacia la costa. ¿Qué familia presenta este carácter?",
              options: [
                "Tephritidae",
                "Lonchaeidae",
                "Stratiomyidae",
                "Phoridae",
              ],
              answer: 0,
              explanation:
                "La acodadura de la Sc a casi 90° es diagnóstica de Tephritidae. En otras familias termina con una trayectoria suave en la costa.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Alas transparentes, sin manchas oscuras. ¿Qué familia presenta alas hialinas?",
              options: ["Lonchaeidae", "Tephritidae", "Tabanidae", "Syrphidae"],
              answer: 0,
              explanation:
                "Lonchaeidae tiene alas hialinas. Tephritidae y Tabanidae tienen alas enfuscadas, con bandas o manchas.",
            },
            {
              type: "multiple-choice",
              prompt: "Las rupturas costales son:",
              options: [
                "Discontinuidades o incisiones en la vena costal (marginal)",
                "Manchas oscuras sobre la membrana alar",
                "Pliegues entre la vena Sc y la vena R",
                "Lóbulos de la base del ala",
              ],
              answer: 0,
              explanation:
                "La vena costal bordea el ala y puede presentar interrupciones o incisiones, útiles para identificar familias.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "car-patas",
          title: "Patas y pretarso",
          icon: "🦵",
          exercises: [
            {
              type: "info",
              title: "Patas y pretarso",
              bullets: [
                "Patas alargadas, esbeltas y quebradizas: Tipulidae. Fémures y tibias espinosas: Dolichopodidae. Fémur metatorácico ensanchado o comprimido: Phoridae.",
                "Pretarso: uñas tarsales apicales, pulvilos (par de almohadillas laterales bajo las uñas) y arolio (almohadilla media membranosa).",
                "Empodio setiforme (cerda o espina central): Asilidae. Empodio pulviliforme (tercera almohadilla ancha entre los pulvilos): Tabanidae.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "Patas muy largas, esbeltas y quebradizas. ¿A qué familia corresponden?",
              options: ["Tipulidae", "Dolichopodidae", "Phoridae", "Asilidae"],
              answer: 0,
              explanation:
                "Las patas alargadas y quebradizas son típicas de Tipulidae.",
            },
            {
              type: "multiple-choice",
              prompt: "Fémures y tibias espinosas caracterizan a:",
              options: ["Dolichopodidae", "Tipulidae", "Muscidae", "Culicidae"],
              answer: 0,
              explanation:
                "Los fémures y tibias espinosos son carácter de Dolichopodidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un fémur metatorácico ensanchado o comprimido lateralmente es carácter de:",
              options: ["Phoridae", "Tabanidae", "Asilidae", "Syrphidae"],
              answer: 0,
              explanation:
                "El fémur metatorácico ensanchado es característico de Phoridae.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada estructura del pretarso con su descripción.",
              pairs: [
                {
                  left: "Uñas tarsales",
                  right: "Estructuras ungueales apicales",
                },
                {
                  left: "Pulvilos",
                  right: "Par de almohadillas laterales bajo las uñas",
                },
                {
                  left: "Arolio",
                  right: "Almohadilla media membranosa",
                },
                {
                  left: "Empodio setiforme",
                  right: "Cerda o espina rígida central (Asilidae)",
                },
                {
                  left: "Empodio pulviliforme",
                  right:
                    "Tercera almohadilla ancha entre los pulvilos (Tabanidae)",
                },
              ],
              explanation:
                "El pretarso reúne uñas, pulvilos, arolio y empodio. La forma del empodio distingue a Asilidae (setiforme) de Tabanidae (pulviliforme).",
            },
            {
              type: "multiple-choice",
              prompt:
                "Si el empodio es una cerda o espina rígida central, se trata de:",
              options: ["Asilidae", "Tabanidae", "Tachinidae", "Stratiomyidae"],
              answer: 0,
              explanation:
                "El empodio setiforme es característico de Asilidae.",
            },
            {
              type: "fill-blank",
              prompt:
                "El par de almohadillas laterales ubicadas bajo las uñas tarsales se llaman ___.",
              answer: "pulvilos",
              accepted: ["pulvilos", "pulvilo"],
              explanation:
                "Los pulvilos son las almohadillas laterales del pretarso.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "car-abdomen",
          title: "Abdomen y órganos reproductores",
          icon: "🧫",
          exercises: [
            {
              type: "info",
              title: "Abdomen",
              bullets: [
                "Oviscapto telescópico y alargado, para oviposición endófita profunda en tejidos vegetales: Tephritoidea. Curvado en forma de hoz: Anastrepha curvicauda.",
                "Par de setas laterales en el primer segmento abdominal (urómero I): Lonchaeidae.",
                "Abdomen densamente cubierto de macroquetas espiniformes: Tachinidae.",
                "Terguitos terminales amarillos o anaranjados: Sarcophagidae. Tonos metálicos verdes o bronceados: Dolichopodidae y Calliphoridae.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "Un oviscapto telescópico y alargado, adaptado a la oviposición endófita profunda, es característico de:",
              options: ["Tephritoidea", "Muscidae", "Tipulidae", "Asilidae"],
              answer: 0,
              explanation:
                "Tephritoidea inserta los huevos dentro de los tejidos vegetales con un oviscapto telescópico.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un oviscapto marcadamente curvado en forma de hoz corresponde a:",
              options: [
                "Anastrepha curvicauda",
                "Musca domestica",
                "Culex",
                "Forcipomyia",
              ],
              answer: 0,
              explanation:
                "Anastrepha curvicauda presenta un oviscapto curvado en forma de hoz.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un par de setas laterales en el primer segmento abdominal (urómero I) es carácter de:",
              options: ["Lonchaeidae", "Tachinidae", "Phoridae", "Sciaridae"],
              answer: 0,
              explanation:
                "El par de setas laterales del urómero I es propio de Lonchaeidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un abdomen densamente revestido de macroquetas rígidas espiniformes indica:",
              options: ["Tachinidae", "Culicidae", "Bibionidae", "Tipulidae"],
              answer: 0,
              explanation:
                "Las macroquetas espiniformes en el abdomen caracterizan a Tachinidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Terguitos abdominales terminales teñidos de amarillo o anaranjado se observan en:",
              options: [
                "Sarcophagidae",
                "Dolichopodidae",
                "Calliphoridae",
                "Syrphidae",
              ],
              answer: 0,
              explanation:
                "El color amarillo o anaranjado de los terguitos terminales es de Sarcophagidae. Dolichopodidae y Calliphoridae tienen tonos metálicos verdes o bronceados.",
            },
            {
              type: "fill-blank",
              prompt:
                "La oviposición dentro de los tejidos vegetales se denomina oviposición ___.",
              answer: "endófita",
              accepted: ["endófita", "endofita"],
              explanation:
                "En la oviposición endófita la hembra deposita los huevos dentro del tejido de la planta.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "car-inmaduros",
          title: "Estados inmaduros y daño",
          icon: "🐛",
          exercises: [
            {
              type: "info",
              title: "Pupa y larva",
              bullets: [
                "Pupa obtecta: apéndices soldados al cuerpo por secreción cuticular (Nematocera).",
                "Pupario o pupa coartada: cápsula cilíndrica endurecida con la cutícula del último estadio larval y apertura circular anterior (Brachycera).",
                "Larva eucéfala: cápsula cefálica esclerotizada completa y mandíbulas horizontales (Nematocera).",
                "Larva acéfala y ápoda: cabeza invaginada, sin patas y con ganchos bucales que operan en plano vertical (Brachycera).",
              ],
            },
            {
              type: "info",
              title: "Fenotipo extendido: el daño en la planta",
              bullets: [
                "Agallas por hiperplasia e hipertrofia celular: Cecidomyiidae (espigas de trigo, flores y tomate).",
                "Minaduras en serpentina con líneas de heces oscuras (frass): Agromyzidae.",
                "Galerías carpófagas internas, con pudrición sin daño externo evidente en el fruto verde: Tephritidae.",
                "Espermofagia subterránea (consumo del embrión de la semilla antes de germinar): Anthomyiidae.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada estado inmaduro con su descripción.",
              pairs: [
                {
                  left: "Pupa obtecta",
                  right:
                    "Apéndices soldados al cuerpo por secreción cuticular (Nematocera)",
                },
                {
                  left: "Pupario",
                  right:
                    "Cápsula endurecida con la cutícula larval y apertura circular anterior (Brachycera)",
                },
                {
                  left: "Larva eucéfala",
                  right:
                    "Cápsula cefálica completa y mandíbulas horizontales (Nematocera)",
                },
                {
                  left: "Larva acéfala y ápoda",
                  right:
                    "Cabeza invaginada, sin patas, con ganchos bucales verticales (Brachycera)",
                },
              ],
              explanation:
                "Nematocera tiene larva eucéfala y pupa obtecta. Brachycera tiene larva acéfala y ápoda, y pupario.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Una larva sin patas, con la cabeza invaginada y un par de ganchos bucales esclerotizados que se mueven en plano vertical es:",
              options: [
                "Acéfala y ápoda (Brachycera)",
                "Eucéfala (Nematocera)",
                "Una pupa obtecta",
                "Un pupario",
              ],
              answer: 0,
              explanation:
                "Los ganchos bucales verticales y la cabeza reducida definen la larva acéfala y ápoda.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con el daño que causa en la planta.",
              pairs: [
                {
                  left: "Cecidomyiidae",
                  right: "Agallas por hiperplasia e hipertrofia celular",
                },
                {
                  left: "Agromyzidae",
                  right: "Minaduras en serpentina con líneas de frass",
                },
                {
                  left: "Tephritidae",
                  right:
                    "Galerías internas en el fruto, sin daño externo evidente",
                },
                {
                  left: "Anthomyiidae",
                  right: "Destrucción del embrión de la semilla en el suelo",
                },
              ],
              explanation:
                "El tipo de daño es un carácter diagnóstico del fenotipo extendido: la huella de la larva en la planta orienta la identificación.",
            },
            {
              type: "fill-blank",
              prompt:
                "Las líneas continuas de heces oscuras dentro de una minadura en serpentina se llaman ___.",
              answer: "frass",
              accepted: ["frass"],
              explanation:
                "El frass son las heces de la larva, visibles como una línea oscura dentro de la mina.",
            },
          ],
        },
      ],
    },
    // =========================================================================
    // SECCIÓN 2 — CLASIFICACIÓN, HÁBITOS Y FAMILIAS
    // Estructura de 12Diptera.pptx complementada con Borror, cap. 34.
    // =========================================================================
    {
      id: "diptera",
      order: "Diptera",
      title: "Sección 2 · Clasificación, hábitos y familias",
      color: "#2e7d32",
      lessons: [
        // ---------------------------------------------------------------------
        {
          id: "diptera-generalidades",
          title: "Generalidades y hábitos tróficos",
          icon: "🪰",
          exercises: [
            {
              type: "multiple-choice",
              prompt:
                "¿Cuál es el atributo morfológico fundamental que define al orden Diptera?",
              options: [
                "Un solo par de alas funcionales; las posteriores reducidas a halterios",
                "Dos pares de alas membranosas de igual tamaño",
                "Alas anteriores endurecidas en élitros",
                "Ausencia total de alas",
              ],
              answer: 0,
              explanation:
                "Diptera = 'dos alas'. El par anterior es funcional y el posterior se reduce a halterios o balancines, órganos de equilibrio en vuelo.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Cómo se denomina el par de alas posteriores reducido, característico de Diptera?",
              options: [
                "Tégminas",
                "Élitros",
                "Halterios o balancines",
                "Hemélitros",
              ],
              answer: 2,
              explanation:
                "Los halterios (o balancines) son estructuras giroscópicas derivadas del segundo par de alas.",
            },
            {
              type: "fill-blank",
              prompt:
                "Se estiman alrededor de 125.000 a 150.000 especies descritas de dípteros en cerca de ___ familias a nivel mundial.",
              answer: "150",
              accepted: ["150", "ciento cincuenta"],
              explanation:
                "Según la presentación y Borror, el orden abarca cerca de 150 familias.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con su hábito trófico según la matriz funcional del curso.",
              pairs: [
                {
                  left: "Agromyzidae",
                  right: "Fitófago filófago (minador de hojas)",
                },
                {
                  left: "Culicidae",
                  right: "Zoófago hematófago (vector biológico)",
                },
                {
                  left: "Syrphidae",
                  right: "Zoófago depredador (larvas afidófagas)",
                },
                { left: "Calliphoridae", right: "Sapro-necrófago (miasis)" },
              ],
              explanation:
                "La matriz trófica de Diptera cubre fitófagos, zoófagos y sapro-necrófagos; cada familia se asocia a un gremio dominante.",
            },
            {
              type: "multiple-choice",
              prompt:
                "El género Forcipomyia (Ceratopogonidae) es relevante en agricultura tropical porque es:",
              options: [
                "Vector de la malaria",
                "Polinizador obligado y exclusivo del cacao (Theobroma cacao)",
                "Minador de hojas de papa",
                "Parasitoide de Lepidoptera",
              ],
              answer: 1,
              explanation:
                "Forcipomyia sp. es el polinizador obligado del cacao, en contraste con los Culicoides hematófagos de la misma familia.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "diptera-morfologia",
          title: "Morfología diagnóstica",
          icon: "🔬",
          exercises: [
            {
              type: "multiple-choice",
              prompt:
                "¿Qué carácter de las antenas separa al suborden Nematocera de Brachycera?",
              options: [
                "Nematocera: antenas con más de 5 segmentos (largas)",
                "Nematocera: antenas siempre plumosas en ambos sexos",
                "Nematocera: antenas ausentes",
                "Nematocera: antenas con arista dorsal",
              ],
              answer: 0,
              explanation:
                "Nematocera ('longecornios') presenta antenas largas de más de 5 segmentos; Brachycera ('brevicornios') las tiene cortas, ≤ 3–5 segmentos.",
            },
            {
              type: "fill-blank",
              prompt:
                "En Cyclorrhapha el adulto emerge rompiendo el pupario mediante una vesícula frontal eversible llamada ___.",
              answer: "ptilinum",
              accepted: ["ptilinum", "ptilino"],
              explanation:
                "El ptilinum deja una cicatriz (sutura ptilinal) que define a las Schizophora.",
            },
            {
              type: "multiple-choice",
              prompt:
                "La presencia de sutura ptilinal (frontal) distingue dentro de Cyclorrhapha a:",
              options: [
                "Aschiza (con sutura) de Schizophora (sin sutura)",
                "Schizophora (con sutura) de Aschiza (sin sutura)",
                "Nematocera de Brachycera",
                "Calyptratae de Acalyptratae por el tamaño del ala",
              ],
              answer: 1,
              explanation:
                "Schizophora posee sutura ptilinal; Aschiza carece de ella (p. ej. Syrphidae, Phoridae).",
            },
            {
              type: "match",
              prompt:
                "Empareja el grupo con su carácter diagnóstico de las caliptras / segmento antenal.",
              pairs: [
                {
                  left: "Calyptratae",
                  right:
                    "Caliptras grandes; sutura longitudinal en 2.º segmento antenal",
                },
                {
                  left: "Acalyptratae",
                  right:
                    "Caliptras reducidas; 2.º segmento antenal sin sutura longitudinal",
                },
              ],
              explanation:
                "El desarrollo de las caliptras y la sutura del segundo segmento antenal separan ambos grupos de Schizophora.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "diptera-nematocera",
          title: "Suborden Nematocera",
          icon: "🦟",
          exercises: [
            {
              type: "multiple-choice",
              prompt: "¿Qué tipo de pupa caracteriza al suborden Nematocera?",
              options: [
                "Pupa obtecta",
                "Pupa en pupario (coarctada)",
                "Pupa exarada libre",
                "No tienen pupa",
              ],
              answer: 0,
              explanation:
                "Nematocera presenta pupa obtecta; las larvas son eucéfalas o hemicéfalas con mandíbulas que se oponen en plano horizontal.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Nematocera con su rasgo o importancia distintiva.",
              pairs: [
                {
                  left: "Tipulidae",
                  right: "Patas larguísimas; sutura en 'V' en el mesonoto",
                },
                {
                  left: "Culicidae",
                  right:
                    "Escamas sobre las venas alares; vectores de malaria y dengue",
                },
                {
                  left: "Cecidomyiidae",
                  right:
                    "Venación muy reducida (<7 venas); inductoras de agallas",
                },
                {
                  left: "Sciaridae",
                  right:
                    "Puente ocular dorsal (eye bridge) sobre las bases antenales",
                },
              ],
              explanation:
                "Cada familia de Nematocera tiene caracteres de venación, patas u ojos que permiten su identificación.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Mayetiola destructor (la 'mosca de Hesse' del trigo) pertenece a la familia:",
              options: [
                "Tipulidae",
                "Bibionidae",
                "Cecidomyiidae",
                "Simuliidae",
              ],
              answer: 2,
              explanation:
                "Mayetiola destructor es un cecidómido, plaga de importancia económica en trigo.",
            },
            {
              type: "fill-blank",
              prompt:
                "Las antenas de Nematocera suelen tener más de ___ segmentos articulados.",
              answer: "5",
              accepted: ["5", "cinco"],
              explanation:
                "Más de 5 segmentos (usualmente 6 o más flagelómeros libres) definen al grupo de antenas largas.",
            },
          ],
        },
        // ---------------------------------------------------------------------
        {
          id: "diptera-taxonomia",
          title: "Ordenar la clasificación",
          icon: "🧬",
          exercises: [
            {
              type: "order",
              prompt:
                "Ordena los niveles jerárquicos de Diptera, del más general (arriba) al más particular (abajo).",
              items: [
                "Orden Diptera",
                "Suborden Brachycera",
                "Infraorden Muscomorpha (Cyclorrhapha)",
                "Sección Schizophora",
                "Familia Tachinidae",
              ],
              explanation:
                "La ruta va: Orden → Suborden → Infraorden → Sección → Familia. Tachinidae es una familia de Oestroidea dentro de Calyptratae.",
            },
            {
              type: "order",
              prompt:
                "Ordena estos clados de Cyclorrhapha según su anidamiento, del más amplio al más restringido.",
              items: [
                "Cyclorrhapha",
                "Schizophora",
                "Calyptratae",
                "Superfamilia Oestroidea",
                "Calliphoridae",
              ],
              explanation:
                "Cyclorrhapha ⊃ Schizophora ⊃ Calyptratae ⊃ Oestroidea ⊃ Calliphoridae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Dentro de Acalyptratae, ¿qué familia agrupa a las 'verdaderas moscas de la fruta' (Anastrepha, Ceratitis, Rhagoletis)?",
              options: [
                "Drosophilidae",
                "Tephritidae",
                "Agromyzidae",
                "Chloropidae",
              ],
              answer: 1,
              explanation:
                "Tephritidae (superfamilia Tephritoidea) reúne a las verdaderas moscas de la fruta de gran importancia económica.",
            },
          ],
        },
      ],
    },
  ],
};

// Exponer globalmente para el runtime de Babel-in-browser (prototipo).
// Al migrar a Vite/React Native, reemplaza esto por `export { COURSE };`.
if (typeof window !== "undefined") {
  window.COURSE = COURSE;
}
