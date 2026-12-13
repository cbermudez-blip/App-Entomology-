// =============================================================================
// CONTENIDO DEL CURSO — ORDEN DIPTERA
// Fuente: presentación Diptera.pptx (Profs. Javier Martínez y Francisco Serna)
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
    // GENERAL — Hábitos alimentarios y fenotipo extendido
    // Una sola lección, válida para insectos en general (no solo Diptera).
    // =========================================================================
    {
      id: "general",
      title: "General",
      lessons: [
        {
          id: "gen-habitos",
          title: "Hábitos alimentarios y fenotipo extendido",
          icon: "🍃",
          exercises: [
            // ------------------------------------------------ 1. Fitofagia
            {
              type: "info",
              title: "Fitofagia: consumo de tejidos vegetales (1 de 2)",
              bullets: [
                "Fitofagia viene del griego fitos = planta y fagia = comer. Equivale a la herbivoría, término de origen latino.",
                "Filófagos: consumen la lámina de las hojas (filo = hoja).",
                "Mesofilófagos: sus larvas se alimentan solo del mesófilo, el tejido celular interno entre las dos epidermis de la hoja. Dan lugar al hábito minador.",
                "Espermófagos: consumen semillas. Son relevantes como plagas de granos y de semillas almacenadas.",
                "Carpófagos: consumen frutos. Antófagos: consumen estructuras florales.",
                "Palinófagos o polinívoros: se alimentan de polen. Melífagos o melívoros: de miel o sustancias azucaradas.",
                "Nectarívoros, sucrófagos o glucófagos: se alimentan de néctar floral o de soluciones de glucosa y sacarosa, en la etapa adulta.",
              ],
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué significa fitofagia?",
              options: [
                "Alimentarse de plantas (fitos = planta, fagia = comer)",
                "Alimentarse de animales",
                "Alimentarse de hongos",
                "Alimentarse de materia en descomposición",
              ],
              answer: 0,
              explanation:
                "Fitofagia es el consumo de tejidos vegetales; equivale a la herbivoría, que viene del latín.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Las larvas de los mesofilófagos se alimentan exclusivamente de:",
              options: [
                "El mesófilo, el tejido interno entre las dos epidermis de la hoja",
                "La epidermis externa de la hoja",
                "La savia del floema",
                "Las raíces",
              ],
              answer: 0,
              explanation:
                "Al consumir solo el mesófilo, estas larvas dan lugar al hábito minador.",
            },
            {
              type: "match",
              prompt: "Empareja cada hábito fitófago con lo que consume.",
              pairs: [
                { left: "Filófagos", right: "La lámina de las hojas" },
                { left: "Espermófagos", right: "Semillas" },
                { left: "Carpófagos", right: "Frutos" },
                { left: "Antófagos", right: "Estructuras florales" },
                { left: "Palinófagos", right: "Polen" },
              ],
              explanation:
                "El prefijo indica el órgano que se consume: filo = hoja, esperma = semilla, carpo = fruto, anto = flor, palino = polen.",
            },
            // ---------------------------------------- Fitofagia (2 de 2)
            {
              type: "info",
              title: "Fitofagia: consumo de tejidos vegetales (2 de 2)",
              bullets: [
                "Cecidófagos: se alimentan de agallas (cecido = agalla).",
                "Sucívoros o fleófagos: succionan savia o floema. Los filofleófagos lo hacen en el follaje y los rizofleófagos o rizocívoros, en el sistema radicular.",
                "Xilófagos o caulívoros: barrenadores y consumidores de madera y troncos leñosos.",
                "Rizófagos: consumen raíces, ya sea succionando, haciendo galerías internas o masticando la raíz por fuera.",
                "Relaciones fitófilas especializadas: la mirmecocoria (transporte y dispersión de semillas por hormigas atraídas por aceites) y la habitación de estructuras vegetales como fitotelmatas, domacios y nectarios extraflorales.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada hábito con el recurso del que se alimenta.",
              pairs: [
                { left: "Xilófagos", right: "Madera y troncos leñosos" },
                { left: "Rizófagos", right: "Raíces" },
                { left: "Cecidófagos", right: "Agallas" },
                { left: "Sucívoros (fleófagos)", right: "Savia o floema" },
                { left: "Melífagos", right: "Miel o sustancias azucaradas" },
              ],
              explanation:
                "Xilo = madera, rizo = raíz, cecido = agalla, sucívoro y fleófago = que succiona savia o floema, meli = miel.",
            },
            {
              type: "fill-blank",
              prompt:
                "Los organismos que se alimentan de agallas se llaman ___.",
              answer: "cecidófagos",
              accepted: [
                "cecidófagos",
                "cecidofagos",
                "cecidófago",
                "cecidofago",
              ],
              explanation:
                "Cecido significa agalla; los cecidófagos se alimentan de ellas.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Cómo se llama el transporte y la dispersión de semillas por hormigas atraídas por aceites?",
              options: [
                "Mirmecocoria",
                "Cecidogénesis",
                "Fitotelmata",
                "Domacio",
              ],
              answer: 0,
              explanation:
                "La mirmecocoria es una relación fitófila especializada: las hormigas dispersan las semillas.",
            },
            // ------------------------------------------------ 2. Zoofagia
            {
              type: "info",
              title: "Zoofagia: afinidad por los animales",
              bullets: [
                "Depredadores: de vida libre; capturan, matan y consumen a otros insectos (por ejemplo, mariquitas sobre áfidos y larvas de Neuroptera).",
                "Parásitos: viven a expensas de un hospedero sin causarle la muerte al terminar su ciclo. Ectoparásitos: se alimentan desde fuera con estiletes perforantes (mosquitos hematófagos). Endoparásitos: viven dentro de los tejidos del animal (larvas de moscas que causan «nuches» en el ganado).",
                "Parasitoides: su larva se alimenta del hospedero y, obligatoriamente, termina con su vida al completar el ciclo. Ectoparasitoides: se alimentan por fuera del cuerpo de la larva o ninfa. Endoparasitoides: se desarrollan dentro del hospedero.",
                "Hematófagos: consumen sangre de mamíferos y otros vertebrados.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada hábito zoófago con su descripción.",
              pairs: [
                {
                  left: "Depredadores",
                  right: "Capturan, matan y consumen a otros insectos",
                },
                {
                  left: "Parásitos",
                  right:
                    "Viven a expensas del hospedero sin matarlo al terminar su ciclo",
                },
                {
                  left: "Parasitoides",
                  right:
                    "Su larva mata obligatoriamente al hospedero al completar su ciclo",
                },
                {
                  left: "Hematófagos",
                  right: "Consumen sangre de mamíferos y otros vertebrados",
                },
              ],
              explanation:
                "La diferencia clave entre parásito y parasitoide es el destino del hospedero: el parasitoide siempre lo mata.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Una avispita pone su huevo en un áfido. La larva lo devora por dentro, lo momifica y emerge por un orificio circular. ¿Qué es?",
              options: [
                "Un endoparasitoide",
                "Un ectoparásito",
                "Un depredador",
                "Un ectoparasitoide",
              ],
              answer: 0,
              explanation:
                "Se desarrolla dentro del hospedero y lo mata: es un endoparasitoide.",
            },
            // -------------------------- 3 y 4. Saprofagia y micetofagia; 5. ambiente
            {
              type: "info",
              title: "Saprofagia, micetofagia y ambiente",
              bullets: [
                "Saprófagos o detritívoros: consumen materia orgánica vegetal o animal en descomposición. Coprófagos: heces y excrementos (escarabajos peloteros). Necrófagos: cadáveres o carne animal en descomposición.",
                "Micetófagos, fungívoros o micófagos: consumen hongos y estructuras micelares (por ejemplo, hormigas arrieras que cortan hojas para cultivar y comer el micelio del hongo en sus nidos subterráneos).",
                "Según su ubicación: los hipógeos se desarrollan o alimentan bajo el nivel del suelo; los epígeos, en el estrato aéreo (hojas, tallos, ramas y flores).",
                "Los acuáticos se desarrollan en aguas lóticas (corrientes, como los ríos) o lénticas (estancadas, como lagos y lagunas).",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada hábito con lo que consume.",
              pairs: [
                {
                  left: "Saprófagos (detritívoros)",
                  right: "Materia orgánica vegetal o animal en descomposición",
                },
                { left: "Coprófagos", right: "Heces y excrementos animales" },
                {
                  left: "Necrófagos",
                  right: "Cadáveres o carne animal en descomposición",
                },
                {
                  left: "Micetófagos",
                  right: "Hongos y estructuras micelares",
                },
              ],
              explanation:
                "Sapro = en descomposición, copro = heces, necro = cadáver, mico o miceto = hongo.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Las hormigas arrieras cortan hojas y las llevan a sus nidos subterráneos. ¿De qué se alimentan finalmente?",
              options: [
                "Del micelio del hongo que cultivan",
                "De las hojas frescas que cortan",
                "De la savia del floema",
                "De la madera",
              ],
              answer: 0,
              explanation:
                "Cultivan un hongo sobre las hojas y se alimentan de su micelio: son micetófagos.",
            },
            {
              type: "match",
              prompt: "Empareja cada término con su significado.",
              pairs: [
                {
                  left: "Hipógeos",
                  right: "Se desarrollan o alimentan bajo el nivel del suelo",
                },
                {
                  left: "Epígeos",
                  right:
                    "Se alimentan en el estrato aéreo: hojas, tallos, ramas y flores",
                },
                {
                  left: "Aguas lóticas",
                  right: "Con corriente, como los ríos",
                },
                {
                  left: "Aguas lénticas",
                  right: "Estancadas, como lagos y lagunas",
                },
              ],
              explanation:
                "Hipo = debajo y epi = sobre el suelo. Lótico viene de corriente; léntico, de agua quieta.",
            },
            // -------------------------------------------- Fenotipo extendido
            {
              type: "info",
              title: "El fenotipo extendido",
              bullets: [
                "Es la huella, estructura o residuo biológico que el insecto deja en el agrosistema y que evidencia su presencia.",
                "Incluye: exuvias (cutículas viejas de muda), excrementos característicos (en bolitas o en caminos), nidos estructurados (hormigas y termitas), ornamentaciones de cera y caminos.",
                "Fumagina: costra negra de micelio fúngico sobre las hojas. Coloniza la mielecilla azucarada que excretan los insectos succionadores e impide la fotosíntesis.",
              ],
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué es el fenotipo extendido?",
              options: [
                "La huella, estructura o residuo biológico que el insecto deja en el agrosistema",
                "La forma del cuerpo del insecto adulto",
                "La coloración de las alas",
                "El número de generaciones por año",
              ],
              answer: 0,
              explanation:
                "Es lo que el insecto deja tras de sí y delata su presencia: exuvias, excrementos, nidos, cera, caminos y fumagina.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Cuál es un ejemplo de fenotipo extendido?",
              options: [
                "Las exuvias, cutículas viejas que quedan tras la muda",
                "Las antenas del insecto",
                "Los ojos compuestos",
                "Los halterios",
              ],
              answer: 0,
              explanation:
                "Las exuvias son un residuo que el insecto deja. Antenas, ojos y halterios son partes de su cuerpo.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué es la fumagina?",
              options: [
                "Una costra negra de micelio fúngico que coloniza la mielecilla excretada por insectos succionadores",
                "Una agalla inducida por hiperplasia celular",
                "Un camino de excrementos dentro de una mina",
                "Una cutícula vieja de muda",
              ],
              answer: 0,
              explanation:
                "Al cubrir la hoja, la fumagina impide la fotosíntesis.",
            },
            // ------------------------------------------- Daño mecánico (1)
            {
              type: "info",
              title: "Daño mecánico en plantas (1 de 2)",
              bullets: [
                "Minaduras en serpentina: galerías sinuosas en el mesófilo, con epidermis translúcida y un camino central negro de excrementos (frass). Mesofilófagos: larvas de dípteros o microlepidópteros.",
                "Minaduras en mancha o ampolla: consumo localizado del mesófilo; la lámina forma una ampolla que luego se tuesta y se quema con el sol. Mesofilófagos.",
                "Mordedura típica: masticación en el margen de la hoja. Es irregular en escarabajos, redondeada en hormigas arrieras y en círculos casi perfectos en abejas cortadoras. Filófagos masticadores.",
                "Perdigoneado: perforaciones circulares u ovaladas en el centro de la lámina, como disparos de perdigón, visibles a contraluz. Ciertos coleópteros filófagos masticadores.",
                "Punteado: manchas diminutas blanquecinas por la extracción localizada de clorofila y fluidos celulares. Sucívoros o fleófagos (picadores-succionadores).",
                "Barrenado: túneles y galerías internas en frutos, tallos o semillas (por ejemplo, brocas). Carpófagos, caulívoros y espermófagos endófitos.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada tipo de daño con su descripción.",
              pairs: [
                {
                  left: "Minadura en serpentina",
                  right:
                    "Galerías sinuosas en el mesófilo con un camino central negro de frass",
                },
                {
                  left: "Perdigoneado",
                  right:
                    "Perforaciones circulares como disparos de perdigón, visibles a contraluz",
                },
                {
                  left: "Punteado",
                  right:
                    "Manchas blanquecinas por extracción de clorofila y fluidos",
                },
                {
                  left: "Barrenado",
                  right: "Túneles internos en frutos, tallos o semillas",
                },
                {
                  left: "Esqueletización",
                  right: "Consumo del parénquima que respeta las nervaduras",
                },
              ],
              explanation:
                "Cada daño deja un patrón distinto en la planta, que permite deducir el hábito trófico del insecto.",
            },
            {
              type: "multiple-choice",
              prompt:
                "El margen de una hoja muestra cortes en círculos casi perfectos. ¿Qué lo causó?",
              options: [
                "Abejas cortadoras",
                "Escarabajos",
                "Hormigas arrieras",
                "Trips",
              ],
              answer: 0,
              explanation:
                "En la mordedura típica, el corte es irregular en escarabajos, redondeado en hormigas arrieras y en círculos casi perfectos en abejas cortadoras.",
            },
            {
              type: "multiple-choice",
              prompt:
                "En una minadura en mancha o ampolla, ¿qué ocurre con la ampolla que forma la lámina?",
              options: [
                "Se tuesta y se quema con la radiación solar",
                "Se cubre de fumagina",
                "Se transforma en una agalla",
                "Se cierra con hilos de seda",
              ],
              answer: 0,
              explanation:
                "La ampolla reactiva, formada tras el consumo del mesófilo, se tuesta con el sol.",
            },
            // ------------------------------------------- Daño mecánico (2)
            {
              type: "info",
              title: "Daño mecánico en plantas (2 de 2)",
              bullets: [
                "Agallas (cecidogénesis): crecimientos anormales en la lámina foliar, inducidos por hiperplasia e hipertrofia celular como respuesta de defensa. Cecidófagos: insectos y ácaros inductores.",
                "Daño en cogollo: destrucción de la yema terminal en gramíneas (poáceas), como el maíz atacado por Spodoptera, lo que frena el crecimiento. Filófagos cogolleros.",
                "Plateado: lesiones plateadas o blanquecinas por el raspado de la epidermis y la succión de la savia que rezuma. Raspadores-succionadores del orden Thysanoptera (trips).",
                "Galerías subcorticales: túneles ramificados en la madera o bajo la corteza. Xilófagos (escarabajos y gorgojos).",
                "Esqueletización: consumo total del parénquima foliar, respetando las nervaduras, que dejan la lámina como un esqueleto transparente. Filófagos masticadores especializados.",
                "Pegado y enrollado foliar: hojas unidas con hilos de seda, que forman refugios donde la larva vive y se alimenta. Larvas de Lepidoptera.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada daño con el organismo o hábito típico que lo causa.",
              pairs: [
                {
                  left: "Plateado",
                  right: "Trips (Thysanoptera), raspadores-succionadores",
                },
                {
                  left: "Daño en cogollo",
                  right: "Spodoptera en maíz, filófagos cogolleros",
                },
                {
                  left: "Galerías subcorticales",
                  right: "Xilófagos: escarabajos y gorgojos",
                },
                {
                  left: "Pegado y enrollado foliar",
                  right: "Larvas de Lepidoptera que tejen seda",
                },
                {
                  left: "Agallas",
                  right: "Cecidófagos: insectos y ácaros inductores",
                },
              ],
              explanation:
                "Reconocer el daño ayuda a identificar el grupo de insectos responsable, aunque el insecto ya no esté presente.",
            },
            {
              type: "fill-blank",
              prompt:
                "El plateado lo producen los trips, insectos del orden ___.",
              answer: "Thysanoptera",
              accepted: ["thysanoptera"],
              explanation:
                "Los trips (Thysanoptera) raspan la epidermis y succionan la savia que rezuma, y dejan lesiones plateadas.",
            },
          ],
        },
      ],
    },
    // =========================================================================
    // ORDEN DIPTERA — CARACTERES DIAGNÓSTICOS
    // Módulo inicial de contexto (taxonomía + mapa morfológico) y un módulo por
    // cada bloque de caracteres. Tipo "info" = tarjeta de repaso (no puntúa).
    // =========================================================================
    {
      id: "caracteres",
      order: "Diptera",
      title: "Orden Diptera",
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
                "Diptera significa 'dos alas': solo el par de alas anteriores es funcional.",
                "Las alas posteriores se reducen a halterios o balancines (perillas estriadas para el equilibrio en vuelo).",
                "Se estiman entre 125.000 y 150.000 especies descritas, en cerca de 150 familias.",
              ],
            },
            {
              type: "info",
              title: "Mapa taxonómico",
              image: {
                src: "./images/image3.png",
                alt: "Árbol filogenético (supertree) de Diptera. Se leen los grupos Culicomorpha, Ptychopteromorpha, Blephariceromorpha, Bibionomorpha, Psychodomorpha, Tipulomorpha, Stratiomyomorpha, Xylophagomorpha, Tabanomorpha, Nemestrinoidea, Asiloidea, Empidoidea, Platypezoidea, Phoroidea, Syrphoidea, Hippoboscoidea, Muscoidea, Oestroidea y Acalyptrata, y los nodos Brachycera, Muscomorpha, Eremoneura, Cyclorrhapha, Calyptrata y Schizophora. A la derecha hay fotos de cuatro moscas.",
                caption: "Taxón asociado",
                credit: "Presentación de la clase",
              },
              bullets: [
                "Suborden Nematocera: antenas largas, con más de 5 segmentos. Larva eucéfala y pupa obtecta.",
                "Suborden Brachycera: antenas cortas, de 3 a 5 segmentos o menos.",
                "Dentro de Brachycera: Orthorrhapha basales (Tabanidae, Asilidae, Stratiomyidae, Dolichopodidae) y Muscomorpha o Cyclorrhapha.",
                "Cyclorrhapha se divide en Aschiza (sin sutura ptilinal: Syrphidae, Phoridae) y Schizophora (con sutura ptilinal).",
                "Schizophora incluye Acalyptratae (calípteros reducidos) y Calyptratae (calípteros grandes: Muscoidea y Oestroidea).",
              ],
            },
            {
              image: {
                src: "./images/Anatomia_Diptera_General.png",
                alt: "Dibujo de una mosca en vista dorsal con sus partes rotuladas en inglés: cabeza (antenas, ojo compuesto, ocelos), tórax (escuto, escutelo, halterios), patas (fémur, tibia, tarsos), abdomen (terguitos abdominales) y ala (venas y celdas).",
              },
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
              image: {
                src: "./images/Halterio.png",
                alt: "Fotografía ampliada con lupa de una mosca en vista lateral, con el halterio resaltado en azul.",
              },
              type: "multiple-choice",
              prompt: "¿Qué sucede con el par de alas posteriores en Diptera?",
              options: [
                "Se reducen a halterios o balancines",
                "Se transforman en élitros",
                "Se vuelven más grandes que el primer par",
                "Se fusionan con el primer par",
              ],
              answer: 0,
              explanation:
                "Las alas posteriores se reducen a halterios, perillas estriadas que aportan equilibrio inercial durante el vuelo.",
            },
            {
              image: {
                src: "./images/Nematocera_antena.png",
                alt: "Fotografía ampliada con lupa de un díptero nematócero (Mycomya) con su antena larga y multisegmentada resaltada en azul.",
              },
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
              image: {
                src: "./images/VenacionEspureaSyrphidae.jpg",
                alt: "Dos diagramas, A y B, de la venación del ala de un sírfido, con las venas rotuladas. La etiqueta spv señala la vena spuria.",
              },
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
              image: {
                src: "./images/Antenas.png",
                alt: "Figura 34-1 de antenas de Diptera: A, Mycetophilidae; B, Bibionidae; C y F, Stratiomyidae; D, Tabanidae; E, Asilidae; G, Calliphoridae; H, Tachinidae. Se rotulan la arista (ar) y el estilo (sty).",
              },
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
              images: [
                {
                  src: "./images/Holopticos.jpg",
                  alt: "Fotografía frontal de una mosca de ojos rojizos muy grandes que ocupan casi toda la cabeza, ejemplo de ojos holópticos.",
                  caption: "Ojos holópticos",
                },
                {
                  src: "./images/Dicopticos.jpeg",
                  alt: "Fotografía al microscopio de la cabeza de una mosca vista desde arriba, con los dos ojos compuestos separados por una franja frontal, ejemplo de ojos dicópticos.",
                  caption: "Ojos dicópticos",
                },
              ],
              type: "info",
              title: "Ojos holópticos y dicópticos",
              bullets: [
                "Ojos holópticos: se tocan en la línea media (machos de Tabanidae y Bibionidae). Dicópticos: separados por una franja frontal (hembras de Tabanidae).",
              ],
            },
            {
              image: {
                src: "./images/ojosreniformessciaridae.jpeg",
                alt: "Fotografía al microscopio de la cabeza de una mosca negra de antenas largas, con el ojo reniforme de un Sciaridae.",
              },
              type: "info",
              title: "Ojos reniformes y puente ocular",
              bullets: [
                "Ojos reniformes con puente ocular (eye bridge) sobre las antenas: Sciaridae.",
              ],
            },
            {
              image: {
                src: "./images/Vertexhendido.jpg",
                alt: "Fotografía lateral de un díptero de cuerpo oscuro y patas anaranjadas posado sobre una hoja, ejemplo de vértex hendido.",
              },
              type: "info",
              title: "Vértex hendido",
              bullets: ["Vértex hendido: Asilidae y Dolichopodidae."],
            },
            {
              image: {
                src: "./images/Asilidae.jpg",
                alt: "Fotografía frontal de una mosca ladrona de ojos oscuros, con un denso penacho de cerdas en la cara, el místico, y patas con espinas.",
              },
              type: "info",
              title: "Místico",
              bullets: ["Místico ('barba'): Asilidae."],
            },
            {
              image: {
                src: "./images/Syrphidae.jpg",
                alt: "Cuatro fotografías, de la A a la D, de la cabeza de sírfidos en vista lateral, que muestran el ojo compuesto, la antena y la cara.",
              },
              type: "info",
              title: "Fascia prominente",
              bullets: ["Fascia prominente: Syrphidae."],
            },
            {
              images: [
                {
                  src: "./images/Divergentes.png",
                  alt: "Dibujo de la cabeza de una mosca en vista frontal con sus setas rotuladas (spv, svi, sve, ors, ori) y la arista (ar); las setas postocelares se separan hacia afuera.",
                  caption: "Setas postocelares divergentes",
                },
                {
                  src: "./images/Convergentes.jpeg",
                  alt: "Fotografía al microscopio de la cabeza de una mosca vista desde arriba, con setas largas en la parte superior, ejemplo de setas postocelares convergentes.",
                  caption: "Setas postocelares convergentes",
                },
              ],
              type: "info",
              title: "Setas postocelares",
              bullets: [
                "Setas postocelares divergentes: Agromyzidae. Convergentes: Drosophilidae.",
              ],
            },
            {
              image: {
                src: "./images/Antenas.png",
                alt: "Figura 34-1 de antenas de Diptera: A, Mycetophilidae; B, Bibionidae; C y F, Stratiomyidae; D, Tabanidae; E, Asilidae; G, Calliphoridae; H, Tachinidae. Se rotulan la arista (ar) y el estilo (sty).",
              },
              type: "multiple-choice",
              prompt:
                "¿Qué familia se reconoce por un pedicelo globoso que simula un segundo ojo?",
              options: ["Phoridae", "Syrphidae", "Tachinidae", "Tipulidae"],
              answer: 0,
              explanation:
                "El pedicelo globoso o esférico prominente es diagnóstico de Phoridae.",
            },
            {
              image: {
                src: "./images/Antenas.png",
                alt: "Figura 34-1 de antenas de Diptera: A, Mycetophilidae; B, Bibionidae; C y F, Stratiomyidae; D, Tabanidae; E, Asilidae; G, Calliphoridae; H, Tachinidae. Se rotulan la arista (ar) y el estilo (sty).",
              },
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
              image: {
                src: "./images/Antenas.png",
                alt: "Figura 34-1 de antenas de Diptera: A, Mycetophilidae; B, Bibionidae; C y F, Stratiomyidae; D, Tabanidae; E, Asilidae; G, Calliphoridae; H, Tachinidae. Se rotulan la arista (ar) y el estilo (sty).",
              },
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
              images: [
                {
                  src: "./images/Holopticos.jpg",
                  alt: "Fotografía frontal de una mosca de ojos rojizos muy grandes que ocupan casi toda la cabeza, ejemplo de ojos holópticos.",
                  caption: "Ojos holópticos",
                },
                {
                  src: "./images/Dicopticos.jpeg",
                  alt: "Fotografía al microscopio de la cabeza de una mosca vista desde arriba, con los dos ojos compuestos separados por una franja frontal, ejemplo de ojos dicópticos.",
                  caption: "Ojos dicópticos",
                },
              ],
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
              image: {
                src: "./images/Vertexhendido.jpg",
                alt: "Fotografía lateral de un díptero de cuerpo oscuro y patas anaranjadas posado sobre una hoja, ejemplo de vértex hendido.",
              },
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
                "El vértex hendido es carácter de Asilidae y Dolichopodidae.",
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
              image: {
                src: "./images/Suturaptilinal.jpeg",
                alt: "Figura 1: dibujo de la cabeza de Anastrepha obliqua en vista frontal, con rótulos como triángulo ocelar, sedas, lúnula, escapo, pedicelo, flagelo, arista y sutura ptilinal.",
              },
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
              image: {
                src: "./images/Torax.jpg",
                alt: "Figura 6: dibujo de las áreas y la quetotaxia del tórax de un díptero en vista lateral (A) y dorsal (B).",
              },
              type: "info",
              title: "Segmentos del tórax",
              bullets: [
                "Protórax vestigial (anillo delgado con el primer par de patas), mesotórax hipertrofiado (músculos del vuelo) y metatórax reducido (soporta halterios y patas).",
              ],
            },
            {
              image: {
                src: "./images/Suturavtipulidae.png",
                alt: "Fotografía del tórax de un Tipulidae en vista dorsal, con la sutura mesonotal en forma de V señalada.",
              },
              type: "info",
              title: "Sutura en 'V' mesonotal",
              bullets: [
                "Sutura en 'V' mesonotal: surco esclerotizado transversal en forma de 'V' en el dorso del tórax. Es característica de Tipulidae.",
              ],
            },
            {
              image: {
                src: "./images/Phoridae.jpg",
                alt: "Fotografía lateral de un Phoridae de color pardo, con el tórax alto y arqueado y las alas translúcidas.",
              },
              type: "info",
              title: "Noto jorobado",
              bullets: [
                "Noto jorobado o arqueado: curvatura pronunciada del dorso del tórax. Es característico de Phoridae.",
              ],
            },
            {
              image: {
                src: "./images/subescuteloconvexo.jpg",
                alt: "Dibujo del subescutelo convexo y embombado de un Tachinidae.",
              },
              type: "info",
              title: "Subescutelo convexo o embombado",
              bullets: [
                "Subescutelo convexo o embombado: se ve como un cojín saliente bajo el escutelo, en vista posterior. Es característico de Tachinidae.",
              ],
            },
            {
              image: {
                src: "./images/subescuteloplano.jpg",
                alt: "Dibujo del subescutelo plano de otra mosca muscoide.",
              },
              type: "info",
              title: "Subescutelo plano o recto",
              bullets: [
                "Subescutelo plano o recto: no está desarrollado ni sobresale. Se ve en Muscidae, Sarcophagidae y Calliphoridae.",
              ],
            },
            {
              image: {
                src: "./images/microquetassubescutelaresanthomyiidae.jpg",
                alt: "Fotografía ampliada del escutelo y el subescutelo de una mosca, con una flecha roja que señala los pelos del borde (rótulo en inglés: Hair on Scutellum).",
              },
              type: "info",
              title: "Microquetas subescutelares",
              bullets: [
                "Microquetas subescutelares en el borde ventral: el borde ventral inferior del subescutelo tiene pequeñas setas erectas. Es carácter de Anthomyiidae.",
              ],
            },
            {
              image: {
                src: "./images/sinmicroquetassubescutelaresmuscidae.jpg",
                alt: "Fotografía ampliada del escutelo y el subescutelo de una mosca, con una flecha roja que señala el borde sin pelos (rótulo en inglés: No hair on Scutellum).",
              },
              type: "info",
              title: "Subescutelo sin microquetas",
              bullets: [
                "Subescutelo sin microquetas: el borde ventral del subescutelo carece de microquetas. Es carácter de Muscidae.",
              ],
            },
            {
              image: {
                src: "./images/Suturamesopleural.png",
                alt: "Fotografía ampliada con lupa de una mosca en vista lateral, con la sutura mesopleural resaltada en azul como una línea en zigzag.",
              },
              type: "info",
              title: "Sutura mesopleural",
              bullets: [
                "La sutura mesopleural divide la pleura en mesoepisterno (anterior) y mesoepímero (posterior).",
              ],
            },
            {
              image: {
                src: "./images/setasnotopleuralesgeneral.png",
                alt: "Fotografía ampliada con lupa del tórax de una mosca (Rhagadolyra) en vista dorsal, con varias setas resaltadas en azul.",
              },
              type: "info",
              title: "Setas notopleurales",
              bullets: [
                "Setas notopleurales: Sarcophagidae tiene cuatro (dos grandes alternando con dos pequeñas); Calliphoridae tiene dos o tres, todas grandes.",
              ],
            },
            {
              image: {
                src: "./images/meroconsetas.jpeg",
                alt: "Fotografía al microscopio del tórax de una mosca en vista lateral, que muestra el meron con una hilera de setas rígidas.",
              },
              type: "info",
              title: "Meron con hilera de setas rígidas",
              bullets: [
                "Meron con hilera de setas rígidas: se presenta en Tachinidae, Sarcophagidae y Calliphoridae.",
              ],
            },
            {
              image: {
                src: "./images/merosinsetas.jpeg",
                alt: "Fotografía al microscopio del tórax de una mosca en vista lateral, que muestra el meron desnudo, sin setas.",
              },
              type: "info",
              title: "Meron desnudo",
              bullets: [
                "Meron desnudo, sin cerdas: se presenta en Muscidae, Anthomyiidae y Fanniidae.",
              ],
            },
            {
              image: {
                src: "./images/sarchophagidaecolor.png",
                alt: "Fotografía dorsal de una mosca Sarcophagidae con tres bandas negras longitudinales sobre el tórax gris y manchas en el abdomen.",
              },
              type: "info",
              title: "Coloración: rayas negras sobre gris cenizo",
              bullets: [
                "Coloración del tórax: rayas o bandas longitudinales negras sobre fondo gris cenizo. Es característica de Sarcophagidae.",
              ],
            },
            {
              image: {
                src: "./images/Dolichopodidae.jpg",
                alt: "Fotografía de un Dolichopodidae de color verde metálico brillante, con las alas manchadas, posado sobre una hoja.",
              },
              type: "info",
              title: "Coloración: tonos metálicos",
              bullets: [
                "Coloración del tórax: tonos metálicos azul o verde brillante. Se ven en Calliphoridae y Dolichopodidae.",
              ],
            },
            {
              image: {
                src: "./images/Torax.jpg",
                alt: "Figura 6: dibujo de las áreas y la quetotaxia del tórax de un díptero en vista lateral (A) y dorsal (B).",
              },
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
              image: {
                src: "./images/Suturavtipulidae.png",
                alt: "Fotografía del tórax de un Tipulidae en vista dorsal, con la sutura mesonotal en forma de V señalada.",
              },
              type: "multiple-choice",
              prompt:
                "Un surco esclerotizado transversal en forma de 'V' en el dorso del tórax es carácter de:",
              options: ["Tipulidae", "Phoridae", "Calliphoridae", "Muscidae"],
              answer: 0,
              explanation:
                "La sutura en 'V' mesonotal es característica de Tipulidae.",
            },
            {
              image: {
                src: "./images/Phoridae.jpg",
                alt: "Fotografía lateral de un Phoridae de color pardo, con el tórax alto y arqueado y las alas translúcidas.",
              },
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
              image: {
                src: "./images/setasnotopleuralessarcophagidae.png",
                alt: "Dibujo del tórax en vista dorsal con las setas notopleurales (S ntpl), acrosticales (S acr) y dorsocentrales (S dc) rotuladas.",
              },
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
              image: {
                src: "./images/merosinsetas.jpeg",
                alt: "Fotografía al microscopio del tórax de una mosca en vista lateral, que muestra el meron desnudo, sin setas.",
              },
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
              image: {
                src: "./images/mero.png",
                alt: "Fotografía ampliada con lupa de una mosca en vista lateral, con el meron resaltado en azul.",
              },
              type: "fill-blank",
              prompt:
                "El esclerito pleural derivado de la coxa posterior, junto a la cavidad coxal metatorácica y al espiráculo, se llama ___.",
              answer: "meron",
              accepted: ["meron", "merocoxa"],
              explanation:
                "El meron (o merocoxa) es el esclerito pleural derivado de la coxa posterior.",
            },
            {
              image: {
                src: "./images/suturaydivision.png",
                alt: "Dibujo del tórax en vista lateral con regiones de la pleura coloreadas (pt, ptb, hypl y cx2) y delimitadas por la sutura.",
              },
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
              image: {
                src: "./images/sarchophagidaecolor.png",
                alt: "Fotografía dorsal de una mosca Sarcophagidae con tres bandas negras longitudinales sobre el tórax gris y manchas en el abdomen.",
              },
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
                "Solo hay un par de alas membranosas funcionales, las anteriores; las alas posteriores son halterios.",
                "Calípteros desarrollados y opacos, que ocultan los halterios: Calyptratae y Tabanidae. Calípteros reducidos, con halterios a la vista: Acalyptratae y Nematocera.",
                "Alas hialinas (transparentes): Lonchaeidae. Alas infuscadas, con bandas, motas o manchas: Tephritidae y Tabanidae.",
              ],
            },
            {
              type: "info",
              title: "Venación diagnóstica",
              bullets: [
                "Vena Sc acodada en ángulo recto (90°) hacia la costa: Tephritidae.",
                "Vena spuria: pliegue longitudinal que cruza la vena r-m sin llegar al margen. Diagnóstico absoluto de Syrphidae.",
                "Nódulo o engrosamiento en la confluencia de la vena r-m: Dolichopodidae.",
                "Celda discal poligonal, redondeada y con muchos ángulos: Stratiomyidae.",
              ],
            },
            {
              type: "fill-blank",
              prompt:
                "Un díptero vuela con un solo par de alas membranosas. Ese par corresponde a las alas ___.",
              answer: "anteriores",
              accepted: ["anteriores", "anterior"],
              explanation:
                "Las alas funcionales son las anteriores. Las alas posteriores se reducen a halterios.",
            },
            {
              type: "multiple-choice",
              prompt: "Los halterios o balancines son:",
              options: [
                "Alas posteriores reducidas a perillas estriadas para el equilibrio inercial",
                "Lóbulos que protegen la base del ala",
                "Cerdas del escutelo",
                "Almohadillas del pretarso",
              ],
              answer: 0,
              explanation:
                "Son las alas posteriores reducidas a perillas estriadas, que dan equilibrio inercial en vuelo.",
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
                  right:
                    "Celda discal poligonal, redondeada y con muchos ángulos",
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
                "Lonchaeidae tiene alas hialinas. Tephritidae y Tabanidae tienen alas infuscadas, con bandas o manchas.",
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
                "Fenestras abdominales (zonas transparentes del abdomen): Stratiomyidae.",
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
                "Pupa coarctata: cápsula cilíndrica endurecida con la cutícula del último estadio larval y apertura circular anterior (Brachycera).",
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
                  left: "Pupa coarctata",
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
                "Nematocera tiene larva eucéfala y pupa obtecta. Brachycera tiene larva acéfala y ápoda, y pupa coarctata.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Una larva sin patas, con la cabeza invaginada y un par de ganchos bucales esclerotizados que se mueven en plano vertical es:",
              options: [
                "Acéfala y ápoda (Brachycera)",
                "Eucéfala (Nematocera)",
                "Una pupa obtecta",
                "Una pupa coarctata",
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
    // FAMILIAS - DIPTERA
    // Premisa: ¿cómo agrupar las familias vistas en Diptera usando caracteres
    // diagnósticos? Fuente: material de clase (cuatro bloques diagnósticos).
    // =========================================================================
    {
      id: "familias",
      title: "Familias - Diptera",
      lessons: [
        // ----------------------------------------------------------------
        // 1. Los cuatro bloques diagnósticos
        // ----------------------------------------------------------------
        {
          id: "fam-bloques",
          title: "Cuatro bloques diagnósticos",
          icon: "🧭",
          exercises: [
            {
              type: "info",
              title: "La pregunta: ¿cómo agrupar las familias?",
              bullets: [
                "Premisa: ¿cómo se pueden agrupar las familias de Diptera vistas en el curso usando caracteres diagnósticos?",
                "Basándose en caracteres anatómicos, suturas y quetotaxia, las familias se organizan en cuatro grandes bloques diagnósticos.",
                "Primer carácter diagnóstico, la antena: larga, con más de 6 a 7 segmentos, en Nematocera; corta, con 3 segmentos o menos y con arista o estilo, en Brachycera.",
              ],
            },
            {
              type: "info",
              title: "Los cuatro bloques y sus familias",
              bullets: [
                "1. Nematocera: antenas largas, larvas con cápsula cefálica y pupa obtecta. Familias: Cecidomyiidae, Ceratopogonidae, Bibionidae, Sciaridae, Tipulidae, Culicidae y Psychodidae.",
                "2. Brachycera basal: antenas cortas, larvas con ganchos bucales y adulto que emerge de una pupa coarctata. Con caracteres especiales (Stratiomyidae, Tabanidae, Syrphidae) o con vértex hendido (Asilidae, Dolichopodidae).",
                "3. Acalyptratae (Cyclorrhapha): pupa coarctata y arista; halterios libres, vena Sc acodada y caracteres ocelares. Tephritoidea (Tephritidae, Lonchaeidae, Richardiidae) y moscas pequeñas (Phoridae, Agromyzidae, Drosophilidae).",
                "4. Calyptratae (Cyclorrhapha): pupa coarctata y arista; calípteros opacos. Se decide con el meron y el subescutelo. Meron desnudo: Muscidae y Anthomyiidae. Meron con setas: Tachinidae, Sarcophagidae y Calliphoridae.",
              ],
            },
            {
              type: "info",
              title: "Una nota sobre esta agrupación",
              bullets: [
                "Es una agrupación práctica para identificar familias con caracteres, tal como se presentó en la clase.",
                "En el esquema taxonómico de la presentación Diptera, Syrphidae y Phoridae se ubican en Aschiza (sin sutura ptilinal). Aquí se estudian dentro de los grupos prácticos de identificación: Syrphidae entre los Brachycera basales y Phoridae entre las moscas pequeñas.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Cuál es el primer carácter diagnóstico para agrupar las familias?",
              options: [
                "La antena: larga con más de 6 a 7 segmentos, o corta con 3 o menos",
                "El color del cuerpo",
                "El tamaño de las alas",
                "El número de patas",
              ],
              answer: 0,
              explanation:
                "La longitud y el número de segmentos de la antena separan Nematocera de Brachycera.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Dentro de Cyclorrhapha, ¿qué carácter separa a Acalyptratae de Calyptratae?",
              options: [
                "Halterios libres y visibles, frente a calípteros opacos que los cubren",
                "Antenas largas, frente a antenas cortas",
                "Pupa obtecta, frente a pupa coarctata",
                "Vértex hendido, frente a vértex plano",
              ],
              answer: 0,
              explanation:
                "En Acalyptratae los halterios quedan expuestos; en Calyptratae los cubren los calípteros opacos.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con su bloque diagnóstico (1 de 3).",
              pairs: [
                { left: "Cecidomyiidae", right: "Nematocera" },
                { left: "Asilidae", right: "Brachycera basal" },
                { left: "Tephritidae", right: "Acalyptratae" },
                { left: "Tachinidae", right: "Calyptratae" },
              ],
              explanation:
                "Cecidomyiidae tiene antenas largas; Asilidae, vértex hendido; Tephritidae, halterios libres; Tachinidae, calípteros opacos.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con su bloque diagnóstico (2 de 3).",
              pairs: [
                { left: "Tipulidae", right: "Nematocera" },
                { left: "Tabanidae", right: "Brachycera basal" },
                { left: "Drosophilidae", right: "Acalyptratae" },
                { left: "Muscidae", right: "Calyptratae" },
              ],
              explanation:
                "Tipulidae es de antenas largas; Tabanidae, un Brachycera basal con caracteres especiales; Drosophilidae, una mosca pequeña de halterios libres; Muscidae, un Calyptratae de meron desnudo.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con su bloque diagnóstico (3 de 3).",
              pairs: [
                { left: "Psychodidae", right: "Nematocera" },
                { left: "Dolichopodidae", right: "Brachycera basal" },
                { left: "Lonchaeidae", right: "Acalyptratae" },
                { left: "Calliphoridae", right: "Calyptratae" },
              ],
              explanation:
                "Psychodidae es un Nematocera; Dolichopodidae tiene el vértex hendido; Lonchaeidae es de Tephritoidea; Calliphoridae tiene meron con setas y calípteros.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un díptero tiene antenas cortas y el vértex profundamente hendido entre los ojos compuestos. ¿A qué bloque pertenece?",
              options: [
                "Brachycera basal",
                "Nematocera",
                "Acalyptratae",
                "Calyptratae",
              ],
              answer: 0,
              explanation:
                "El vértex hendido (Asilidae y Dolichopodidae) caracteriza a un subgrupo de los Brachycera basales.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Cuál de estas familias NO pertenece a Nematocera?",
              options: ["Tabanidae", "Tipulidae", "Culicidae", "Psychodidae"],
              answer: 0,
              explanation:
                "Tabanidae es un Brachycera basal con caracteres especiales. Las otras tres tienen antenas largas.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a una mosca de la carne (Sarcophagidae), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron con hilera de setas rígidas",
                "Subescutelo plano y 4 setas notopleurales: Sarcophagidae",
              ],
              explanation:
                "Se avanza de lo más general a lo más específico: antena, pupa coarctata y arista, calípteros, meron y, al final, subescutelo y quetotaxia notopleural.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 2. Grupo 1: Nematocera
        // ----------------------------------------------------------------
        {
          id: "fam-nematocera",
          title: "Grupo 1 · Nematocera",
          icon: "🦟",
          exercises: [
            {
              type: "info",
              title: "Caracteres diagnósticos del grupo",
              bullets: [
                "Antenas largas, con más de 6 a 7 artejos o segmentos flagelares articulados, provistos de pelos.",
                "Pupa de tipo obtecta, con los apéndices soldados a la cutícula.",
                "Larvas eucéfalas (con cápsula cefálica desarrollada) y ápodas.",
              ],
            },
            {
              type: "info",
              title: "Familias de Nematocera (1 de 2)",
              bullets: [
                "Cecidomyiidae: tamaño diminuto; inducen agallas foliares y florales. Cecidógenos o agallícolas: causan agallas por hiperplasia e hipertrofia celular como respuesta defensiva de la planta; atacan flores y granos de trigo, flores ornamentales y tomate.",
                "Ceratopogonidae: jejenes diminutos, con piezas bucales adaptadas a estructuras tubulares de flores pequeñas. Polinizadores obligados: Forcipomyia sp. es el polinizador exclusivo del cacao (Theobroma cacao). Larvas saprófagas en la hojarasca del suelo.",
                "Bibionidae (moscas negras I): cuerpo y alas totalmente negros; antenas cortas pero muy segmentadas; ojos compuestos redondeados que abarcan casi toda la cabeza; tórax a veces rojo o amarillo. Larvas saprófagas en el suelo; adultos polinizadores de orquídeas (Vanilla).",
                "Sciaridae (moscas negras II): antenas largas y delgadas; ojos reniformes que se proyectan y casi se tocan por arriba, formando un puente ocular (eye bridge) detrás de las antenas. Micófagos y saprófagos: plaga importante en cultivos comerciales de hongos; también coprófagos.",
              ],
            },
            {
              type: "info",
              title: "Familias de Nematocera (2 de 2)",
              bullets: [
                "Tipulidae: zancudos gigantescos de patas extremadamente largas y quebradizas; sutura transversal en forma de 'V' en el mesonoto. Larvas saprófagas o fitosaprófagas, asociadas a materia orgánica en descomposición y raíces húmedas.",
                "Culicidae: zancudos con probóscide alargada, adaptada a la punción y la succión. Hematófagos: vectores de enfermedades médicas y veterinarias.",
                "Psychodidae: mosquitas vellosas de tamaño muy pequeño, asociadas a la alta humedad (las «moscas del baño»). Saprófagas en ambientes húmedos.",
              ],
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué tipo de pupa tienen los Nematocera?",
              options: [
                "Obtecta, con los apéndices soldados a la cutícula",
                "Pupa coarctata, formada por la cutícula larval",
                "Libre, con los apéndices separados del cuerpo",
                "No forman pupa",
              ],
              answer: 0,
              explanation:
                "La pupa obtecta, junto con las antenas largas y las larvas eucéfalas, define al grupo.",
            },
            {
              type: "multiple-choice",
              prompt: "Las larvas de los Nematocera son:",
              options: [
                "Eucéfalas, con cápsula cefálica desarrollada, y ápodas",
                "Acéfalas, con ganchos bucales verticales",
                "Con tres pares de patas torácicas largas",
                "Con la cabeza invaginada",
              ],
              answer: 0,
              explanation:
                "Eucéfala significa con cápsula cefálica desarrollada. Las larvas acéfalas son de Brachycera.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su carácter diagnóstico.",
              pairs: [
                {
                  left: "Tipulidae",
                  right:
                    "Sutura en 'V' en el mesonoto y patas muy largas y quebradizas",
                },
                {
                  left: "Sciaridae",
                  right: "Puente ocular (eye bridge) detrás de las antenas",
                },
                {
                  left: "Bibionidae",
                  right: "Ojos redondeados que abarcan casi toda la cabeza",
                },
                {
                  left: "Culicidae",
                  right: "Probóscide alargada para punción y succión",
                },
                {
                  left: "Psychodidae",
                  right: "Mosquitas vellosas muy pequeñas de ambientes húmedos",
                },
              ],
              explanation:
                "Cada familia de Nematocera se reconoce por un rasgo propio: la sutura en V, el puente ocular, los ojos grandes, la probóscide o el cuerpo velloso.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su hábito o su impacto.",
              pairs: [
                {
                  left: "Cecidomyiidae",
                  right: "Cecidógenos: agallas por hiperplasia e hipertrofia",
                },
                {
                  left: "Ceratopogonidae",
                  right: "Forcipomyia: polinizador exclusivo del cacao",
                },
                {
                  left: "Sciaridae",
                  right: "Plaga en cultivos comerciales de hongos",
                },
                {
                  left: "Culicidae",
                  right: "Hematófagos: vectores de enfermedades",
                },
                {
                  left: "Bibionidae",
                  right: "Adultos polinizadores de orquídeas (Vanilla)",
                },
              ],
              explanation:
                "El hábito alimentario y el impacto agrícola ayudan a recordar cada familia.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Dos familias de moscas negras se distinguen por los ojos. ¿Cuál tiene ojos reniformes que forman un puentecito ocular?",
              options: ["Sciaridae", "Bibionidae", "Tipulidae", "Culicidae"],
              answer: 0,
              explanation:
                "Los Sciaridae tienen ojos en forma de riñón que casi se tocan por arriba. En Bibionidae los ojos son redondeados y abarcan casi toda la cabeza.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Mosquitas vellosas muy pequeñas, asociadas a la alta humedad y conocidas como «moscas del baño». ¿Qué familia son?",
              options: [
                "Psychodidae",
                "Culicidae",
                "Ceratopogonidae",
                "Tipulidae",
              ],
              answer: 0,
              explanation:
                "Los Psychodidae son saprófagos en ambientes húmedos.",
            },
            {
              type: "fill-blank",
              prompt:
                "El polinizador exclusivo del cacao pertenece al género ___.",
              answer: "Forcipomyia",
              accepted: ["forcipomyia"],
              explanation:
                "Forcipomyia (Ceratopogonidae) es el polinizador obligado del cacao, Theobroma cacao.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 3. Grupo 2: Brachycera basal
        // ----------------------------------------------------------------
        {
          id: "fam-brachycera-basal",
          title: "Grupo 2 · Brachycera basal",
          icon: "🐝",
          exercises: [
            {
              type: "info",
              title: "Caracteres diagnósticos del grupo",
              bullets: [
                "Antenas reducidas a 3 segmentos o menos, terminadas en una espina o un estilo.",
                "Larvas acéfalas, o con la cabeza reducida, con ganchos bucales que desgarran en sentido vertical.",
                "El adulto emerge de una pupa coarctata.",
              ],
            },
            {
              type: "info",
              title: "Subgrupo A: caracteres especiales",
              bullets: [
                "Stratiomyidae: antenas estiladas; ala con una celda discal poligonal redondeada, con muchos ángulos, en el centro del ala; fenestras abdominales transparentes. Larvas saprófagas que procesan residuos orgánicos (la «mosca soldado», rica en proteína para nutrición animal).",
                "Tabanidae: aparato bucal cortador-lameador exclusivo (mandíbulas y maxilas laminares cortan la piel y el labio lame la sangre); alas infuscadas, con patrones y manchas oscuras; calípteros opacos desarrollados. Hembras con ojos dicópticos (separados por la frente) y machos con ojos holópticos (contiguos). Hematófagas de ganado y de humanos.",
                "Syrphidae: mimetismo batesiano estrecho con abejas y avispas (coloración amarilla, naranja, negra o metalizada y vuelo suspendido); cara o fascia prolongada hacia adelante; la vena spuria, que cruza la transversal r-m sin alcanzar el margen, es el diagnóstico determinante. Adultos polinizadores y larvas depredadoras de áfidos.",
              ],
            },
            {
              type: "info",
              title: "Subgrupo B: vértex profundamente hendido",
              bullets: [
                "Asilidae (moscas ladronas): vértex profundamente hendido entre los ojos compuestos; ocelos prominentes sobre una elevación; denso «bigote» de cerdas rígidas en la cara, el místico; pretarso con empodio setiforme. Depredadores agresivos que capturan insectos al vuelo.",
                "Dolichopodidae: vértex hendido; moscas pequeñas de color verde o bronce metálico brillante, con alas manchadas; engrosamiento esclerotizado en la unión de la vena transversal r-m; patas largas y esbeltas. Depredadoras de ácaros, trips y áfidos.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "Antenas de 3 segmentos o menos terminadas en espina o estilo, y larvas con ganchos bucales verticales. ¿Qué suborden es?",
              options: [
                "Brachycera",
                "Nematocera",
                "Calyptratae",
                "Acalyptratae",
              ],
              answer: 0,
              explanation:
                "Estos son los caracteres diagnósticos de Brachycera. Los Nematocera tienen antenas largas.",
            },
            {
              type: "match",
              prompt: "Empareja cada carácter con la familia que lo tiene.",
              pairs: [
                {
                  left: "Vena spuria que no alcanza el margen alar",
                  right: "Syrphidae",
                },
                {
                  left: "Antena estilada y celda discal poligonal",
                  right: "Stratiomyidae",
                },
                {
                  left: "Aparato bucal cortador-lameador",
                  right: "Tabanidae",
                },
                {
                  left: "Místico, el «bigote» de cerdas en la cara",
                  right: "Asilidae",
                },
                {
                  left: "Engrosamiento esclerotizado en la vena r-m",
                  right: "Dolichopodidae",
                },
              ],
              explanation:
                "Cada familia tiene un carácter propio: vena spuria, celda discal poligonal, aparato bucal, místico o nódulo en la r-m.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su hábito.",
              pairs: [
                {
                  left: "Stratiomyidae",
                  right: "Larvas saprófagas: la «mosca soldado»",
                },
                {
                  left: "Tabanidae",
                  right: "Hematófagas de ganado y de humanos",
                },
                {
                  left: "Syrphidae",
                  right:
                    "Adultos polinizadores y larvas depredadoras de áfidos",
                },
                {
                  left: "Asilidae",
                  right:
                    "Depredadores agresivos que capturan insectos al vuelo",
                },
                {
                  left: "Dolichopodidae",
                  right: "Depredadoras de ácaros, trips y áfidos",
                },
              ],
              explanation:
                "Este grupo mezcla saprófagos (Stratiomyidae), hematófagos (Tabanidae), polinizadores (Syrphidae adultos) y depredadores.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué dos familias comparten el vértex profundamente hendido entre los ojos compuestos?",
              options: [
                "Asilidae y Dolichopodidae",
                "Tabanidae y Syrphidae",
                "Stratiomyidae y Tabanidae",
                "Syrphidae y Asilidae",
              ],
              answer: 0,
              explanation:
                "El vértex hendido define el subgrupo B de los Brachycera basales.",
            },
            {
              type: "multiple-choice",
              prompt:
                "En Tabanidae, ¿cómo son los ojos de las hembras y los de los machos?",
              options: [
                "Hembras dicópticas (separados por la frente) y machos holópticos (contiguos)",
                "Hembras holópticas y machos dicópticos",
                "Ambos sexos holópticos",
                "Ambos sexos dicópticos",
              ],
              answer: 0,
              explanation:
                "El dimorfismo sexual ocular de Tabanidae: machos con ojos que se tocan y hembras con ojos separados.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Los sírfidos (Syrphidae) imitan en su aspecto a otros insectos. ¿A cuáles?",
              options: [
                "Abejas y avispas (mimetismo batesiano)",
                "Hormigas",
                "Mariposas",
                "Escarabajos",
              ],
              answer: 0,
              explanation:
                "Su coloración amarilla, naranja o negra y su vuelo suspendido imitan a abejas y avispas.",
            },
            {
              type: "fill-blank",
              prompt:
                "El denso «bigote» de cerdas rígidas en la cara de los Asilidae se llama ___.",
              answer: "místico",
              accepted: ["místico", "mistico", "mystax"],
              explanation:
                "El místico es un penacho de macroquetas rígidas sobre la fascia y el margen oral.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 4. Grupo 3: Acalyptratae
        // ----------------------------------------------------------------
        {
          id: "fam-acalyptratae",
          title: "Grupo 3 · Acalyptratae",
          icon: "🍎",
          exercises: [
            {
              type: "info",
              title: "Caracteres diagnósticos del grupo",
              bullets: [
                "Halterios o balancines expuestos y visibles, sin calípteros opacos que los tapen.",
                "Sutura ptilinal presente en la cabeza.",
                "Otros caracteres del bloque: vena Sc acodada y caracteres ocelares (setas postocelares).",
              ],
            },
            {
              type: "info",
              title:
                "Subgrupo A: Tephritoidea, moscas carpófagas de oviscapto alargado",
              bullets: [
                "Tephritidae (las verdaderas moscas de la fruta): hembras con oviscapto abdominal tubular y alargado, adaptado para perforar frutos; alas fuertemente infuscadas, con bandas oscuras; vena Sc doblada bruscamente en ángulo recto de 90° hacia la costa, donde se desvanece en una hendidura o ruptura costal. Plagas primarias carpófagas de frutos verdes (Anastrepha spp., como A. curvicauda en papaya y plagas de mango, y Ceratitis spp.).",
                "Lonchaeidae: a diferencia de Tephritidae, tienen alas completamente hialinas y transparentes, y el cuerpo oscuro metalizado; un par de setas laterales en el primer urómero abdominal. Carpófagas en botones florales y frutos de pasifloras, en flores y en piña.",
                "Richardiidae: moscas carpófagas asociadas a flores y frutos de piña.",
              ],
            },
            {
              type: "info",
              title: "Subgrupo B: moscas pequeñas",
              bullets: [
                "Phoridae: moscas jorobadas, con el noto torácico fuertemente arqueado; pedicelo antenal esférico que parece un segundo ojo; fémures posteriores ensanchados. Fitófagas y saprófagas. (En el esquema de la presentación, Phoridae pertenece a Aschiza.)",
                "Agromyzidae (moscas minadoras de hojas): moscas diminutas, con setas postocelares estrictamente divergentes, que se separan hacia afuera. Larvas mesofilófagas que forman minaduras en serpentina con líneas de excrementos (frass). Géneros clave: Liriomyza spp. y Melanagromyza spp.",
                "Drosophilidae: moscas oportunistas, de ojos frecuentemente rojos; setas postocelares convergentes, que se inclinan hacia el centro y se cruzan; arista antenal marcadamente plumosa. Saprófagas secundarias que colonizan fruta sobremadura o fermentada, y no son plagas primarias de fruta sana.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "Un díptero con los halterios expuestos y visibles, sin calípteros que los cubran, es:",
              options: [
                "Acalyptratae",
                "Calyptratae",
                "Nematocera",
                "Tabanidae",
              ],
              answer: 0,
              explanation:
                "Acalyptratae significa sin calípteros opacos que oculten los halterios.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su carácter diagnóstico.",
              pairs: [
                {
                  left: "Tephritidae",
                  right: "Alas con bandas oscuras y vena Sc acodada a 90°",
                },
                {
                  left: "Lonchaeidae",
                  right:
                    "Alas hialinas, cuerpo oscuro metalizado y par de setas en el urómero I",
                },
                {
                  left: "Phoridae",
                  right:
                    "Noto arqueado y pedicelo esférico que parece un segundo ojo",
                },
                {
                  left: "Agromyzidae",
                  right: "Setas postocelares divergentes",
                },
                {
                  left: "Drosophilidae",
                  right: "Setas postocelares convergentes y arista plumosa",
                },
              ],
              explanation:
                "El ala, la quetotaxia postocelar y la forma del noto y de la antena separan a estas cinco familias.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su hábito alimentario.",
              pairs: [
                {
                  left: "Tephritidae",
                  right: "Plagas carpófagas primarias de frutos verdes",
                },
                {
                  left: "Lonchaeidae",
                  right:
                    "Carpófagas en botones florales y frutos de pasifloras",
                },
                {
                  left: "Agromyzidae",
                  right:
                    "Larvas mesofilófagas que hacen minaduras en serpentina",
                },
                {
                  left: "Drosophilidae",
                  right: "Saprófagas secundarias de fruta sobremadura",
                },
                {
                  left: "Richardiidae",
                  right: "Carpófagas asociadas a flores y frutos de piña",
                },
              ],
              explanation:
                "Los Tephritoidea son carpófagos; las moscas pequeñas varían entre mesofilófagas y saprófagas.",
            },
            {
              type: "multiple-choice",
              prompt:
                "La vena subcostal (Sc) se dobla bruscamente en ángulo recto de 90° hacia la costa y se desvanece en una ruptura costal. ¿Qué familia es?",
              options: [
                "Tephritidae",
                "Lonchaeidae",
                "Drosophilidae",
                "Phoridae",
              ],
              answer: 0,
              explanation:
                "Esa acodadura es diagnóstica de Tephritidae. En Lonchaeidae las alas son hialinas y sin manchas.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Las setas postocelares se separan hacia afuera en direcciones opuestas. ¿Qué familia presenta este carácter?",
              options: [
                "Agromyzidae",
                "Drosophilidae",
                "Phoridae",
                "Lonchaeidae",
              ],
              answer: 0,
              explanation:
                "En Agromyzidae son divergentes; en Drosophilidae son convergentes y se cruzan.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Son las Drosophilidae plagas primarias de la fruta sana?",
              options: [
                "No: son saprófagas secundarias de fruta sobremadura o fermentada",
                "Sí: perforan frutos verdes con su oviscapto",
                "Sí: minan las hojas de los frutales",
                "No: solo se alimentan de polen",
              ],
              answer: 0,
              explanation:
                "Las plagas primarias de fruta sana son los Tephritidae, no las Drosophilidae.",
            },
            {
              type: "fill-blank",
              prompt:
                "La superfamilia que reúne a Tephritidae, Lonchaeidae y Richardiidae se llama ___.",
              answer: "Tephritoidea",
              accepted: ["tephritoidea"],
              explanation:
                "Son moscas carpófagas de oviscapto alargado: la superfamilia Tephritoidea.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 5. Grupo 4: Calyptratae
        // ----------------------------------------------------------------
        {
          id: "fam-calyptratae",
          title: "Grupo 4 · Calyptratae",
          icon: "🍖",
          exercises: [
            {
              type: "info",
              title: "Caracteres diagnósticos y árbol de decisión",
              bullets: [
                "Presencia de calípteros: lóbulos membranosos opacos en la base posterior del ala, que cubren los halterios.",
                "Paso 1: examinar la pleura torácica baja y comprobar si el meron (merocoxa) tiene una hilera vertical de setas rígidas.",
                "Paso 2: evaluar el subescutelo (postescutelo), que está justo debajo del escutelo, visto desde atrás.",
              ],
            },
            {
              type: "info",
              title: "Meron desnudo",
              bullets: [
                "Muscidae: meron completamente desnudo; subescutelo plano y sin microquetas en su cara inferior. Moscas caseras saprófagas (Musca) y moscas de establos.",
                "Anthomyiidae: meron desnudo; el borde ventral del subescutelo tiene microquetas erectas. Larvas espermófagas subterráneas, que devoran semillas en el suelo (género Delia).",
              ],
            },
            {
              type: "info",
              title: "Meron con hilera de setas",
              bullets: [
                "Tachinidae: subescutelo transversalmente convexo y embombado, como un cojín saliente; arista antenal simple o desnuda; cuerpo densamente cubierto de cerdas espiniformes gruesas. Parasitoides benéficos primarios de larvas de Lepidoptera, como el barrenador de la caña Diatraea saccharalis.",
                "Sarcophagidae: subescutelo plano; arista plumosa en su mitad basal; tórax cenizo con tres bandas longitudinales negras; notopleura con 4 setas, alternando 2 grandes y 2 pequeñas; ápice abdominal frecuentemente amarillo o anaranjado. Hábitos sarcófagos y saprófagos.",
                "Calliphoridae: subescutelo plano; cuerpo verde o azul metálico brillante; arista plumosa; notopleura con 2 o 3 setas grandes. Hábitos necrófagos y descomponedores.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "En un Calyptratae, ¿qué se examina primero para decidir a qué familia pertenece?",
              options: [
                "El meron: si tiene o no una hilera vertical de setas rígidas",
                "El color de los ojos",
                "La longitud de las antenas",
                "El número de segmentos del abdomen",
              ],
              answer: 0,
              explanation:
                "El meron separa dos ramas: desnudo (Muscidae y Anthomyiidae) o con setas (Tachinidae, Sarcophagidae y Calliphoridae).",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué familias de Calyptratae tienen el meron desnudo?",
              options: [
                "Muscidae y Anthomyiidae",
                "Tachinidae y Sarcophagidae",
                "Sarcophagidae y Calliphoridae",
                "Tachinidae y Calliphoridae",
              ],
              answer: 0,
              explanation:
                "Tachinidae, Sarcophagidae y Calliphoridae tienen una hilera de setas rígidas en el meron.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Meron desnudo y microquetas erectas en el borde ventral del subescutelo. ¿Qué familia es?",
              options: [
                "Anthomyiidae",
                "Muscidae",
                "Tachinidae",
                "Calliphoridae",
              ],
              answer: 0,
              explanation:
                "Muscidae también tiene el meron desnudo, pero su subescutelo no tiene microquetas.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Meron con setas, subescutelo embombado como un cojín, arista desnuda y abdomen con cerdas espiniformes. ¿Qué familia es?",
              options: [
                "Tachinidae",
                "Sarcophagidae",
                "Calliphoridae",
                "Muscidae",
              ],
              answer: 0,
              explanation:
                "El subescutelo convexo es el carácter más distintivo de Tachinidae.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su carácter diagnóstico.",
              pairs: [
                {
                  left: "Muscidae",
                  right: "Meron desnudo y subescutelo plano sin microquetas",
                },
                {
                  left: "Anthomyiidae",
                  right:
                    "Meron desnudo y microquetas en el borde ventral del subescutelo",
                },
                {
                  left: "Tachinidae",
                  right:
                    "Subescutelo embombado, arista desnuda y cerdas espiniformes",
                },
                {
                  left: "Sarcophagidae",
                  right:
                    "4 setas notopleurales y tres bandas negras en el tórax",
                },
                {
                  left: "Calliphoridae",
                  right:
                    "2 o 3 setas notopleurales grandes y cuerpo verde o azul metálico",
                },
              ],
              explanation:
                "El meron, el subescutelo y la quetotaxia notopleural separan a las cinco familias.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su hábito.",
              pairs: [
                {
                  left: "Muscidae",
                  right:
                    "Moscas caseras saprófagas (Musca) y moscas de establos",
                },
                {
                  left: "Anthomyiidae",
                  right: "Larvas espermófagas subterráneas (Delia)",
                },
                {
                  left: "Tachinidae",
                  right: "Parasitoides de larvas de Lepidoptera",
                },
                {
                  left: "Sarcophagidae",
                  right: "Hábitos sarcófagos y saprófagos",
                },
                {
                  left: "Calliphoridae",
                  right: "Hábitos necrófagos y descomponedores",
                },
              ],
              explanation:
                "Los Calyptratae incluyen saprófagos, espermófagos, parasitoides y necrófagos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia regula de forma indispensable al barrenador de la caña de azúcar, Diatraea saccharalis?",
              options: [
                "Tachinidae",
                "Muscidae",
                "Calliphoridae",
                "Anthomyiidae",
              ],
              answer: 0,
              explanation:
                "Los Tachinidae son parasitoides benéficos primarios de larvas de Lepidoptera, como Diatraea.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Sarcophagidae y Calliphoridae tienen subescutelo plano y meron con setas. ¿Qué las distingue?",
              options: [
                "Sarcophagidae: 4 setas notopleurales; Calliphoridae: 2 o 3 y cuerpo metálico",
                "Sarcophagidae: arista desnuda; Calliphoridae: arista plumosa",
                "Sarcophagidae: meron desnudo; Calliphoridae: meron con setas",
                "Sarcophagidae: sin calípteros; Calliphoridae: con calípteros",
              ],
              answer: 0,
              explanation:
                "Ambas tienen arista plumosa. Se separan por las setas notopleurales y por el color del cuerpo.",
            },
            {
              type: "order",
              prompt:
                "Ordena el árbol de decisión que lleva a Tachinidae, del primer paso al último.",
              items: [
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron con hilera de setas rígidas",
                "Subescutelo convexo y embombado",
                "Arista desnuda y cerdas espiniformes: Tachinidae",
              ],
              explanation:
                "Primero se confirma el grupo (calípteros), luego se revisa el meron y el subescutelo, y al final se comprueban arista y cerdas.",
            },
            {
              type: "fill-blank",
              prompt:
                "En los Calyptratae, la hilera de setas rígidas se busca en el ___, también llamado merocoxa.",
              answer: "meron",
              accepted: ["meron"],
              explanation:
                "El meron es el esclerito pleural derivado de la coxa posterior.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 5b. Identificación: un ejercicio de ordenar los caracteres por cada familia.
        // ----------------------------------------------------------------
        {
          id: "fam-identificacion",
          title: "Identificación",
          icon: "🔎",
          exercises: [
            {
              type: "info",
              title: "Cómo se identifica una familia",
              bullets: [
                "Se avanza de lo más general a lo más específico: cada carácter descarta un bloque hasta llegar a la familia.",
                "1. Antena: más de 6 a 7 segmentos, Nematocera; corta, con arista o estilo, Brachycera.",
                "2. En Brachycera, la antena con espina o estilo y las larvas con ganchos bucales indican Brachycera basal: subgrupo A (caracteres especiales) o subgrupo B (vértex hendido). Con pupa coarctata y arista es Cyclorrhapha.",
                "3. En Cyclorrhapha, los halterios libres indican Acalyptratae y los calípteros opacos, Calyptratae.",
                "4. En Calyptratae se revisa el meron (desnudo o con hilera de setas) y después el subescutelo y la quetotaxia.",
                "Cada pregunta pide ordenar esos caracteres, del primero al último, hasta llegar a una familia.",
              ],
            },
            {
              image: {
                src: "./images/Cecidomyiidae.JPG",
                alt: "Fotografía de un díptero de la familia Cecidomyiidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cecidomyiidae, del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Insectos de tamaño diminuto",
                "Agallas foliares o florales por hiperplasia e hipertrofia: Cecidomyiidae (fitófago cecidógeno; daño: agallas en hojas y flores)",
              ],
              explanation:
                "Primero se confirma Nematocera por la antena y la pupa. Luego se nota el tamaño diminuto y, al final, el rasgo propio: las agallas que inducen en hojas y flores.",
            },
            {
              image: {
                src: "./images/Ceratopogonidae.JPG",
                alt: "Fotografía de un díptero de la familia Ceratopogonidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Ceratopogonidae (jejenes), del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Jejenes diminutos",
                "Piezas bucales adaptadas a flores tubulares pequeñas: Ceratopogonidae (polinizador del cacao; larvas saprófagas)",
              ],
              explanation:
                "Tras confirmar Nematocera se reconoce el tamaño de jején y, al final, las piezas bucales para flores tubulares, que hacen de Forcipomyia el polinizador del cacao.",
            },
            {
              image: {
                src: "./images/Bibionidae.JPG",
                alt: "Fotografía de un díptero de la familia Bibionidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Bibionidae (moscas negras I), del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Cuerpo y alas totalmente negros",
                "Ojos redondeados que abarcan casi toda la cabeza: Bibionidae (larvas saprófagas; adultos polinizadores)",
              ],
              explanation:
                "El color negro reúne a Bibionidae y Sciaridae. Lo que decide es el ojo: redondeado y muy grande en Bibionidae, reniforme en Sciaridae.",
            },
            {
              image: {
                src: "./images/Sciaridae.JPG",
                alt: "Fotografía de un díptero de la familia Sciaridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Sciaridae (moscas negras II), del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Moscas negras de antenas largas y delgadas",
                "Ojos reniformes casi unidos por arriba, con puente ocular: Sciaridae (micófago y saprófago; daño: plaga en cultivos de hongos)",
              ],
              explanation:
                "Como Bibionidae, es una mosca negra. Se separa porque sus ojos reniformes casi se tocan por arriba y forman el puente ocular.",
            },
            {
              image: {
                src: "./images/Tipulidae.JPG",
                alt: "Fotografía de un díptero de la familia Tipulidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tipulidae (zancudos gigantescos), del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Zancudos gigantescos de patas muy largas y quebradizas",
                "Sutura transversal en forma de 'V' en el mesonoto: Tipulidae (saprófago; no crea la herida de la raíz)",
              ],
              explanation:
                "Primero el bloque, luego el aspecto general (patas larguísimas y quebradizas) y al final la sutura en 'V' del mesonoto.",
            },
            {
              image: {
                src: "./images/Culicidae.JPG",
                alt: "Fotografía de un díptero de la familia Culicidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Culicidae (zancudos), del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Zancudos con probóscide alargada, adaptada a la punción y la succión: Culicidae (hematófago; vector de enfermedades)",
              ],
              explanation:
                "Una vez confirmado Nematocera, la probóscide alargada de punción y succión identifica a Culicidae.",
            },
            {
              image: {
                src: "./images/Psychodidae.jpg",
                alt: "Fotografía de un díptero de la familia Psychodidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Psychodidae (moscas del baño), del primero al último.",
              items: [
                "Antenas con más de 6 a 7 segmentos: Nematocera",
                "Pupa obtecta y larva eucéfala: se confirma Nematocera",
                "Mosquitas muy pequeñas y vellosas",
                "Asociadas a la alta humedad, las «moscas del baño»: Psychodidae (saprófago)",
              ],
              explanation:
                "Tras confirmar Nematocera se reconoce la mosquita pequeña y vellosa y, al final, su asociación con la alta humedad.",
            },
            {
              image: {
                src: "./images/Stratiomyidae.JPG",
                alt: "Fotografía de un díptero de la familia Stratiomyidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Stratiomyidae (moscas soldado), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Antena con espina o estilo y larvas con ganchos bucales: Brachycera basal",
                "Caracteres especiales: subgrupo A de los Brachycera basales",
                "Celda discal poligonal redondeada y fenestras abdominales transparentes: Stratiomyidae (saprófago; registrada en banano)",
              ],
              explanation:
                "Antena corta, luego el grupo basal y su subgrupo A. La familia se reconoce por la celda discal poligonal del ala y por las fenestras transparentes del abdomen.",
            },
            {
              image: {
                src: "./images/Tabanidae.JPG",
                alt: "Fotografía de un díptero de la familia Tabanidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tabanidae (tábanos), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Antena con espina o estilo y larvas con ganchos bucales: Brachycera basal",
                "Caracteres especiales: subgrupo A de los Brachycera basales",
                "Alas infuscadas, calípteros desarrollados y aparato bucal cortador-lameador: Tabanidae (hematófago; daño: estrés en el ganado)",
              ],
              explanation:
                "Dentro del subgrupo A, el aparato bucal cortador-lameador es exclusivo de Tabanidae, junto con las alas infuscadas y los calípteros opacos.",
            },
            {
              image: {
                src: "./images/Syrphidae2.jpg",
                alt: "Fotografía de un díptero de la familia Syrphidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Syrphidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Antena con espina o estilo y larvas con ganchos bucales: Brachycera basal",
                "Caracteres especiales: subgrupo A de los Brachycera basales",
                "Mimetismo con abejas y avispas, vuelo suspendido y cara prolongada",
                "Vena spuria que cruza la transversal r-m sin alcanzar el margen: Syrphidae (adulto polinizador; larva depredadora de áfidos)",
              ],
              explanation:
                "El mimetismo con abejas y avispas orienta, pero el diagnóstico determinante es la vena spuria.",
            },
            {
              image: {
                src: "./images/Asilidae2.jpg",
                alt: "Fotografía de un díptero de la familia Asilidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Asilidae (moscas ladronas), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Antena con espina o estilo y larvas con ganchos bucales: Brachycera basal",
                "Vértex profundamente hendido: subgrupo B de los Brachycera basales",
                "Ocelos sobre una elevación y «bigote» de cerdas rígidas en la cara, el místico: Asilidae (depredador)",
              ],
              explanation:
                "En el subgrupo B (vértex hendido), Asilidae se reconoce por los ocelos prominentes y el místico. También tiene el pretarso con empodio setiforme.",
            },
            {
              image: {
                src: "./images/Dolichopodidae2.jpg",
                alt: "Fotografía de un díptero de la familia Dolichopodidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Dolichopodidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Antena con espina o estilo y larvas con ganchos bucales: Brachycera basal",
                "Vértex profundamente hendido: subgrupo B de los Brachycera basales",
                "Moscas pequeñas verdes o bronce metálico, de patas largas y esbeltas",
                "Alas manchadas y engrosamiento en la unión de la vena r-m: Dolichopodidae (depredador)",
              ],
              explanation:
                "También tiene el vértex hendido, pero se separa de Asilidae por el color metálico, las patas largas y el engrosamiento en la vena r-m.",
            },
            {
              image: {
                src: "./images/Tephritidae.jpg",
                alt: "Fotografía de un díptero de la familia Tephritidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tephritidae (verdaderas moscas de la fruta), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Halterios libres, sin calípteros opacos: Acalyptratae",
                "Moscas carpófagas de oviscapto alargado: Tephritoidea",
                "Alas infuscadas con bandas y vena Sc doblada a 90° hacia la costa: Tephritidae (fitófago carpófago; daño: galerías en el fruto, pudrición y caída)",
              ],
              explanation:
                "Tras ubicar a Tephritoidea por el oviscapto alargado, Tephritidae se distingue de Lonchaeidae por sus alas infuscadas con bandas y su vena Sc acodada.",
            },
            {
              image: {
                src: "./images/Lonchaeidae.jpg",
                alt: "Fotografía de un díptero de la familia Lonchaeidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Lonchaeidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Halterios libres, sin calípteros opacos: Acalyptratae",
                "Moscas carpófagas de oviscapto alargado: Tephritoidea",
                "Alas hialinas, cuerpo oscuro metalizado y un par de setas laterales en el primer urómero: Lonchaeidae (carpófago; daño: botones florales y frutos)",
              ],
              explanation:
                "A diferencia de Tephritidae, tiene las alas hialinas y un par de setas laterales en el primer segmento abdominal (urómero I).",
            },
            {
              image: {
                src: "./images/Richardiidae.jpg",
                alt: "Fotografía de un díptero de la familia Richardiidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Richardiidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Halterios libres, sin calípteros opacos: Acalyptratae",
                "Moscas carpófagas de oviscapto alargado: Tephritoidea",
                "Asociada a la piña, dentro de Tephritoidea: Richardiidae (suele ser saprófaga; daño mínimo)",
              ],
              explanation:
                "El material del curso no da caracteres morfológicos propios de Richardiidae. Solo la ubica en Tephritoidea y la asocia con flores y frutos de piña. El material de clase aclara que suele ser saprófaga y que no hace mucho daño.",
            },
            {
              image: {
                src: "./images/Phoridae.jpg",
                alt: "Fotografía de un díptero de la familia Phoridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Phoridae (moscas jorobadas), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Halterios libres, sin calípteros opacos: Acalyptratae",
                "Moscas pequeñas: subgrupo B de los Acalyptratae",
                "Noto jorobado, pedicelo antenal esférico y fémures posteriores ensanchados: Phoridae (fitófago y saprófago; parasitoide de arrieras)",
              ],
              explanation:
                "Entre las moscas pequeñas, Phoridae se reconoce por el noto muy arqueado, el pedicelo antenal esférico que parece un segundo ojo y los fémures posteriores ensanchados.",
            },
            {
              image: {
                src: "./images/Agromyzidae.JPG",
                alt: "Fotografía de un díptero de la familia Agromyzidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Agromyzidae (moscas minadoras de hojas), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Halterios libres, sin calípteros opacos: Acalyptratae",
                "Moscas pequeñas: subgrupo B de los Acalyptratae",
                "Moscas diminutas con setas postocelares divergentes: Agromyzidae (minador de hojas; daño: minaduras que reducen la fotosíntesis)",
              ],
              explanation:
                "Entre las moscas pequeñas, las setas postocelares divergentes, que se separan hacia afuera, identifican a Agromyzidae.",
            },
            {
              image: {
                src: "./images/Drosophilidae.JPG",
                alt: "Fotografía de un díptero de la familia Drosophilidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Drosophilidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Halterios libres, sin calípteros opacos: Acalyptratae",
                "Moscas pequeñas: subgrupo B de los Acalyptratae",
                "Setas postocelares convergentes, que se cruzan, y arista plumosa: Drosophilidae (saprófago oportunista; no es plaga primaria)",
              ],
              explanation:
                "Sus setas postocelares convergen y se cruzan, al contrario de Agromyzidae, y tiene la arista antenal marcadamente plumosa.",
            },
            {
              image: {
                src: "./images/Muscidae.jpg",
                alt: "Fotografía de un díptero de la familia Muscidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Muscidae (moscas caseras), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron desnudo",
                "Subescutelo plano y sin microquetas: Muscidae (saprófago y coprófago; vector de enfermedades)",
              ],
              explanation:
                "Con el meron desnudo hay dos opciones. Muscidae tiene el subescutelo plano y sin microquetas.",
            },
            {
              image: {
                src: "./images/Anthomyiidae.JPG",
                alt: "Fotografía de un díptero de la familia Anthomyiidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Anthomyiidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron desnudo",
                "Subescutelo con microquetas erectas en el borde ventral: Anthomyiidae (espermófago; daño: devora semillas recién sembradas)",
              ],
              explanation:
                "Con el meron desnudo, Anthomyiidae se separa de Muscidae por las microquetas erectas del borde ventral del subescutelo.",
            },
            {
              image: {
                src: "./images/Tachinidae.jpg",
                alt: "Fotografía de un díptero de la familia Tachinidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tachinidae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron con hilera de setas rígidas",
                "Subescutelo convexo y embombado",
                "Arista desnuda y cerdas espiniformes: Tachinidae (parasitoide benéfico de orugas)",
              ],
              explanation:
                "Con el meron con setas, el subescutelo embombado como un cojín orienta hacia Tachinidae. Al final se comprueban la arista desnuda y las cerdas espiniformes.",
            },
            {
              image: {
                src: "./images/Sarcophagidae.JPG",
                alt: "Fotografía de un díptero de la familia Sarcophagidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a una mosca de la carne (Sarcophagidae), del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron con hilera de setas rígidas",
                "Subescutelo plano y 4 setas notopleurales: Sarcophagidae (saprófago y necrófago; algunos parasitoides benéficos)",
              ],
              explanation:
                "Se avanza de lo más general a lo más específico: antena, pupa coarctata y arista, calípteros, meron y, al final, subescutelo y quetotaxia notopleural.",
            },
            {
              image: {
                src: "./images/Calliphoridae.jpg",
                alt: "Fotografía de un díptero de la familia Calliphoridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Calliphoridae, del primero al último.",
              items: [
                "Antenas cortas con arista o estilo: Brachycera",
                "Pupa coarctata y arista: Cyclorrhapha",
                "Calípteros opacos sobre los halterios: Calyptratae",
                "Meron con hilera de setas rígidas",
                "Subescutelo plano, cuerpo verde o azul metálico y 2 o 3 setas notopleurales: Calliphoridae (necrófago; daño: miasis en el ganado)",
              ],
              explanation:
                "Como Sarcophagidae, tiene el subescutelo plano y el meron con setas. Se separa por el cuerpo verde o azul metálico y por tener 2 o 3 setas notopleurales.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 5b-bis. Reconocimiento por foto: se muestra el insecto y se escribe el nombre.
        // ----------------------------------------------------------------
        {
          id: "fam-foto",
          title: "Reconocimiento por foto",
          icon: "📷",
          shuffle: true,
          exercises: [
            {
              type: "info",
              title: "Reconocimiento por foto",
              bullets: [
                "Verás la foto de un insecto del grupo Diptera. Escribe el nombre de su familia.",
                "Al responder, verás un breve resumen de sus caracteres diagnósticos.",
                "Si la foto trae dos imágenes, ambas son del mismo grupo.",
              ],
            },
            {
              image: {
                src: "./images/Cecidomyiidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Cecidomyiidae",
              accepted: ["Cecidomyiidae"],
              explanation:
                "Es Cecidomyiidae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; insectos de tamaño diminuto; agallas foliares o florales por hiperplasia e hipertrofia.",
            },
            {
              image: {
                src: "./images/Ceratopogonidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Ceratopogonidae",
              accepted: ["Ceratopogonidae"],
              explanation:
                "Es Ceratopogonidae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; jejenes diminutos; piezas bucales adaptadas a flores tubulares pequeñas.",
            },
            {
              image: {
                src: "./images/Bibionidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Bibionidae",
              accepted: ["Bibionidae"],
              explanation:
                "Es Bibionidae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; cuerpo y alas totalmente negros; ojos redondeados que abarcan casi toda la cabeza.",
            },
            {
              image: {
                src: "./images/Sciaridae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Sciaridae",
              accepted: ["Sciaridae"],
              explanation:
                "Es Sciaridae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; moscas negras de antenas largas y delgadas; ojos reniformes casi unidos por arriba, con puente ocular.",
            },
            {
              image: {
                src: "./images/Tipulidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Tipulidae",
              accepted: ["Tipulidae"],
              explanation:
                "Es Tipulidae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; zancudos gigantescos de patas muy largas y quebradizas; sutura transversal en forma de 'V' en el mesonoto.",
            },
            {
              image: {
                src: "./images/Culicidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Culicidae",
              accepted: ["Culicidae"],
              explanation:
                "Es Culicidae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; zancudos con probóscide alargada, adaptada a la punción y la succión.",
            },
            {
              image: {
                src: "./images/Psychodidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Psychodidae",
              accepted: ["Psychodidae"],
              explanation:
                "Es Psychodidae. Grupo: Nematocera. Caracteres diagnósticos: pupa obtecta y larva eucéfala; mosquitas muy pequeñas y vellosas; asociadas a la alta humedad, las «moscas del baño».",
            },
            {
              image: {
                src: "./images/Stratiomyidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Stratiomyidae",
              accepted: ["Stratiomyidae"],
              explanation:
                "Es Stratiomyidae. Grupo: Brachycera, Brachycera basal, subgrupo A (caracteres especiales). Caracteres diagnósticos: celda discal poligonal redondeada y fenestras abdominales transparentes.",
            },
            {
              image: {
                src: "./images/Tabanidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Tabanidae",
              accepted: ["Tabanidae"],
              explanation:
                "Es Tabanidae. Grupo: Brachycera, Brachycera basal, subgrupo A (caracteres especiales). Caracteres diagnósticos: alas infuscadas, calípteros desarrollados y aparato bucal cortador-lameador.",
            },
            {
              image: {
                src: "./images/Syrphidae2.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Syrphidae",
              accepted: ["Syrphidae"],
              explanation:
                "Es Syrphidae. Grupo: Brachycera, Brachycera basal, subgrupo A (caracteres especiales). Caracteres diagnósticos: mimetismo con abejas y avispas, vuelo suspendido y cara prolongada; vena spuria que cruza la transversal r-m sin alcanzar el margen.",
            },
            {
              image: {
                src: "./images/Asilidae2.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Asilidae",
              accepted: ["Asilidae"],
              explanation:
                "Es Asilidae. Grupo: Brachycera, Brachycera basal, subgrupo B (vértex hendido). Caracteres diagnósticos: ocelos sobre una elevación y «bigote» de cerdas rígidas en la cara, el místico.",
            },
            {
              image: {
                src: "./images/Dolichopodidae2.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Dolichopodidae",
              accepted: ["Dolichopodidae"],
              explanation:
                "Es Dolichopodidae. Grupo: Brachycera, Brachycera basal, subgrupo B (vértex hendido). Caracteres diagnósticos: moscas pequeñas verdes o bronce metálico, de patas largas y esbeltas; alas manchadas y engrosamiento en la unión de la vena r-m.",
            },
            {
              image: {
                src: "./images/Tephritidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Tephritidae",
              accepted: ["Tephritidae"],
              explanation:
                "Es Tephritidae. Grupo: Brachycera, Cyclorrhapha, Acalyptratae, Tephritoidea. Caracteres diagnósticos: alas infuscadas con bandas y vena Sc doblada a 90° hacia la costa.",
            },
            {
              image: {
                src: "./images/Lonchaeidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Lonchaeidae",
              accepted: ["Lonchaeidae"],
              explanation:
                "Es Lonchaeidae. Grupo: Brachycera, Cyclorrhapha, Acalyptratae, Tephritoidea. Caracteres diagnósticos: alas hialinas, cuerpo oscuro metalizado y un par de setas laterales en el primer urómero.",
            },
            {
              image: {
                src: "./images/Richardiidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Richardiidae",
              accepted: ["Richardiidae"],
              explanation:
                "Es Richardiidae. Grupo: Brachycera, Cyclorrhapha, Acalyptratae, Tephritoidea. Caracteres diagnósticos: asociada a la piña, dentro de Tephritoidea.",
            },
            {
              image: {
                src: "./images/Phoridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Phoridae",
              accepted: ["Phoridae"],
              explanation:
                "Es Phoridae. Grupo: Brachycera, Cyclorrhapha, Acalyptratae, moscas pequeñas. Caracteres diagnósticos: noto jorobado, pedicelo antenal esférico y fémures posteriores ensanchados.",
            },
            {
              image: {
                src: "./images/Agromyzidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Agromyzidae",
              accepted: ["Agromyzidae"],
              explanation:
                "Es Agromyzidae. Grupo: Brachycera, Cyclorrhapha, Acalyptratae, moscas pequeñas. Caracteres diagnósticos: moscas diminutas con setas postocelares divergentes.",
            },
            {
              image: {
                src: "./images/Drosophilidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Drosophilidae",
              accepted: ["Drosophilidae"],
              explanation:
                "Es Drosophilidae. Grupo: Brachycera, Cyclorrhapha, Acalyptratae, moscas pequeñas. Caracteres diagnósticos: setas postocelares convergentes, que se cruzan, y arista plumosa.",
            },
            {
              image: {
                src: "./images/Muscidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Muscidae",
              accepted: ["Muscidae"],
              explanation:
                "Es Muscidae. Grupo: Brachycera, Cyclorrhapha, Calyptratae. Caracteres diagnósticos: meron desnudo; subescutelo plano y sin microquetas.",
            },
            {
              image: {
                src: "./images/Anthomyiidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Anthomyiidae",
              accepted: ["Anthomyiidae"],
              explanation:
                "Es Anthomyiidae. Grupo: Brachycera, Cyclorrhapha, Calyptratae. Caracteres diagnósticos: meron desnudo; subescutelo con microquetas erectas en el borde ventral.",
            },
            {
              image: {
                src: "./images/Tachinidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Tachinidae",
              accepted: ["Tachinidae"],
              explanation:
                "Es Tachinidae. Grupo: Brachycera, Cyclorrhapha, Calyptratae. Caracteres diagnósticos: meron con hilera de setas rígidas; subescutelo convexo y embombado; arista desnuda y cerdas espiniformes.",
            },
            {
              image: {
                src: "./images/Sarcophagidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Sarcophagidae",
              accepted: ["Sarcophagidae"],
              explanation:
                "Es Sarcophagidae. Grupo: Brachycera, Cyclorrhapha, Calyptratae. Caracteres diagnósticos: meron con hilera de setas rígidas; subescutelo plano y 4 setas notopleurales.",
            },
            {
              image: {
                src: "./images/Calliphoridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Diptera es este insecto? Escribe su nombre.",
              answer: "Calliphoridae",
              accepted: ["Calliphoridae"],
              explanation:
                "Es Calliphoridae. Grupo: Brachycera, Cyclorrhapha, Calyptratae. Caracteres diagnósticos: meron con hilera de setas rígidas; subescutelo plano, cuerpo verde o azul metálico y 2 o 3 setas notopleurales.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 5c. Hábitos y daño, según el material de clase.
        // ----------------------------------------------------------------
        {
          id: "fam-habitos",
          title: "Hábitos y daño",
          icon: "🌿",
          exercises: [
            {
              type: "info",
              title: "Nematocera: hábito y daño",
              bullets: [
                "El orden Diptera tiene una diversidad extrema de hábitos alimentarios: parasitoides, saprófagos, xilófagos, sarcófagos, depredadores, hematófagos, fitosaprófagos y antófagos, entre otros.",
                "Cecidomyiidae: cecidófagos o agallícolas, endófitos en flores, inflorescencias y granos. La larva perfora y consume flores y granos de trigo, y son muy importantes en floricultura, tomate, hortalizas y sorgo. La agalla no la fabrica el insecto sino la planta, como reacción defensiva, por hiperplasia e hipertrofia celular.",
                "Ceratopogonidae (Forcipomyia): adultos polinizadores y larvas saprófagas en la hojarasca del suelo. No se menciona daño: Forcipomyia es el polinizador especializado e indispensable de las flores diminutas del cacao, y penetra su estructura tubular hasta el estilo.",
                "Bibionidae: saprófagos. Los adultos son polinizadores y consumen néctar floral. No se menciona daño agrícola: polinizan orquídeas de vainilla (Dilophus).",
                "Sciaridae: saprófagos, algunos coprófagos y micófagos. Por su hábito micófago, Sciara es una plaga importante en cultivos de hongos.",
                "Tipulidae: saprófagos en ambientes muy húmedos o semiacuáticos. No causan daño primario: aunque algunos agricultores se alarman al verlas en raíces, no crean la herida. Se alimentan solo de la parte muerta o en descomposición, tras una lesión previa.",
                "Culicidae: hematófagos. El daño es médico, no agrícola: pican a humanos y otros animales y transmiten enfermedades importantes para la salud humana.",
                "Psychodidae: asociadas a lugares muy húmedos («moscas del baño»). No se detalla un término trófico ni se menciona daño agrícola ni médico.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Nematocera con su hábito o su daño.",
              pairs: [
                {
                  left: "Cecidomyiidae",
                  right:
                    "Cecidófago: agallas en flores y granos de trigo, tomate y sorgo",
                },
                {
                  left: "Ceratopogonidae",
                  right: "Adultos polinizadores del cacao; larvas saprófagas",
                },
                {
                  left: "Sciaridae",
                  right: "Micófago: plaga en cultivos de hongos (Sciara)",
                },
                {
                  left: "Tipulidae",
                  right: "Saprófago: no crea la herida de la raíz",
                },
                {
                  left: "Culicidae",
                  right: "Hematófago: transmite enfermedades",
                },
              ],
              explanation:
                "Cada familia tiene un hábito propio. Solo Cecidomyiidae y Sciaridae se señalan como plaga, y Culicidae tiene un impacto médico.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Quién fabrica la agalla de las Cecidomyiidae?",
              options: [
                "La planta, como reacción defensiva por hiperplasia e hipertrofia celular",
                "La larva, con una secreción propia",
                "La hembra, con su ovipositor",
                "Un hongo asociado a la larva",
              ],
              answer: 0,
              explanation:
                "El insecto induce la reacción, pero la protuberancia es una respuesta de la planta.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Un agricultor ve larvas de Tipulidae en raíces dañadas. ¿Qué enfatiza el docente?",
              options: [
                "No crean la herida: se alimentan de la parte muerta o en descomposición tras una lesión previa",
                "Perforan raíces sanas y son plaga primaria",
                "Inducen agallas en la raíz",
                "Succionan la savia de la raíz",
              ],
              answer: 0,
              explanation: "Las Tipulidae no causan daño primario.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué papel cumple Forcipomyia (Ceratopogonidae) en el cacao?",
              options: [
                "Es el polinizador especializado e indispensable de sus flores diminutas",
                "Perfora las mazorcas",
                "Forma agallas en las flores",
                "Es una plaga de las raíces",
              ],
              answer: 0,
              explanation:
                "Forcipomyia penetra la estructura tubular de la flor hasta el estilo.",
            },
            {
              type: "fill-blank",
              prompt:
                "Por su hábito micófago, Sciara es una plaga importante en cultivos de ___.",
              answer: "hongos",
              accepted: ["hongos", "hongo"],
              explanation:
                "Sciaridae es micófaga: su larva se alimenta de hongos.",
            },
            {
              type: "info",
              title: "Brachycera basal: hábito y daño",
              bullets: [
                "Stratiomyidae: saprófagas, degradadoras de residuos orgánicos. Las «moscas soldado» se crían para alimento animal por su alto porcentaje proteico. Solo se menciona un registro en banano, sin describir un daño mecánico específico.",
                "Tabanidae: hematófagas, sobre todo las hembras, que necesitan sangre para producir huevos y ovipositar. Su aparato bucal es cortador-lameador. El impacto es pecuario y humano, no vegetal: cortan la piel de mamíferos (ganado y humanos) para lamer sangre.",
                "Syrphidae: los adultos son polinizadores y las larvas son depredadoras de áfidos y otros insectos pequeños. No se menciona daño: cumplen un doble rol benéfico, en la polinización y en el control biológico.",
                "Asilidae («moscas ladronas»): depredadoras. Capturan presas al vuelo, incluso insectos mucho más grandes que ellas. No se menciona daño.",
                "Dolichopodidae: depredadoras de ácaros, áfidos, trips y moscas pequeñas. No se menciona daño.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Brachycera basal con su hábito.",
              pairs: [
                {
                  left: "Stratiomyidae",
                  right:
                    "Saprófaga; se cría como alimento animal por su proteína",
                },
                {
                  left: "Tabanidae",
                  right: "Hembras hematófagas que cortan la piel del ganado",
                },
                {
                  left: "Syrphidae",
                  right: "Adultos polinizadores; larvas depredadoras de áfidos",
                },
                {
                  left: "Dolichopodidae",
                  right:
                    "Depredadora de ácaros, áfidos, trips y moscas pequeñas",
                },
              ],
              explanation:
                "Los hábitos de estas familias van de saprófago a hematófago, polinizador y depredador.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Por qué las hembras de Tabanidae necesitan sangre?",
              options: [
                "Para producir huevos y ovipositar",
                "Para alimentar a sus larvas con sangre",
                "Para polinizar flores",
                "Para defenderse de depredadores",
              ],
              answer: 0,
              explanation:
                "Con su aparato bucal cortador-lameador cortan la piel y lamen la sangre.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué doble rol benéfico cumple Syrphidae?",
              options: [
                "Polinización por los adultos y control biológico por las larvas",
                "Degradación de residuos y alimento animal",
                "Control de gusaneras y de zancudos",
                "Parasitismo de orugas y de áfidos",
              ],
              answer: 0,
              explanation:
                "Los adultos polinizan y las larvas depredan áfidos.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué capturan al vuelo las Asilidae?",
              options: [
                "Presas, incluso insectos mucho más grandes que ellas",
                "Solo mosquitos diminutos",
                "Polen y néctar",
                "Semillas del suelo",
              ],
              answer: 0,
              explanation: "Son depredadoras conocidas como «moscas ladronas».",
            },
            {
              type: "info",
              title: "Acalyptratae: hábito y daño",
              bullets: [
                "Tephritidae: carpófagas en estado larval, endófitas dentro de los frutos. Los adultos son ocasionalmente nectarívoros o polinizadores. Es plaga primaria, la verdadera mosca de la fruta. La hembra perfora frutos verdes y deja un orificio externo minúsculo, casi invisible, y la larva excava galerías internas llenas de excrementos. Afecta mango, guayaba, anonas y papaya (curvicauda). Géneros clave: Anastrepha y Ceratitis.",
                "Lonchaeidae: carpófagas, dentro de Tephritoidea. Se indica su importancia en flores y en piña, sin describir síntomas detallados.",
                "Richardiidae: el material de clase la ubica en Tephritoidea, pero señala que suele ser mayormente saprófaga. Se asocia con piña en la presentación del grupo, pero el docente aclara que, como saprófaga, no hace mucho daño.",
                "Phoridae: algunas son fitófagas y otras saprófagas. No se menciona daño ni cultivo específico.",
                "Agromyzidae («moscas minadoras»): endófitas filófagas. La larva consume el mesófilo foliar y causa minaduras en las hojas (Liriomyza y Melanagromyza). No se especifican cultivos.",
                "Drosophilidae («moscas vinagreras»): oportunistas y saprófagas. No causan daño primario: aunque las llaman «moscas de la fruta», no lo son. Solo invaden fruta que ya está en descomposición.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Acalyptratae con su hábito o su daño.",
              pairs: [
                {
                  left: "Tephritidae",
                  right: "Carpófaga: galerías con excrementos en frutos verdes",
                },
                {
                  left: "Agromyzidae",
                  right: "Minadora: consume el mesófilo de la hoja",
                },
                {
                  left: "Drosophilidae",
                  right: "Saprófaga de fruta que ya está en descomposición",
                },
                {
                  left: "Richardiidae",
                  right: "Mayormente saprófaga: no hace mucho daño",
                },
                {
                  left: "Phoridae",
                  right: "Algunas fitófagas y otras saprófagas",
                },
              ],
              explanation:
                "Solo Tephritidae es plaga primaria clara. Agromyzidae daña las hojas y Drosophilidae, Richardiidae y Phoridae no causan daño primario.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué deja la hembra de Tephritidae en un fruto verde?",
              options: [
                "Un orificio externo minúsculo, casi invisible",
                "Una agalla visible en la cáscara",
                "Una mina en serpentina",
                "Un corte semicircular",
              ],
              answer: 0,
              explanation:
                "Por dentro, la larva excava galerías llenas de excrementos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Por qué las Drosophilidae no son verdaderas moscas de la fruta?",
              options: [
                "Solo invaden fruta que ya está en descomposición",
                "Porque son depredadoras",
                "Porque atacan solo frutos verdes",
                "Porque se alimentan de semillas",
              ],
              answer: 0,
              explanation:
                "La verdadera mosca de la fruta es Tephritidae, una plaga primaria.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué géneros son clave en Tephritidae?",
              options: [
                "Anastrepha y Ceratitis",
                "Liriomyza y Melanagromyza",
                "Delia y Sciara",
                "Forcipomyia y Dilophus",
              ],
              answer: 0,
              explanation:
                "Liriomyza y Melanagromyza son géneros de Agromyzidae.",
            },
            {
              type: "fill-blank",
              prompt:
                "Las larvas de Agromyzidae causan ___ en las hojas al alimentarse del mesófilo.",
              answer: "minaduras",
              accepted: ["minaduras", "minaduras en serpentina", "minas"],
              explanation: "Por eso se les llama moscas minadoras.",
            },
            {
              type: "info",
              title: "Calyptratae: hábito y daño",
              bullets: [
                "Muscidae: saprófagas (moscas caseras que rondan alimentos). No se menciona daño agrícola ni pecuario en el material de clase.",
                "Fanniidae: no se menciona hábito ni daño. Solo se nombra por encima, por su complejidad taxonómica para la práctica.",
                "Anthomyiidae: larvas espermófagas (Delia). Daño: se alimentan directamente de las semillas que están en el suelo.",
                "Tachinidae: larvas parasitoides, no depredadoras, de otros insectos, principalmente larvas de Lepidoptera, a las que detienen el desarrollo. No causan daño: son las moscas más importantes en el control biológico, por ejemplo del barrenador Diatraea en caña de azúcar en el Valle del Cauca.",
                "Sarcophagidae: sarcófagas, asociadas a tejido animal o materia en descomposición. No se menciona daño agrícola ni pecuario.",
                "Calliphoridae: necrófagas y saprófagas. En el material de clase no se menciona daño, ni miasis.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada familia de Calyptratae con su hábito.",
              pairs: [
                {
                  left: "Muscidae",
                  right: "Saprófaga: moscas caseras que rondan alimentos",
                },
                {
                  left: "Anthomyiidae",
                  right: "Espermófaga: semillas en el suelo (Delia)",
                },
                {
                  left: "Tachinidae",
                  right:
                    "Parasitoide de larvas de Lepidoptera; control biológico",
                },
                {
                  left: "Sarcophagidae",
                  right: "Sarcófaga: tejido animal o materia en descomposición",
                },
                { left: "Calliphoridae", right: "Necrófaga y saprófaga" },
              ],
              explanation:
                "Tachinidae es la familia benéfica, Anthomyiidae es la que daña semillas y las demás son saprófagas, sarcófagas o necrófagas.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué aclara el docente sobre los Tachinidae?",
              options: [
                "Son parasitoides, no depredadoras",
                "Son depredadoras de áfidos",
                "Son saprófagas",
                "Son hematófagas",
              ],
              answer: 0,
              explanation:
                "Sus larvas parasitan insectos, principalmente larvas de Lepidoptera, y detienen el desarrollo del hospedante.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué barrenador controlan los Tachinidae en la caña de azúcar del Valle del Cauca?",
              options: ["Diatraea", "Anastrepha", "Delia", "Liriomyza"],
              answer: 0,
              explanation:
                "Son las moscas más importantes en el control biológico.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 6. Importancia económica y hábitos alimentarios (agro), en tres módulos:
        //    plagas fitófagas, benéficos (MIP) y pecuarios y sanitarios.
        // 6a. Plagas fitófagas
        // ----------------------------------------------------------------
        {
          id: "fam-agro-plagas",
          title: "Agro · Plagas fitófagas",
          icon: "🌾",
          exercises: [
            // ------------------------------------------- Los tres grupos
            {
              type: "info",
              title: "Diptera en el agro: tres grandes grupos",
              bullets: [
                "Según su importancia económica y sus hábitos alimentarios, los dípteros se agrupan en tres grandes grupos.",
                "1. Fitófagos o plagas: carpófagos (Tephritidae, Lonchaeidae, Richardiidae), minadores (Agromyzidae), cecidógenos (Cecidomyiidae), espermófagos (Anthomyiidae) y barrenadores (Ulidiidae).",
                "2. Benéficos, en el manejo integrado de plagas (MIP): parasitoides (Tachinidae, Phoridae), depredadores (Syrphidae, Dolichopodidae, Chamaemyiidae) y polinizadores (Ceratopogonidae, Bibionidae, Syrphidae).",
                "3. Pecuarios o sanitarios: hematófagos (Tabanidae y Muscidae hematófagos), y causantes de miasis y vectores de enfermedades (Calliphoridae, Muscidae).",
              ],
            },
            {
              type: "multiple-choice",
              prompt: "¿En qué grupo del agro se ubican los Tachinidae?",
              options: [
                "Benéficos: son parasitoides en el manejo integrado de plagas",
                "Fitófagos o plagas",
                "Pecuarios o sanitarios",
                "No tienen importancia agrícola",
              ],
              answer: 0,
              explanation:
                "Los Tachinidae son los controladores biológicos por excelencia del orden Diptera.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su grupo en el agro.",
              pairs: [
                {
                  left: "Anthomyiidae",
                  right: "Fitófagos o plagas (espermófagos)",
                },
                { left: "Phoridae", right: "Benéficos (parasitoides)" },
                {
                  left: "Calliphoridae",
                  right: "Pecuarios o sanitarios (miasis)",
                },
              ],
              explanation:
                "Anthomyiidae daña semillas; Phoridae parasita hormigas arrieras; Calliphoridae causa miasis en el ganado.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada hábito de las plagas con las familias que lo tienen.",
              pairs: [
                {
                  left: "Carpófagos",
                  right: "Tephritidae, Lonchaeidae y Richardiidae",
                },
                { left: "Minadores", right: "Agromyzidae" },
                { left: "Cecidógenos", right: "Cecidomyiidae" },
                { left: "Espermófagos", right: "Anthomyiidae" },
                { left: "Barrenadores", right: "Ulidiidae" },
              ],
              explanation:
                "Carpófagos consumen frutos, minadores viven dentro de la hoja, cecidógenos inducen agallas, espermófagos comen semillas y barrenadores perforan mazorcas y tallos.",
            },
            // ------------------------------------- Tephritidae (moscas de la fruta)
            {
              type: "info",
              title: "Plagas: las verdaderas moscas de la fruta",
              bullets: [
                "Tephritidae: fitófagos carpófagos primarios y cormófagos. Las hembras tienen un oviscapto perforador con el que laceran la epidermis de frutos verdes o maduros e insertan los huevos.",
                "Las larvas acéfalas endófitas barrenan la pulpa y forman galerías húmedas llenas de heces (frass). Provocan maduración prematura, pudrición y caída del fruto. Son barreras cuarentenarias de exportación.",
                "Anastrepha spp.: el género más destructivo de la agricultura neotropical. A. curvicauda ataca la papaya y tiene un oviscapto largo y curvado; A. obliqua, el mango; A. striata, la guayaba; A. fraterculus, la guanábana y otros frutales; A. grandis, el melón y la badea; A. pallidipennis, las pasifloras. Algunas especies barrenan tallos de yuca.",
                "Ceratitis capitata: la mosca del Mediterráneo. Es una especie invasora, muy polífaga, que ataca muchos frutales comerciales.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué hace la hembra de un Tephritidae con su oviscapto perforador?",
              options: [
                "Lacera la epidermis de frutos verdes o maduros e inserta los huevos",
                "Succiona la savia del tallo",
                "Corta la piel del ganado",
                "Cava galerías en la madera",
              ],
              answer: 0,
              explanation:
                "Las larvas nacen dentro del fruto y barrenan la pulpa.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada especie de Anastrepha con el cultivo que ataca.",
              pairs: [
                { left: "Anastrepha curvicauda", right: "Papaya" },
                { left: "Anastrepha obliqua", right: "Mango" },
                { left: "Anastrepha striata", right: "Guayaba" },
                { left: "Anastrepha fraterculus", right: "Guanábana" },
                { left: "Anastrepha grandis", right: "Melón y badea" },
              ],
              explanation:
                "Anastrepha es el género más destructivo del trópico americano, y cada especie se asocia a uno o varios frutales.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué especie, conocida como mosca del Mediterráneo, es invasora y muy polífaga?",
              options: [
                "Ceratitis capitata",
                "Anastrepha curvicauda",
                "Delia sp.",
                "Dasiops sp.",
              ],
              answer: 0,
              explanation:
                "Ceratitis capitata ataca muchos frutales comerciales.",
            },
            // ---------------- Lonchaeidae, Richardiidae y Agromyzidae
            {
              type: "info",
              title: "Plagas: carpófagos y minadores",
              bullets: [
                "Lonchaeidae: carpófagos y antófagos oligófagos. Atacan botones florales y frutos en desarrollo. Dasiops spp.: botón floral y fruto de pasifloras (maracuyá, granadilla, gulupa). Neosilba spp. (N. batesi): barrena y pudre frutos tiernos de aguacate, que caen. Lonchaea spp.: barrenadores carpófagos y saprófagos secundarios.",
                "Richardiidae: carpófagos asociados a inflorescencias y frutos. Melanoloma viatrix: la mosca del fruto de la piña, cuyas larvas barrenan la pulpa.",
                "Agromyzidae: mesofilófagos endófitos (minadores de hojas), barrenadores de tallos, espermófagos y cecidógenos. La larva acéfala se alimenta del parénquima entre las dos epidermis y origina minaduras en serpentina, que reducen el área fotosintética y necrosan la lámina.",
                "Liriomyza spp.: minador foliar en papa («tostón de la papa»), tomate, uchuva, hortalizas y ornamentales. Melanagromyza spp.: barrenadores de tallos en papa y en leguminosas como el fríjol.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada género con su daño o su cultivo.",
              pairs: [
                {
                  left: "Dasiops",
                  right: "Botón floral y fruto de pasifloras",
                },
                { left: "Neosilba", right: "Frutos tiernos de aguacate" },
                { left: "Melanoloma viatrix", right: "Fruto de la piña" },
                {
                  left: "Liriomyza",
                  right: "Minador foliar en papa, tomate y uchuva",
                },
                {
                  left: "Melanagromyza",
                  right: "Barrenador de tallos en papa y fríjol",
                },
              ],
              explanation:
                "Dasiops, Neosilba y Melanoloma son carpófagos; Liriomyza mina las hojas y Melanagromyza barrena tallos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia tiene larvas que se alimentan del parénquima entre las dos epidermis y originan minaduras en serpentina?",
              options: [
                "Agromyzidae",
                "Tephritidae",
                "Anthomyiidae",
                "Tabanidae",
              ],
              answer: 0,
              explanation:
                "Las minaduras reducen el área fotosintética y necrosan la lámina de la hoja.",
            },
            // ------- Cecidomyiidae, Anthomyiidae, Ulidiidae, Ephydridae, Drosophilidae
            {
              type: "info",
              title: "Plagas: cecidógenos, espermófagos y otras familias",
              bullets: [
                "Cecidomyiidae: cecidófagos, inductores de agallas, antófagos y carpófagos. La larva provoca una reacción defensiva de hiperplasia e hipertrofia celular que deforma ovarios, botones y hojas.",
                "Bruggmanniella perseae: mosca del ovario del aguacate. Stenodiplosis sorghicola: mosca del ovario del sorgo; destruye las espiguillas e impide el llenado del grano. Prodiplosis longifila: polífaga en espárrago, ají, cebolla, fríjol, cucurbitáceas, alcachofa y caléndula. Prodiplosis sp.: brotes y flores de tomate de árbol y de tomate. Iatrophobia brasiliensis: agallas foliares en yuca.",
                "Anthomyiidae: espermófagos subterráneos y barrenadores de tallo en plántulas. Devoran el endospermo y el embrión de semillas recién sembradas e impiden su emergencia. Delia sp.: el «gusano de la semilla», plaga subterránea en gramíneas, maíz y leguminosas.",
                "Ulidiidae: mayoritariamente saprófagas, pero incluyen especies fitófagas que atacan mazorcas de maíz o frutos. Euxesta spp.: espigas y granos de maíz.",
                "Ephydridae: filófagos minadores en cultivos acuáticos o inundados (plaga del arroz) y algunas formas parásitas de ranas.",
                "Drosophilidae: saprófagos secundarios y oportunistas de fruta fermentada o sobremadura, rica en levaduras; antófagos como el «gusano de las flores de la curuba»; modelo universal de los estudios genéticos (Drosophila spp.).",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada especie de Cecidomyiidae con su daño.",
              pairs: [
                {
                  left: "Bruggmanniella perseae",
                  right: "Mosca del ovario del aguacate",
                },
                {
                  left: "Stenodiplosis sorghicola",
                  right: "Mosca del ovario del sorgo",
                },
                {
                  left: "Prodiplosis longifila",
                  right: "Polífaga en espárrago, ají, cebolla y fríjol",
                },
                {
                  left: "Iatrophobia brasiliensis",
                  right: "Agallas foliares en yuca",
                },
              ],
              explanation:
                "Todas son cecidógenas: inducen agallas o deformaciones por hiperplasia e hipertrofia celular.",
            },
            {
              type: "multiple-choice",
              prompt:
                "El «gusano de la semilla» devora el endospermo y el embrión bajo tierra e impide la emergencia de la planta. ¿Qué género es?",
              options: ["Delia", "Euxesta", "Liriomyza", "Anastrepha"],
              answer: 0,
              explanation:
                "Delia (Anthomyiidae) es espermófago subterráneo y ataca gramíneas, maíz y leguminosas.",
            },
            {
              type: "fill-blank",
              prompt:
                "El género ___ (Ulidiidae) ataca espigas y granos de maíz.",
              answer: "Euxesta",
              accepted: ["euxesta"],
              explanation:
                "Los Ulidiidae son mayoritariamente saprófagos, pero Euxesta es fitófago en el maíz.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 6b. Benéficos en el manejo integrado de plagas (MIP)
        // ----------------------------------------------------------------
        {
          id: "fam-agro-beneficos",
          title: "Agro · Benéficos (MIP)",
          icon: "🐞",
          exercises: [
            // ------------------------------- Benéficos: parasitoides y depredadores
            {
              type: "info",
              title: "Benéficos: parasitoides y depredadores",
              bullets: [
                "Tachinidae: los controladores biológicos por excelencia del orden. Sus larvas son endoparasitoides obligadas de orugas de Lepidoptera, Coleoptera y Hemiptera, y regulan de forma natural las poblaciones de barrenadores.",
                "Control del barrenador de la caña, Diatraea saccharalis (Crambidae): Billaea claripalpis (nativo; se introdujo además una raza peruana de ciclo más corto), Lydella minense (introducida desde Brasil), Jaynesleskia jaynesi (nativo) y Lixophaga diatraeae (introducida desde Cuba).",
                "Phoridae: hábitos mixtos (saprófagos y fitófagos). Son parasitoides específicos: las moscas decapitadoras de hormigas arrieras (Atta spp.), que se desarrollan dentro de la cápsula cefálica.",
                "Syrphidae: doble beneficio. Las larvas son depredadoras voraces de insectos de cuerpo blando (pulgones, trips y ácaros); los adultos imitan a abejas y avispas y polinizan al visitar flores en busca de néctar y polen.",
                "Dolichopodidae: depredadores en estado larval y adulto, en vegetación rastrera y ambientes húmedos. Condylostylus spp.: ácaros, áfidos, trips, pulgas de agua, larvas pequeñas de Lepidoptera y mosquitas.",
                "Asilidae: adultos depredadores generalistas de vuelo rápido, que cazan presas grandes (saltamontes, avispas, abejas, escarabajos y otros dípteros). Subfamilia clave: Leptogasterinae.",
                "Chamaemyiidae: depredadores de hemípteros plaga. Chironomidae: parasitoides asociados a caracoles y esponjas.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia es el controlador biológico por excelencia dentro del orden Diptera?",
              options: [
                "Tachinidae",
                "Tabanidae",
                "Calliphoridae",
                "Anthomyiidae",
              ],
              answer: 0,
              explanation:
                "Sus larvas son endoparasitoides obligadas de orugas y regulan los barrenadores.",
            },
            {
              type: "match",
              prompt:
                "Estos taquínidos controlan el barrenador de la caña, Diatraea saccharalis. Empareja cada especie con su origen.",
              pairs: [
                {
                  left: "Billaea claripalpis",
                  right: "Nativo, con una raza peruana de ciclo más corto",
                },
                {
                  left: "Lydella minense",
                  right: "Introducida desde Brasil",
                },
                { left: "Jaynesleskia jaynesi", right: "Nativo" },
                {
                  left: "Lixophaga diatraeae",
                  right: "Introducida desde Cuba",
                },
              ],
              explanation:
                "Se combinaron parasitoides nativos con otros introducidos de Brasil y Cuba para el control biológico.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿A quién parasitan las moscas decapitadoras de la familia Phoridae?",
              options: [
                "A las hormigas arrieras (Atta), dentro de la cápsula cefálica",
                "A las orugas del barrenador de la caña",
                "A los pulgones",
                "A los caracoles",
              ],
              answer: 0,
              explanation:
                "La larva se desarrolla dentro de la cabeza de la hormiga, y por eso se llaman decapitadoras.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia benéfica con su función.",
              pairs: [
                {
                  left: "Syrphidae",
                  right:
                    "Larvas depredadoras de pulgones y adultos polinizadores",
                },
                {
                  left: "Dolichopodidae",
                  right:
                    "Depredadores en estado larval y adulto, en ambientes húmedos",
                },
                {
                  left: "Asilidae",
                  right: "Adultos que cazan presas grandes al vuelo",
                },
                {
                  left: "Chamaemyiidae",
                  right: "Depredadores de hemípteros plaga",
                },
              ],
              explanation:
                "Estos depredadores ayudan a regular plagas como pulgones, trips, ácaros y hemípteros.",
            },
            // -------------------- Polinizadores y saprófagos de suelo
            {
              type: "info",
              title: "Benéficos: polinizadores y saprófagos del suelo",
              bullets: [
                "Ceratopogonidae: clave agronómica en los sistemas agroforestales tropicales. Forcipomyia sp. es el polinizador exclusivo y obligado de la flor de cacao: la flor es un tubo estrecho que impide la entrada de abejas grandes, y Forcipomyia entra y lleva el polen hasta el estilo. Sus larvas son saprófagas y dependen de la hojarasca húmeda del suelo.",
                "Bibionidae: larvas saprófagas edáficas, que procesan abonos, hojarasca y materia orgánica en descomposición en praderas y raíces de pastos. Los adultos son polinizadores especializados. Dilophus sp.: polinizador de la orquídea de vainilla.",
                "Sciaridae: larvas saprófagas y micófagas. Son plagas económicas de primer orden en la producción comercial de hongos comestibles y en viveros bajo invernadero.",
                "Tipulidae: larvas saprófagas descomponedoras en humedales y materia orgánica; ocasionalmente rizófagas de plántulas o de raíces de pastos cuando sus densidades son desproporcionadas.",
                "Stratiomyidae (moscas soldado): larvas saprófagas, eficientes para degradar residuos orgánicos y estiércol, que se aprovechan para producir proteína animal. Hermetia illucens, la mosca soldado negra, es ocasionalmente plaga secundaria en banano y causa miasis accidental en el ganado.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Por qué las abejas grandes no pueden polinizar la flor de cacao, y Forcipomyia sí?",
              options: [
                "La flor es un tubo estrecho: solo Forcipomyia entra y lleva el polen al estilo",
                "La flor se abre solo de noche, cuando las abejas no vuelan",
                "Las abejas no se alimentan de néctar",
                "La flor no necesita polinización",
              ],
              answer: 0,
              explanation:
                "Forcipomyia es el polinizador exclusivo y obligado del cacao.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué orquídea poliniza el bibiónido Dilophus?",
              options: ["La vainilla", "El cacao", "La piña", "El maíz"],
              answer: 0,
              explanation:
                "Los adultos de Bibionidae son polinizadores especializados, y Dilophus poliniza la vainilla.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia con su papel en el suelo o en el cultivo.",
              pairs: [
                {
                  left: "Sciaridae",
                  right:
                    "Plaga de primer orden en cultivos de hongos y viveros",
                },
                {
                  left: "Tipulidae",
                  right: "Larvas saprófagas, a veces rizófagas de plántulas",
                },
                {
                  left: "Stratiomyidae",
                  right:
                    "Larvas que degradan residuos y estiércol para producir proteína",
                },
                {
                  left: "Bibionidae",
                  right: "Larvas que procesan abonos y hojarasca en praderas",
                },
                {
                  left: "Ceratopogonidae",
                  right: "Larvas saprófagas de la hojarasca húmeda",
                },
              ],
              explanation:
                "Estas familias son saprófagas en el suelo, aunque Sciaridae también daña los cultivos de hongos.",
            },
          ],
        },
        // ----------------------------------------------------------------
        // 6c. Familias de impacto pecuario y sanitario
        // ----------------------------------------------------------------
        {
          id: "fam-agro-pecuarios",
          title: "Agro · Pecuarios y sanitarios",
          icon: "🐄",
          exercises: [
            // ------------------------------------ Pecuarios y sanitarios
            {
              type: "info",
              title: "Impacto pecuario y sanitario",
              bullets: [
                "Tabanidae: las hembras, con aparato bucal cortador-lameador, están obligadas a ingerir sangre de vertebrados para madurar sus posturas. Causan estrés calórico y anémico en bovinos y equinos, y son vectores mecánicos de patógenos pecuarios.",
                "Muscidae: saprófagos y coprófagos, vectores de disentería y cólera (Musca domestica); fitófagos secundarios («mosca menor de las frutas»); y hematófagos agresivos del ganado: Stomoxys calcitrans (mosca brava o de los establos) y Haematobia irritans (mosca del cuerno).",
                "Calliphoridae: larvas saprófagas y necrófagas. Causan miasis traumáticas («gusaneras») al perforar el tejido vivo de las heridas del ganado. Cochliomyia hominivorax produce miasis obligada en el ganado doméstico. También se citan Lucilia sp. y Phaenicia sp.",
                "Sarcophagidae: larvas saprófagas, coprófagas y necrófagas; algunas especies son parasitoides benéficos de larvas de Lepidoptera, Coleoptera y Orthoptera.",
                "Culicidae: zancudos hematófagos, vectores biológicos de enfermedades en hatos y comunidades rurales.",
                "Fanniidae: Fannia sp., moscas domésticas menores y saprófagas.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada especie con su importancia.",
              pairs: [
                {
                  left: "Musca domestica",
                  right: "Saprófaga y coprófaga: vector de disentería y cólera",
                },
                {
                  left: "Stomoxys calcitrans",
                  right: "Mosca brava o de los establos",
                },
                {
                  left: "Haematobia irritans",
                  right: "Mosca del cuerno",
                },
                {
                  left: "Cochliomyia hominivorax",
                  right: "Miasis obligada en el ganado doméstico",
                },
              ],
              explanation:
                "Las dos primeras de Muscidae son hematófagas del ganado; Cochliomyia (Calliphoridae) causa gusaneras.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Por qué las hembras de Tabanidae deben ingerir sangre de vertebrados?",
              options: [
                "Para madurar sus posturas",
                "Para alimentar a las larvas con la sangre",
                "Para poder volar",
                "Para polinizar las flores",
              ],
              answer: 0,
              explanation:
                "Además causan estrés calórico y anémico en bovinos y equinos, y transmiten patógenos de forma mecánica.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Las miasis traumáticas («gusaneras») en las heridas del ganado las causa, sobre todo, la familia:",
              options: [
                "Calliphoridae",
                "Syrphidae",
                "Tephritidae",
                "Bibionidae",
              ],
              answer: 0,
              explanation:
                "Las larvas de Calliphoridae perforan el tejido vivo, y Cochliomyia hominivorax produce miasis obligada.",
            },
            {
              type: "fill-blank",
              prompt:
                "Los Culicidae son zancudos hematófagos y vectores ___ de enfermedades en hatos y comunidades rurales.",
              answer: "biológicos",
              accepted: ["biológicos", "biologicos"],
              explanation:
                "Un vector biológico transmite patógenos que se desarrollan o se multiplican dentro de él.",
            },
          ],
        },
      ],
    },
    // =========================================================================
    // HETEROPTERA
    // Fuente: Presentación_Hemiptera.pdf y clase del 17 de noviembre de 2026.
    // Una lección de identificación: ordenar los caracteres hasta cada familia.
    // =========================================================================
    {
      id: "heteroptera",
      title: "Heteroptera",
      lessons: [
        {
          id: "het-identificacion",
          title: "Identificación",
          icon: "🔎",
          exercises: [
            {
              type: "info",
              title: "Heteroptera: caracteres que unen al suborden",
              bullets: [
                "Según la presentación Hemiptera y la clase del 17 de noviembre de 2026, todo el suborden Heteroptera comparte unos caracteres basales.",
                "Alas anteriores tipo hemiélitro: base coriácea dividida en clavo y corio, con el ápice membranoso, y un mecanismo de acople alar.",
                "Aparato bucal picador-chupador de 3 o 4 artejos, originado anteriormente, y puente hipostomal («gula») entre el foramen occipital y las piezas bucales.",
                "Escutelo evidente y glándulas mefíticas, que producen malos olores y se abren en la mesopleura.",
                "Antenas de 3 a 5 artejos en los terrestres y ocultas en los acuáticos.",
                "Desarrollo hemimetábolo: huevo, instares ninfales sin alas desarrolladas y adulto.",
              ],
            },
            {
              type: "info",
              title: "Los cuatro grupos de Heteroptera",
              bullets: [
                "1. Pentatomomorpha: sin arolio en el pretarso y con tricobotrias abdominales. Fórmula 5–4: Cydnidae, Thyreocoridae, Scutelleridae y Pentatomidae. Fórmula 4–4: Lygaeoidea (Blissidae, Geocoridae, Lygaeidae), Pyrrhocoroidea (Pyrrhocoridae, Largidae) y Coreoidea (Coreidae, Alydidae).",
                "2. Cimicomorpha: sin arolio, con el segundo antenómero más largo y el artejo apical más fino. Fórmula 4–4 y familias con estructuras especiales: Miridae, Tingidae, Anthocoridae, Nabidae y Cimicidae. Fórmula 4–3: Reduviidae.",
                "3. Acuáticos y semiacuáticos: Nepomorpha (Corixidae, Notonectidae, Belostomatidae, Gelastocoridae, Naucoridae, Nepidae), Gerromorpha (Gerridae, Veliidae, Macroveliidae con Macrovelia horni) y Leptopodomorpha (Saldidae, Leptopodidae).",
                "4. Hojarasca y otros linajes: Dipsocoromorpha (Ceratocombidae, Dipsocoridae, Schizopteridae) y Enicocephalomorpha (Enicocephalidae).",
              ],
            },
            {
              type: "info",
              title: "Cómo se identifica una familia de Heteroptera",
              bullets: [
                "Se avanza de lo más general a lo más específico: suborden, infraorden, fórmula, superfamilia y familia.",
                "La fórmula cuenta los segmentos de la antena y de la probóscide: 5–4, 4–4 o 4–3.",
                "En Pentatomomorpha con fórmula 4–4, primero se cuentan las venas de la membrana alar y luego se revisa si hay ocelos.",
                "En Cimicomorpha se buscan estructuras especiales: el cúneo, la esculturación reticulada, las alas vestigiales o la probóscide de 3 segmentos.",
                "Cada pregunta pide ordenar esos caracteres, del primero al último, hasta llegar a una familia o a un infraorden.",
              ],
            },
            {
              image: {
                src: "./images/Thyreocoridae.png",
                alt: "Fotografía de la familia Thyreocoridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Thyreocoridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 5–4: antena de 5 y probóscide de 4 segmentos",
                "Escutelo muy grande, que cubre casi todo el abdomen y las alas",
                "Cuerpo aplanado, negro brillante u opaco, sin espinas tibiales fuertes y menor de 5 a 6 mm: Thyreocoridae",
              ],
              explanation:
                "El escutelo muy grande lo comparte con Scutelleridae. Thyreocoridae se separa por ser diminuta, aplanada y de color negro, sin espinas tibiales fuertes.",
            },
            {
              image: {
                src: "./images/Cydnidae.jpg",
                alt: "Fotografía de la familia Cydnidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cydnidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 5–4: antena de 5 y probóscide de 4 segmentos",
                "Escutelo triangular que llega hasta la base de la membrana alar",
                "Coloración oscura y patas con tibias muy espinosas: Cydnidae (fitófago, rizófago)",
              ],
              explanation:
                "Con la fórmula 5–4, el escutelo triangular que llega hasta la base de la membrana orienta hacia Cydnidae. Se confirma por la coloración oscura y las tibias muy espinosas, parecidas a las de una cucaracha. Cyrtomenus bergi es plaga subterránea en raíces de yuca y espárragos.",
            },
            {
              image: {
                src: "./images/Scutelleridae.jpg",
                alt: "Fotografía de la familia Scutelleridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Scutelleridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 5–4: antena de 5 y probóscide de 4 segmentos",
                "Escutelo muy grande, que cubre casi todo el abdomen y las alas",
                "Colores variados y manchas, cuerpo distendido y tamaño de 10 mm o más: Scutelleridae",
              ],
              explanation:
                "Comparte con Thyreocoridae el escutelo muy grande. Scutelleridae se separa por sus colores variados y manchas, su cuerpo distendido («gordito») y su tamaño de 1 cm o más.",
            },
            {
              image: {
                src: "./images/Pentatomidae.jpg",
                alt: "Fotografía de la familia Pentatomidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Pentatomidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 5–4: antena de 5 y probóscide de 4 segmentos",
                "Escutelo triangular mediano, que no recubre todo el abdomen: Pentatomidae (depredador o fitófago)",
              ],
              explanation:
                "El escutelo triangular mediano, que no cubre todo el abdomen, caracteriza a Pentatomidae. La familia reúne hábitos opuestos: fitófagos plaga de cacao y frutales (Antiteuchus tripterus, A. nigricans y A. mixtus) y la subfamilia depredadora Asopinae.",
            },
            {
              image: {
                src: "./images/Blissidae.jpg",
                alt: "Fotografía de la familia Blissidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Blissidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Pocas venas en la membrana, de 4 a 5: Lygaeoidea",
                "Alas cortas que no cubren todo el abdomen y tamaño pequeño, de unos 5 mm: Blissidae (fitófago)",
              ],
              explanation:
                "Con la fórmula 4–4 se cuentan las venas de la membrana: pocas (4 a 5) indican Lygaeoidea. Blissidae tiene las alas cortas y es pequeña. Blissus leucopterus es plaga de pastos, sorgo, maíz y arroz.",
            },
            {
              image: {
                src: "./images/Geocoridae.png",
                alt: "Fotografía de la familia Geocoridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Geocoridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Pocas venas en la membrana, de 4 a 5: Lygaeoidea",
                "Cuerpo distendido, pequeño y con ojos pedunculados sobresalientes: Geocoridae (depredador)",
              ],
              explanation:
                "Dentro de Lygaeoidea, los ojos pedunculados que sobresalen identifican a Geocoridae. Es depredadora (Geocoris spp.).",
            },
            {
              image: {
                src: "./images/Lygaeidae.png",
                alt: "Fotografía de la familia Lygaeidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Lygaeidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Pocas venas en la membrana, de 4 a 5: Lygaeoidea",
                "Alas completas y ojos no pedunculados, por descarte",
                "Cuerpo robusto de unos 1,5 a 2 cm: Lygaeidae (fitófago)",
              ],
              explanation:
                "Lygaeidae se reconoce por descarte, con alas completas y ojos no pedunculados, y por su cuerpo robusto y mayor.",
            },
            {
              type: "info",
              title: "Coreidae frente a Alydidae",
              bullets: [
                "Coreidae es Pentatomomorpha (sin arolio, con tricobotrias abdominales y primer artejo antenal largo y/o igual o más grueso que el 2° y el 3°), con fórmula 4–4.",
                "Coreoidea se separa de Lygaeoidea (4 a 5 venas) porque la membrana del hemiélitro tiene 8 o más venas, de aspecto similar a huellas dactilares, y de Pyrrhocoroidea porque tiene ocelos presentes.",
                "Proporción cabeza y cuerpo: en Coreidae la cabeza es mucho más pequeña que el cuerpo; en Alydidae es grande y casi del mismo ancho.",
                "Volumen: Coreidae tiene el cuerpo más distendido; Alydidae lo tiene muy deprimido (aplanado).",
                "Perfil lateral: Coreidae tiene un declive pronunciado desde el escutelo hacia el pronoto y la cabeza (en clase, un «rodadero»); Alydidae tiene el perfil recto y aplanado.",
                "Patas: Coreidae suele tener expansiones foliáceas («patas oleadas»); Alydidae tiene patas largas y delgadas, sin ellas.",
                "Importancia agrícola: Coreidae ataca con fuerza la granadilla, y Alydidae se asocia al arroz. La especie citada es Anisosceles gradadia (escrita Anisosseles gradadia en la lámina), que se alimenta del fruto de la granadilla (fitófago carpófago).",
              ],
            },
            {
              images: [
                {
                  src: "./images/Coreidae.png",
                  alt: "Fotografía 1 de 2 de la familia Coreidae.",
                },
                {
                  src: "./images/Coreidae2.png",
                  alt: "Fotografía 2 de 2 de la familia Coreidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Coreidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "8 o más venas en la membrana, tipo huella dactilar: se revisan los ocelos",
                "Ocelos presentes: Coreoidea",
                "Cabeza mucho más pequeña que el cuerpo, que es distendido",
                "Declive pronunciado («rodadero») hacia la cabeza y patas con expansiones foliáceas: Coreidae (fitófago, carpófago)",
              ],
              explanation:
                "Con 8 o más venas y ocelos presentes se llega a Coreoidea. Coreidae tiene la cabeza mucho más pequeña que el cuerpo, que es distendido, con un declive pronunciado desde el escutelo hacia el pronoto y la cabeza (un «rodadero») y con frecuencia patas «oleadas». Ataca con fuerza la granadilla: Anisosceles gradadia se alimenta de su fruto.",
            },
            {
              image: {
                src: "./images/Alydidae.png",
                alt: "Fotografía de la familia Alydidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Alydidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "8 o más venas en la membrana, tipo huella dactilar: se revisan los ocelos",
                "Ocelos presentes: Coreoidea",
                "Cabeza del mismo ancho que el cuerpo, que es muy aplanado",
                "Perfil recto, sin declive, y patas largas y delgadas sin expansiones foliáceas: Alydidae (fitófago)",
              ],
              explanation:
                "Dentro de Coreoidea, Alydidae tiene la cabeza casi del ancho del cuerpo, que es muy deprimido, de perfil recto y con patas largas y delgadas, sin expansiones foliáceas. Se asocia al arroz (Leptocorisa spp.), a diferencia de Coreidae, que ataca la granadilla.",
            },
            {
              images: [
                {
                  src: "./images/Pyrrhocoridae.png",
                  alt: "Fotografía 1 de 2 de la familia Pyrrhocoridae.",
                },
                {
                  src: "./images/Pyrrhocoridae1.png",
                  alt: "Fotografía 2 de 2 de la familia Pyrrhocoridae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Pyrrhocoridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Más de 8 venas en la membrana: se revisan los ocelos",
                "Ocelos ausentes: Pyrrhocoroidea",
                "Cuerpo aplanado, ojos normales, pronoto con borde lateral marcado y sexto esterno abdominal visible: Pyrrhocoridae (fitófago)",
              ],
              explanation:
                "Primero se cuentan las venas de la membrana y luego se revisan los ocelos: ausentes indican Pyrrhocoroidea. Pyrrhocoridae suele tener una banda blanca tipo collar. Incluye al manchador del algodón (Dysdercus spp.).",
            },
            {
              image: {
                src: "./images/Largidae.png",
                alt: "Fotografía de la familia Largidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Largidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio en el pretarso y con tricobotrias abdominales: Pentatomomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Más de 8 venas en la membrana: se revisan los ocelos",
                "Ocelos ausentes: Pyrrhocoroidea",
                "Cuerpo robusto y distendido, ojos protuberantes y pronoto redondeado sin borde lateral: Largidae",
              ],
              explanation:
                "Como Pyrrhocoridae, no tiene ocelos. Se separa por su cuerpo robusto, los ojos protuberantes y el pronoto sin borde lateral. Las hembras tienen una abertura en la base del sexto urosternito.",
            },
            {
              image: {
                src: "./images/Miridae.png",
                alt: "Fotografía de la familia Miridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Miridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio, segundo antenómero más largo y artejo apical más fino: Cimicomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Muesca cuneal en el ala anterior, que delimita un cúneo",
                "1 o 2 celdas cerradas en la membrana y ocelos ausentes: Miridae (fitófago)",
              ],
              explanation:
                "El cúneo marcado por la muesca cuneal es inequívoco de Miridae. Los ocelos solo están presentes en la subfamilia Isometopinae. Monalonion spp. ataca las mazorcas de cacao, y Collaria spp. es plaga de pastos.",
            },
            {
              image: {
                src: "./images/Anthocoridae.png",
                alt: "Fotografía de la familia Anthocoridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Anthocoridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio, segundo antenómero más largo y artejo apical más fino: Cimicomorpha",
                "Cúneo presente",
                "Labio de 3 segmentos, ocelos presentes y sin celdas en la membrana: Anthocoridae (depredador)",
              ],
              explanation:
                "Anthocoridae también tiene cúneo, pero se separa de Miridae porque su labio tiene 3 segmentos, tiene ocelos y no tiene celdas en la membrana. Orius sp. es una chinche depredadora pequeña.",
            },
            {
              image: {
                src: "./images/Nabidae.png",
                alt: "Fotografía de la familia Nabidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Nabidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio, segundo antenómero más largo y artejo apical más fino: Cimicomorpha",
                "Chinche depredadora clave en el control biológico, como Nabis sp.: Nabidae (depredador)",
              ],
              explanation:
                "El material del curso no da caracteres morfológicos propios de Nabidae. Solo destaca su hábito depredador: Nabis sp. regula de forma natural a Collaria spp. en las pasturas.",
            },
            {
              image: {
                src: "./images/Tingidae.png",
                alt: "Fotografía de la familia Tingidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tingidae (chinches de encaje), del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio, segundo antenómero más largo y artejo apical más fino: Cimicomorpha",
                "Fórmula 4–4: antena de 4 y probóscide de 4 segmentos",
                "Esculturación reticulada, con aspecto de encaje, en pronoto, cabeza y hemiélitros: Tingidae (fitófago polífago)",
              ],
              explanation:
                "La esculturación reticulada, como un encaje, identifica a Tingidae. Dejan circulitos negros de excremento, parte de su fenotipo extendido. Incluye Corythucha gossypii, Leptopharsa gibbicarina (palma), Dyctila monotropidia (nogal cafetero) y Gargaphia spp. (Fabaceae).",
            },
            {
              images: [
                {
                  src: "./images/Reduviidae.png",
                  alt: "Fotografía 1 de 2 de la familia Reduviidae.",
                },
                {
                  src: "./images/Reduviidae2.jpg",
                  alt: "Fotografía 2 de 2 de la familia Reduviidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Reduviidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio, segundo antenómero más largo y artejo apical más fino: Cimicomorpha",
                "Fórmula 4–3: antena de 4 y probóscide de 3 segmentos",
                "Cabeza en forma de diamante, separada del pronoto por una constricción estrecha",
                "Prosterno con sulco: Reduviidae (depredador o hematófago)",
              ],
              explanation:
                "La fórmula 4–3 (probóscide de solo 3 segmentos) orienta hacia Reduviidae. Se confirma por la cabeza en diamante con su «cuellito» y el sulco prosternal. Incluye depredadores benéficos (Zelus spp.) y hematófagos que transmiten Trypanosoma, causante del mal de Chagas (Rhodnius prolixus y Triatoma spp.).",
            },
            {
              image: {
                src: "./images/Cimicidae.png",
                alt: "Fotografía de la familia Cimicidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cimicidae (chinche de la cama), del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Sin arolio, segundo antenómero más largo y artejo apical más fino: Cimicomorpha",
                "Ectoparásito hematófago, de importancia médica y urbana",
                "Alas vestigiales, como la chinche de la cama (Cimex lectularius): Cimicidae (ectoparásito hematófago)",
              ],
              explanation:
                "Cimicidae es ectoparásita hematófaga de alas vestigiales. Su representante es la chinche de la cama, Cimex lectularius.",
            },
            {
              image: {
                src: "./images/Leptopodomorpha.png",
                alt: "Fotografía del infraorden Leptopodomorpha.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Leptopodomorpha (Saldidae y Leptopodidae), del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Chinches de zonas húmedas y riberas",
                "Corredoras y de hábito depredador: Leptopodomorpha",
              ],
              explanation:
                "Leptopodomorpha reúne chinches corredoras y depredadoras de zonas húmedas y riberas: Saldidae y Leptopodidae. El material del curso no da caracteres para separar las dos familias.",
            },
            {
              image: {
                src: "./images/Dipsocoromorpha.png",
                alt: "Fotografía del infraorden Dipsocoromorpha.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Dipsocoromorpha (Ceratocombidae, Dipsocoridae y Schizopteridae), del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Chinches de hojarasca y de tamaño diminuto, de 1,5 a 2,5 mm",
                "Antena larga en forma de látigo, con vellosidades largas: Dipsocoromorpha",
              ],
              explanation:
                "Las Dipsocoromorpha son diminutas y se reconocen por la antena larga en forma de látigo con vellosidades largas. Comprenden Ceratocombidae, Dipsocoridae y Schizopteridae.",
            },
            {
              image: {
                src: "./images/Notonectidae.png",
                alt: "Fotografía de la familia Notonectidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Notonectidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Antenas cortas y ocultas detrás de los ojos, patas medias y posteriores nadadoras: Nepomorpha",
                "Tamaño mayor que Corixidae y nada de espaldas",
                "Notum claro y esternón oscuro: Notonectidae (depredador)",
              ],
              explanation:
                "Notonectidae es más grande que Corixidae y nada de espaldas. Su notum es claro y su esternón oscuro, al contrario de Corixidae.",
            },
            {
              image: {
                src: "./images/Corixidae.jpg",
                alt: "Fotografía de la familia Corixidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Corixidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Antenas cortas y ocultas detrás de los ojos, patas medias y posteriores nadadoras: Nepomorpha",
                "Tamaño más pequeño que Notonectidae",
                "Patas anteriores en forma de cuchara, notum oscuro y esternón claro: Corixidae (depredador)",
              ],
              explanation:
                "Corixidae y Notonectidae son Nepomorpha. Corixidae es más pequeña y tiene las patas anteriores en forma de cuchara, el notum oscuro y el esternón claro.",
            },
            {
              image: {
                src: "./images/Nepidae.png",
                alt: "Fotografía de la familia Nepidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Nepidae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Antenas cortas y ocultas detrás de los ojos, patas medias y posteriores nadadoras: Nepomorpha",
                "Sifón respiratorio caudal: Nepidae (depredador)",
              ],
              explanation:
                "Dentro de Nepomorpha, el sifón respiratorio caudal identifica a Nepidae. Naucoridae, que comparte los caracteres generales del infraorden, no lo tiene en la lámina de la presentación.",
            },
            {
              image: {
                src: "./images/Belostomatidae.png",
                alt: "Fotografía de la familia Belostomatidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Belostomatidae (cucarachas de agua), del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Antenas cortas y ocultas detrás de los ojos, patas medias y posteriores nadadoras: Nepomorpha",
                "Cucarachas de agua de 10 a 15 cm, que capturan vertebrados pequeños",
                "Cargan los huevos sobre el dorso: Belostomatidae (depredador, incluso de alevinos)",
              ],
              explanation:
                "Belostomatidae son las «cucarachas de agua», de 10 a 15 cm. Capturan vertebrados pequeños y cargan los huevos sobre el dorso.",
            },
            {
              image: {
                src: "./images/Gelastocoridae.jpg",
                alt: "Fotografía de la familia Gelastocoridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Gelastocoridae, del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Antenas cortas y ocultas detrás de los ojos, patas medias y posteriores nadadoras: Nepomorpha",
                "Aspecto de rana, saltadoras y con ojos muy protuberantes: Gelastocoridae (depredador)",
              ],
              explanation:
                "Gelastocoridae se reconoce por su aspecto de rana, su salto y sus ojos muy protuberantes.",
            },
            {
              image: {
                src: "./images/Gerridae.png",
                alt: "Fotografía de la familia Gerridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Gerridae (patinadores), del primero al último.",
              items: [
                "Hemiélitros, pico picador-chupador y puente hipostomal: Heteroptera",
                "Pretarso con arolio ventral y dorsal, que se desplaza sobre el agua por la tensión superficial: Gerromorpha",
                "Patinadores de patas largas: Gerridae (depredador)",
              ],
              explanation:
                "Gerromorpha se reconoce por el arolio ventral y dorsal y por desplazarse sobre el agua. Los Gerridae son los patinadores de patas largas. Veliidae y Macroveliidae también pertenecen al grupo.",
            },
          ],
        },
        {
          id: "het-foto",
          title: "Reconocimiento por foto",
          icon: "📷",
          shuffle: true,
          exercises: [
            {
              type: "info",
              title: "Reconocimiento por foto",
              bullets: [
                "Verás la foto de un insecto del grupo Heteroptera. Escribe el nombre de su familia (o infraorden, según la foto).",
                "Al responder, verás un breve resumen de sus caracteres diagnósticos.",
                "Si la foto trae dos imágenes, ambas son del mismo grupo.",
              ],
            },
            {
              image: {
                src: "./images/Thyreocoridae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Thyreocoridae",
              accepted: ["Thyreocoridae"],
              explanation:
                "Es Thyreocoridae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 5–4 (antena de 5 y probóscide de 4 segmentos); escutelo muy grande, que cubre casi todo el abdomen y las alas; cuerpo aplanado, negro brillante u opaco, sin espinas tibiales fuertes y menor de 5 a 6 mm.",
            },
            {
              image: {
                src: "./images/Cydnidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Cydnidae",
              accepted: ["Cydnidae"],
              explanation:
                "Es Cydnidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 5–4 (antena de 5 y probóscide de 4 segmentos); escutelo triangular que llega hasta la base de la membrana alar; coloración oscura y patas con tibias muy espinosas.",
            },
            {
              image: {
                src: "./images/Scutelleridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Scutelleridae",
              accepted: ["Scutelleridae"],
              explanation:
                "Es Scutelleridae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 5–4 (antena de 5 y probóscide de 4 segmentos); escutelo muy grande, que cubre casi todo el abdomen y las alas; colores variados y manchas, cuerpo distendido y tamaño de 10 mm o más.",
            },
            {
              image: {
                src: "./images/Pentatomidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Pentatomidae",
              accepted: ["Pentatomidae"],
              explanation:
                "Es Pentatomidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 5–4 (antena de 5 y probóscide de 4 segmentos); escutelo triangular mediano, que no recubre todo el abdomen.",
            },
            {
              image: {
                src: "./images/Blissidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Blissidae",
              accepted: ["Blissidae"],
              explanation:
                "Es Blissidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); pocas venas en la membrana, de 4 a 5 (Lygaeoidea); alas cortas que no cubren todo el abdomen y tamaño pequeño, de unos 5 mm.",
            },
            {
              image: {
                src: "./images/Geocoridae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Geocoridae",
              accepted: ["Geocoridae"],
              explanation:
                "Es Geocoridae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); pocas venas en la membrana, de 4 a 5 (Lygaeoidea); cuerpo distendido, pequeño y con ojos pedunculados sobresalientes.",
            },
            {
              image: {
                src: "./images/Lygaeidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Lygaeidae",
              accepted: ["Lygaeidae"],
              explanation:
                "Es Lygaeidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); pocas venas en la membrana, de 4 a 5 (Lygaeoidea); alas completas y ojos no pedunculados, por descarte; cuerpo robusto de unos 1,5 a 2 cm.",
            },
            {
              images: [
                {
                  src: "./images/Coreidae.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Coreidae2.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Coreidae",
              accepted: ["Coreidae"],
              explanation:
                "Es Coreidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); 8 o más venas en la membrana, tipo huella dactilar; ocelos presentes (Coreoidea); cabeza mucho más pequeña que el cuerpo, que es distendido; declive pronunciado («rodadero») hacia la cabeza y patas con expansiones foliáceas.",
            },
            {
              image: {
                src: "./images/Alydidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Alydidae",
              accepted: ["Alydidae"],
              explanation:
                "Es Alydidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); 8 o más venas en la membrana, tipo huella dactilar; ocelos presentes (Coreoidea); cabeza del mismo ancho que el cuerpo, que es muy aplanado; perfil recto, sin declive, y patas largas y delgadas sin expansiones foliáceas.",
            },
            {
              images: [
                {
                  src: "./images/Pyrrhocoridae.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Pyrrhocoridae1.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Pyrrhocoridae",
              accepted: ["Pyrrhocoridae"],
              explanation:
                "Es Pyrrhocoridae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); más de 8 venas en la membrana; ocelos ausentes (Pyrrhocoroidea); cuerpo aplanado, ojos normales, pronoto con borde lateral marcado y sexto esterno abdominal visible.",
            },
            {
              image: {
                src: "./images/Largidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Largidae",
              accepted: ["Largidae"],
              explanation:
                "Es Largidae. Grupo: Heteroptera, Pentatomomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); más de 8 venas en la membrana; ocelos ausentes (Pyrrhocoroidea); cuerpo robusto y distendido, ojos protuberantes y pronoto redondeado sin borde lateral.",
            },
            {
              image: {
                src: "./images/Miridae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Miridae",
              accepted: ["Miridae"],
              explanation:
                "Es Miridae. Grupo: Heteroptera, Cimicomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); muesca cuneal en el ala anterior, que delimita un cúneo; 1 o 2 celdas cerradas en la membrana y ocelos ausentes.",
            },
            {
              image: {
                src: "./images/Anthocoridae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Anthocoridae",
              accepted: ["Anthocoridae"],
              explanation:
                "Es Anthocoridae. Grupo: Heteroptera, Cimicomorpha. Caracteres diagnósticos: cúneo presente; labio de 3 segmentos, ocelos presentes y sin celdas en la membrana.",
            },
            {
              image: {
                src: "./images/Nabidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Nabidae",
              accepted: ["Nabidae"],
              explanation:
                "Es Nabidae. Grupo: Heteroptera, Cimicomorpha. Caracteres diagnósticos: chinche depredadora clave en el control biológico, como Nabis sp..",
            },
            {
              image: {
                src: "./images/Tingidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Tingidae",
              accepted: ["Tingidae"],
              explanation:
                "Es Tingidae. Grupo: Heteroptera, Cimicomorpha. Caracteres diagnósticos: fórmula 4–4 (antena de 4 y probóscide de 4 segmentos); esculturación reticulada, con aspecto de encaje, en pronoto, cabeza y hemiélitros.",
            },
            {
              images: [
                {
                  src: "./images/Reduviidae.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Reduviidae2.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Reduviidae",
              accepted: ["Reduviidae"],
              explanation:
                "Es Reduviidae. Grupo: Heteroptera, Cimicomorpha. Caracteres diagnósticos: fórmula 4–3 (antena de 4 y probóscide de 3 segmentos); cabeza en forma de diamante, separada del pronoto por una constricción estrecha; prosterno con sulco.",
            },
            {
              image: {
                src: "./images/Cimicidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Cimicidae",
              accepted: ["Cimicidae"],
              explanation:
                "Es Cimicidae. Grupo: Heteroptera, Cimicomorpha. Caracteres diagnósticos: ectoparásito hematófago, de importancia médica y urbana; alas vestigiales, como la chinche de la cama (Cimex lectularius).",
            },
            {
              image: {
                src: "./images/Leptopodomorpha.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué infraorden de Heteroptera pertenece este insecto? Escribe su nombre.",
              answer: "Leptopodomorpha",
              accepted: ["Leptopodomorpha"],
              explanation:
                "Es Leptopodomorpha. Grupo: Heteroptera. Caracteres diagnósticos: chinches de zonas húmedas y riberas; corredoras y de hábito depredador.",
            },
            {
              image: {
                src: "./images/Dipsocoromorpha.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué infraorden de Heteroptera pertenece este insecto? Escribe su nombre.",
              answer: "Dipsocoromorpha",
              accepted: ["Dipsocoromorpha"],
              explanation:
                "Es Dipsocoromorpha. Grupo: Heteroptera. Caracteres diagnósticos: chinches de hojarasca y de tamaño diminuto, de 1,5 a 2,5 mm; antena larga en forma de látigo, con vellosidades largas.",
            },
            {
              image: {
                src: "./images/Notonectidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Notonectidae",
              accepted: ["Notonectidae"],
              explanation:
                "Es Notonectidae. Grupo: Heteroptera, Nepomorpha. Caracteres diagnósticos: tamaño mayor que Corixidae y nada de espaldas; notum claro y esternón oscuro.",
            },
            {
              image: {
                src: "./images/Corixidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Corixidae",
              accepted: ["Corixidae"],
              explanation:
                "Es Corixidae. Grupo: Heteroptera, Nepomorpha. Caracteres diagnósticos: tamaño más pequeño que Notonectidae; patas anteriores en forma de cuchara, notum oscuro y esternón claro.",
            },
            {
              image: {
                src: "./images/Nepidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Nepidae",
              accepted: ["Nepidae"],
              explanation:
                "Es Nepidae. Grupo: Heteroptera, Nepomorpha. Caracteres diagnósticos: sifón respiratorio caudal.",
            },
            {
              image: {
                src: "./images/Belostomatidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Belostomatidae",
              accepted: ["Belostomatidae"],
              explanation:
                "Es Belostomatidae. Grupo: Heteroptera, Nepomorpha. Caracteres diagnósticos: cucarachas de agua de 10 a 15 cm, que capturan vertebrados pequeños; cargan los huevos sobre el dorso.",
            },
            {
              image: {
                src: "./images/Gelastocoridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Gelastocoridae",
              accepted: ["Gelastocoridae"],
              explanation:
                "Es Gelastocoridae. Grupo: Heteroptera, Nepomorpha. Caracteres diagnósticos: aspecto de rana, saltadoras y con ojos muy protuberantes.",
            },
            {
              image: {
                src: "./images/Gerridae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Heteroptera es este insecto? Escribe su nombre.",
              answer: "Gerridae",
              accepted: ["Gerridae"],
              explanation:
                "Es Gerridae. Grupo: Heteroptera, Gerromorpha. Caracteres diagnósticos: patinadores de patas largas.",
            },
          ],
        },
        {
          id: "het-habitos",
          title: "Hábitos y daño",
          icon: "🌿",
          exercises: [
            {
              type: "info",
              title: "Pentatomomorpha: hábito y daño (1 de 2)",
              bullets: [
                "Cydnidae: fitófago y rizófago (Cyrtomenus bergi). Ataca espárragos y la raíz de la yuca. No se describe otra lesión mecánica.",
                "Thyreocoridae: las fuentes no mencionan su hábito, ni daño ni cultivo asociado.",
                "Scutelleridae: las fuentes no mencionan su hábito, ni daño ni cultivo asociado.",
                "Pentatomidae: hábito mixto. La subfamilia Asopinae es depredadora: pica a otro insecto con su aparato bucal y succiona su contenido interno. Antiteuchus tripterus, A. nigricans y A. mixtus son fitófagos, registrados en cacao y diversos frutales.",
                "Blissidae: fitófago (Blissus leucopterus). Es plaga de pastos, sorgo, maíz y arroz.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su hábito o su daño.",
              pairs: [
                {
                  left: "Cydnidae",
                  right: "Fitófago rizófago: espárragos y raíz de la yuca",
                },
                {
                  left: "Pentatomidae",
                  right: "Mixto: Asopinae depredadora y Antiteuchus fitófago",
                },
                {
                  left: "Blissidae",
                  right: "Fitófago: plaga de pastos, sorgo, maíz y arroz",
                },
                {
                  left: "Thyreocoridae",
                  right: "Las fuentes no mencionan hábito ni daño",
                },
              ],
              explanation:
                "Cydnidae ataca raíces, Pentatomidae reúne depredadores y fitófagos, y Blissidae es plaga de gramíneas. De Thyreocoridae solo se comparan caracteres morfológicos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué hace la subfamilia Asopinae (Pentatomidae) con su aparato bucal?",
              options: [
                "Pica a otro insecto y succiona su contenido interno",
                "Perfora el fruto de la granadilla",
                "Succiona la savia de las raíces de yuca",
                "Succiona sangre de vertebrados",
              ],
              answer: 0,
              explanation:
                "Asopinae es depredadora, a diferencia de los Antiteuchus de la misma familia, que son fitófagos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué cultivos ataca Cyrtomenus bergi, el Cydnidae rizófago?",
              options: [
                "Espárragos y la raíz de la yuca",
                "Algodón y sorgo",
                "Cacao y frutales",
                "Arroz y pastos",
              ],
              answer: 0,
              explanation:
                "Cyrtomenus bergi es una plaga subterránea que ataca las raíces de espárragos y yuca.",
            },
            {
              type: "info",
              title: "Pentatomomorpha: hábito y daño (2 de 2)",
              bullets: [
                "Geocoridae: depredador (Geocoris spp.). Actúa como enemigo natural en campo y no causa daño.",
                "Lygaeidae: fitófago, según la clase. Es importante en la agricultura, sin cultivo ni daño especificados.",
                "Coreidae: fitófago y carpófago. Anisosceles gradadia se alimenta del fruto de la granadilla.",
                "Alydidae: fitófago (Leptocorisa spp.). Se alimenta de arroz; no se describe el tipo de daño.",
                "Pyrrhocoridae: fitófago (Dysdercus spp.). Ataca el algodón, por lo que se les llama «manchadores de fibra del algodonero».",
                "Largidae: las fuentes no mencionan hábito, daño ni cultivo asociado.",
              ],
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué hábito tiene Geocoridae (Geocoris spp.)?",
              options: [
                "Depredador: es enemigo natural en campo",
                "Fitófago: plaga del arroz",
                "Fitófago: plaga del algodón",
                "Hematófago: se alimenta de sangre",
              ],
              answer: 0,
              explanation:
                "Geocoridae es depredadora y no causa daño agrícola.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia de Coreoidea ataca con fuerza el cultivo de granadilla?",
              options: ["Coreidae", "Alydidae", "Pyrrhocoridae", "Geocoridae"],
              answer: 0,
              explanation:
                "Coreidae, con Anisosceles gradadia, se alimenta del fruto de la granadilla. Alydidae se asocia al arroz.",
            },
            {
              type: "match",
              prompt: "Empareja cada familia con su cultivo o su hábito.",
              pairs: [
                {
                  left: "Coreidae",
                  right: "Fruto de la granadilla (Anisosceles gradadia)",
                },
                { left: "Alydidae", right: "Arroz (Leptocorisa spp.)" },
                {
                  left: "Pyrrhocoridae",
                  right: "Algodón, «manchadores de fibra» (Dysdercus spp.)",
                },
                {
                  left: "Geocoridae",
                  right: "Depredador, enemigo natural en campo (Geocoris spp.)",
                },
              ],
              explanation:
                "Tres de estas familias son fitófagas, cada una con su cultivo, y Geocoridae es depredadora.",
            },
            {
              type: "fill-blank",
              prompt:
                "A los Dysdercus se les llama «manchadores de fibra del ___».",
              answer: "algodonero",
              accepted: ["algodonero", "algodón", "algodon"],
              explanation:
                "Dysdercus spp. (Pyrrhocoridae) ataca el algodón y mancha su fibra.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué dicen las fuentes del hábito y el daño de Largidae?",
              options: [
                "No mencionan hábito ni daño; solo distinguen pronoto, ojos y urosternito",
                "Es un depredador que controla a Collaria",
                "Es plaga del arroz",
                "Es hematófago y transmite el mal de Chagas",
              ],
              answer: 0,
              explanation:
                "Para Largidae solo se detallan caracteres morfológicos.",
            },
            {
              type: "info",
              title: "Cimicomorpha: hábito y daño",
              bullets: [
                "Miridae: fitófago, carpófago en Monalonion sobre cacao. Es una de las familias más importantes en la agricultura: Collaria spp. ataca pastos, y Monalonion spp., aguacate, guayaba, cacao y café, sobre todo las mazorcas de cacao.",
                "Anthocoridae: depredador de artrópodos (Orius sp.), relevante en el control biológico.",
                "Nabidae: depredador (Nabis sp.), controlador biológico importante de Collaria spp.",
                "Tingidae: fitófago polífago. Corythucha gossypii ataca diversos cultivos; Leptopharsa gibbicarina, la palma; Dyctila monotropidia, el nogal cafetero; y Gargaphia spp., las Fabaceae. Como huella de su fenotipo extendido dejan excrementos en forma de circulitos negros alrededor del área afectada.",
                "Reduviidae: depredador (Zelus spp., usado en control biológico) y, en algunas especies, hematófago. Rhodnius prolixus y Triatoma spp. se alimentan de sangre y transmiten Trypanosoma spp., que producen el mal de Chagas en humanos.",
                "Cimicidae: ectoparásito hematófago, de importancia médica y urbana. En las diapositivas solo figuran su fotografía y su nombre común, chinche de la cama (Cimex lectularius), sin texto sobre su hábito ni daño agrícola.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Cimicomorpha con su hábito o su daño.",
              pairs: [
                {
                  left: "Miridae",
                  right:
                    "Fitófago: pastos (Collaria) y cacao, aguacate, guayaba y café (Monalonion)",
                },
                {
                  left: "Anthocoridae",
                  right:
                    "Depredador de artrópodos (Orius), útil en el control biológico",
                },
                {
                  left: "Nabidae",
                  right: "Depredador que controla a Collaria spp.",
                },
                {
                  left: "Tingidae",
                  right:
                    "Fitófago polífago que deja circulitos negros de excremento",
                },
                {
                  left: "Reduviidae",
                  right: "Depredador (Zelus) y hematófago (Rhodnius, Triatoma)",
                },
              ],
              explanation:
                "Miridae y Tingidae son fitófagos, Anthocoridae y Nabidae son depredadores de control biológico, y Reduviidae reúne depredadores y hematófagos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué dejan los Tingidae como huella de su fenotipo extendido?",
              options: [
                "Excrementos en forma de circulitos negros",
                "Agallas en las hojas",
                "Minas en serpentina",
                "Galerías en el fruto",
              ],
              answer: 0,
              explanation:
                "Los circulitos negros de excremento alrededor del área afectada son la huella de los Tingidae.",
            },
            {
              type: "multiple-choice",
              prompt:
                "En el cacao, Monalonion spp. (Miridae) ataca sobre todo:",
              options: [
                "Las mazorcas",
                "Las raíces",
                "Las flores",
                "Las hojas jóvenes",
              ],
              answer: 0,
              explanation:
                "Monalonion es carpófago: destaca su ataque sobre las mazorcas de cacao.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿A qué plaga de pastos regula de forma natural Nabis sp.?",
              options: [
                "Collaria spp.",
                "Dysdercus spp.",
                "Blissus leucopterus",
                "Leptocorisa spp.",
              ],
              answer: 0,
              explanation:
                "Nabis sp. es un controlador biológico importante de Collaria spp., un Miridae.",
            },
            {
              type: "fill-blank",
              prompt:
                "Rhodnius prolixus y Triatoma spp. transmiten Trypanosoma spp., causantes del mal de ___.",
              answer: "Chagas",
              accepted: ["Chagas", "chagas"],
              explanation:
                "Los Reduviidae hematófagos son vectores de Trypanosoma, que produce el mal de Chagas en humanos.",
            },
            {
              type: "info",
              title: "Ribera, hojarasca y acuáticos: hábito y daño",
              bullets: [
                "Leptopodomorpha: la clase indica que Saldidae es un depredador típico de zonas húmedas, sin importancia agrícola. De Leptopodidae no se menciona hábito ni daño.",
                "Dipsocoromorpha y Enicocephalomorpha (Ceratocombidae, Dipsocoridae, Schizopteridae y Enicocephalidae): no se menciona hábito alimentario ni daño.",
                "Nepomorpha: en general, las chinches acuáticas vistas son depredadoras. Belostomatidae, además de insectos, depreda alevinos (peces pequeños) y pequeños vertebrados, y carga sus huevos en el dorso. De Notonectidae, Corixidae, Nepidae, Naucoridae y Gelastocoridae no se reporta daño agrícola.",
                "Gerromorpha: Gerridae es del bloque acuático y semiacuático depredador que camina sobre el agua por la tensión superficial. De Veliidae y Macroveliidae (Macrovelia horni) no se describe hábito ni daño.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada grupo con lo que dicen las fuentes de su hábito.",
              pairs: [
                {
                  left: "Saldidae",
                  right:
                    "Depredador típico de zonas húmedas, sin importancia agrícola",
                },
                {
                  left: "Belostomatidae",
                  right: "Depreda alevinos y pequeños vertebrados",
                },
                {
                  left: "Gerridae",
                  right:
                    "Depredador que camina sobre el agua por la tensión superficial",
                },
                {
                  left: "Dipsocoromorpha",
                  right: "No se menciona hábito ni daño",
                },
              ],
              explanation:
                "Los grupos de ribera y acuáticos son depredadores sin importancia agrícola. De Dipsocoromorpha no hay datos de hábito.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué hábito alimentario tienen, en general, las chinches acuáticas vistas en clase (Nepomorpha)?",
              options: [
                "Depredador",
                "Fitófago",
                "Saprófago",
                "Hematófago de mamíferos",
              ],
              answer: 0,
              explanation:
                "La clase las presenta como depredadoras. No se reporta daño agrícola.",
            },
            {
              type: "multiple-choice",
              prompt: "Además de insectos, ¿qué depreda Belostomatidae?",
              options: [
                "Alevinos (peces pequeños) y pequeños vertebrados",
                "Frutos de la granadilla",
                "Raíces de yuca",
                "Semillas de arroz",
              ],
              answer: 0,
              explanation:
                "Las «cucarachas de agua» capturan alevinos y pequeños vertebrados, y cargan sus huevos en el dorso.",
            },
          ],
        },
      ],
    },
    // =========================================================================
    // HYMENOPTERA
    // Fuente: Clase 39 y Clase 41 (hasta Agaonidae).
    // Una lección de identificación: ordenar los caracteres hasta cada familia.
    // =========================================================================
    {
      id: "hymenoptera",
      title: "Hymenoptera",
      lessons: [
        {
          id: "hym-identificacion",
          title: "Identificación",
          icon: "🔎",
          exercises: [
            {
              type: "info",
              title: "Hymenoptera: caracteres del orden",
              bullets: [
                "Según las clases 39 y 41, todo el orden Hymenoptera se reconoce por tener dos pares de alas membranosas.",
                "Las alas se acoplan por una hilera de ganchitos en el margen anterior del ala posterior, los hámulos («maridaje» alar).",
                "El aparato bucal es ancestralmente masticador, y en las abejas se modifica a masticador-lamedor.",
                "El desarrollo es holometábolo, con pupa de tipo exarata (apéndices libres).",
              ],
            },
            {
              type: "info",
              title: "Los grupos de Hymenoptera",
              bullets: [
                "1. Symphyta: sin cintura de avispa y con ovipositor aserrado. Fitófagas: Argidae, Pergidae y Tenthredinidae. Xilófaga: Siricidae. Sus larvas parecen orugas, pero no tienen ganchillos en las pseudopatas y tienen más pseudopatas.",
                "2. Apocrita, infraorden Aculeata (ovipositor modificado en aguijón con veneno), avispas y hormigas: Vespidae, Pompilidae, Scoliidae, Formicidae, Sphecidae y Crabronidae.",
                "3. Apocrita, infraorden Aculeata, abejas (pelos ramificados): Apidae y Megachilidae, de glosa larga; Halictidae, Colletidae y Andrenidae, de glosa corta.",
                "4. Apocrita, infraorden Parasitica (parasitoides sin aguijón): Ichneumonoidea (Ichneumonidae y Braconidae) y Chalcidoidea (Agaonidae).",
              ],
            },
            {
              type: "info",
              title: "Cómo se identifica una familia de Hymenoptera",
              bullets: [
                "Se avanza de lo más general a lo más específico: orden, suborden, infraorden, grupo y familia.",
                "Primero se mira la cintura: sin cintura de avispa es Symphyta; con propodeo fusionado al tórax y cintura de avispa es Apocrita.",
                "En Apocrita se revisa el ovipositor: con aguijón y veneno es Aculeata; los parasitoides sin aguijón son Parasitica.",
                "Entre las abejas se separa por la longitud de la glosa. Entre los Parasitica, por la celda costal del ala anterior (Ichneumonoidea no la tiene) y por el tamaño (Chalcidoidea, menores de 1 cm).",
                "Cada pregunta pide ordenar esos caracteres, del primero al último, hasta llegar a una familia.",
              ],
            },
            {
              images: [
                {
                  src: "./images/Argidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Argidae.",
                },
                {
                  src: "./images/Argidae1.png",
                  alt: "Fotografía 2 de 2 de la familia Argidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Argidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Sin cintura de avispa y con ovipositor aserrado: Symphyta",
                "Antena de 3 antenómeros: escapo, pedicelo y un flagelómero largo",
                "Celda discal y celda anal en el ala posterior: Argidae (fitófago, filófago)",
              ],
              explanation:
                "Dentro de Symphyta, Argidae se reconoce por sus 3 antenómeros y por las celdas discal y anal del ala posterior. Es filófaga: sus larvas son gregarias y esqueletizan hojas.",
            },
            {
              image: {
                src: "./images/Pergidae.jpg",
                alt: "Fotografía de la familia Pergidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Pergidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Sin cintura de avispa y con ovipositor aserrado: Symphyta",
                "Antena de 6 a 9 antenómeros, a veces pectinada",
                "Ala posterior sin celda costal ni celda anal: Pergidae (fitófago, filófago)",
              ],
              explanation:
                "Pergidae tiene de 6 a 9 antenómeros y le faltan la celda costal y la celda anal en el ala posterior. Es fitófaga (filófaga).",
            },
            {
              images: [
                {
                  src: "./images/Tenthredinidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Tenthredinidae.",
                },
                {
                  src: "./images/Tenthredinidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Tenthredinidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tenthredinidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Sin cintura de avispa y con ovipositor aserrado: Symphyta",
                "Antena de 9 a 12 antenómeros, filiforme o pectinada",
                "Ala posterior con celda discal y celda anal: Tenthredinidae (fitófago, filófago)",
              ],
              explanation:
                "Como Argidae, tiene celda discal y celda anal en el ala posterior, pero se separa por sus 9 a 12 antenómeros. Es filófaga: esqueletiza hojas de manzana, pera e Hibiscus.",
            },
            {
              image: {
                src: "./images/Siricidae.png",
                alt: "Fotografía de la familia Siricidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Siricidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Sin cintura de avispa y con ovipositor aserrado: Symphyta",
                "Muchas celdas proximales y distales en el ala",
                "Cuerno en el ápice del abdomen y ovipositor muy esclerotizado: Siricidae (xilófago)",
              ],
              explanation:
                "Siricidae se reconoce por el «cuerno» en el ápice posterior del abdomen, presente en larva y adulto, y por el ovipositor muy esclerotizado. Es xilófaga, endófita en madera (Urocerus gigas).",
            },
            {
              images: [
                {
                  src: "./images/Vespidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Vespidae.",
                },
                {
                  src: "./images/Vespidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Vespidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Vespidae (avispas pergamino), del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Ojos reniformes y pronoto en forma de «U» extendido hacia la tégula",
                "Celda discal del ala anterior muy larga y triangular, y alas enrolladas como pergamino al morir: Vespidae (depredador)",
              ],
              explanation:
                "La celda discal larga y triangular ocupa de la mitad a 2/3 del ala anterior. Al morir enrollan las alas longitudinalmente, como pergaminos. Son depredadoras y muchas son eusociales (Polistes).",
            },
            {
              images: [
                {
                  src: "./images/Pompilidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Pompilidae.",
                },
                {
                  src: "./images/Pompilidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Pompilidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Pompilidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Patas medias y posteriores muy largas y esbeltas",
                "Sutura transversa en la mesopleura y celda discal no triangular: Pompilidae (larva carnívora, adulto nectarívoro)",
              ],
              explanation:
                "Las patas largas y la sutura transversa de la mesopleura identifican a Pompilidae. Cazan arañas y tarántulas (Pepsis), las paralizan con veneno y las entierran para alimentar a la larva. Los adultos son nectarívoros.",
            },
            {
              images: [
                {
                  src: "./images/Scoliidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Scoliidae.",
                },
                {
                  src: "./images/Scoliidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Scoliidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Scoliidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Cuerpo muy robusto y densamente cerdoso, con ojos reniformes",
                "Pseudovenas, o pliegues longitudinales, en la porción apical de las alas: Scoliidae (endoparasitoide de chizas)",
              ],
              explanation:
                "Scoliidae es robusta y de pelos gruesos, con ojos reniformes y pseudovenas en las alas. Es endoparasitoide de larvas de Melolonthidae («chizas»).",
            },
            {
              image: {
                src: "./images/Formicidae.jpg",
                alt: "Fotografía de la familia Formicidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Formicidae (hormigas), del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Glándula metapleural",
                "Uno o dos peciolos, por dos constricciones, antes del gáster: Formicidae (hábitos variados; arrieras defoliadoras)",
              ],
              explanation:
                "Formicidae tiene glándula metapleural y de uno a dos peciolos (peciolo y postpeciolo) antes del gáster. Las antenas son geniculadas en obreras y ginas, y filiformes en machos. Son eusociales y haplodiploides. Atta y Acromyrmex son hormigas arrieras defoliadoras que cultivan hongos.",
            },
            {
              images: [
                {
                  src: "./images/Sphecidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Sphecidae.",
                },
                {
                  src: "./images/Sphecidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Sphecidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Sphecidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Ojos ovalados, no reniformes",
                "Lóbulo pronotal en forma de orejita y avispa peciolada, de peciolo estrecho y alargado: Sphecidae (depredador)",
              ],
              explanation:
                "Los ojos ovalados y el lóbulo pronotal en forma de orejita, en lugar del pronoto arqueado en «U» de Vespidae, caracterizan a Sphecidae. Son avispas pecioladas y depredadoras.",
            },
            {
              image: {
                src: "./images/Crabronidae.png",
                alt: "Fotografía de la familia Crabronidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Crabronidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Cuerpo muy robusto y ojos no reniformes",
                "Avispa pedunculada, con una sola constricción sin peciolo largo: Crabronidae (depredador)",
              ],
              explanation:
                "Crabronidae es muy robusta, de ojos no reniformes, y se separa de Sphecidae por ser pedunculada, con una sola constricción y sin peciolo largo. Es depredadora.",
            },
            {
              images: [
                {
                  src: "./images/Apidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Apidae.",
                },
                {
                  src: "./images/Apidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Apidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Apidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Pelos ramificados y aparato bucal masticador-lamedor: abejas",
                "Glosa larga",
                "Metatibia con corbícula, aurícula y escopa en el basitarso, y 3 celdas submarginales: Apidae (polinizador)",
              ],
              explanation:
                "La corbícula («cucharita») es una metatibia ensanchada y cóncava. Apidae incluye Apis mellifera, Euglossini, Bombus y Xylocopa (polinización por zumbido) y Meliponini (Trigona, Scaptotrigona).",
            },
            {
              images: [
                {
                  src: "./images/Megachilidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Megachilidae.",
                },
                {
                  src: "./images/Megachilidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Megachilidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Megachilidae (abejas cortadoras de hojas), del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Pelos ramificados y aparato bucal masticador-lamedor: abejas",
                "Glosa larga",
                "Escopa ventral en el metasoma y 2 celdas submarginales: Megachilidae (polinizador)",
              ],
              explanation:
                "Megachilidae carga el polen en pelos ramificados de la cara ventral del metasoma y tiene 2 celdas submarginales. Hace cortes circulares casi perfectos en hojas para envolver los nidos larvales.",
            },
            {
              images: [
                {
                  src: "./images/Halictidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Halictidae.",
                },
                {
                  src: "./images/Halictidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Halictidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Halictidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Pelos ramificados y aparato bucal masticador-lamedor: abejas",
                "Glosa corta",
                "Vena M fuertemente curveada en el ala anterior y 3 celdas submarginales: Halictidae (polinizador)",
              ],
              explanation:
                "La vena M (medial) fuertemente curveada es el diagnóstico definitivo de Halictidae, que con frecuencia es de color verde metálico brillante.",
            },
            {
              images: [
                {
                  src: "./images/Colletidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Colletidae.",
                },
                {
                  src: "./images/Colletidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Colletidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Colletidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Pelos ramificados y aparato bucal masticador-lamedor: abejas",
                "Glosa corta",
                "Una sutura subantenal bajo cada antena: Colletidae (polinizador)",
              ],
              explanation:
                "Colletidae tiene la glosa muy corta y una sola sutura subantenal bajo cada antena. Andrenidae tiene dos.",
            },
            {
              images: [
                {
                  src: "./images/Andrenidae.png",
                  alt: "Fotografía 1 de 2 de la familia Andrenidae.",
                },
                {
                  src: "./images/Andrenidae1.png",
                  alt: "Fotografía 2 de 2 de la familia Andrenidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Andrenidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Ovipositor modificado en aguijón con veneno: Aculeata",
                "Pelos ramificados y aparato bucal masticador-lamedor: abejas",
                "Glosa corta",
                "Dos suturas subantenales bajo cada antena: Andrenidae (polinizador)",
              ],
              explanation:
                "Andrenidae tiene la glosa corta y dos suturas subantenales bajo cada antena. Colletidae tiene una.",
            },
            {
              images: [
                {
                  src: "./images/Ichneumonidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Ichneumonidae.",
                },
                {
                  src: "./images/Ichneumonidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Ichneumonidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Ichneumonidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Sin celda costal en el ala anterior: Ichneumonoidea",
                "Vena recurrente 2m-cu que cierra la celda discal 3: Ichneumonidae (parasitoide de larvas)",
              ],
              explanation:
                "Ichneumonidae tiene la vena recurrente 2m-cu, que cierra la celda discal 3, y por eso presenta 3 celdas discales. Con frecuencia las celdas forman una «cabeza de caballo» y hay una pequeña areola. El metasoma suele estar comprimido, y el ovipositor es largo.",
            },
            {
              images: [
                {
                  src: "./images/Braconidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Braconidae.",
                },
                {
                  src: "./images/Braconidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Braconidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Braconidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Sin celda costal en el ala anterior: Ichneumonoidea",
                "Sin vena recurrente 2m-cu, por lo que solo tiene 2 celdas discales: Braconidae (endoparasitoide de larvas y áfidos)",
              ],
              explanation:
                "Braconidae no tiene la vena recurrente 2m-cu, así que carece de la celda discal 3. Puede tener areola, por lo que esta no sirve como carácter exclusivo de Ichneumonidae.",
            },
            {
              image: {
                src: "./images/Agaonidae.jpg",
                alt: "Fotografía de la familia Agaonidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Agaonidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Polinizadores y agallícolas de higos, con hembras aladas de cabeza aplanada y machos ápteros: Agaonidae (polinizador y agallícola)",
              ],
              explanation:
                "Agaonidae está dentro de Chalcidoidea. Poliniza y forma agallas en los higos y las brevas (sicono de Ficus). Las hembras son aladas, de cabeza aplanada y ovipositor largo. Los machos son ápteros y fecundan a las hembras todavía en estado de pupa. Está asociada a los frutos en sicono (higo) de la familia Moraceae. Las hembras aladas tienen la cabeza muy aplanada y el ovipositor muy largo.",
            },
            {
              type: "info",
              title: "Microavispas parasitoides: Chalcidoidea y otras familias",
              bullets: [
                "Chalcidoidea es de gran relevancia agrícola. Tiene muy poca venación, reducida a una vena dividida en unas tres partes, y prepecto. La mayoría son parasitoides y algunos son fitófagos.",
                "Dentro de Chalcidoidea se separan por: metafémur ensanchado y metatibia curva (Torymidae y Chalcididae); cabeza aplanada y sicono de Moraceae (Agaonidae); tegumento repujado (Eurytomidae); ala en raqueta (Mymaridae); fórmula tarsomeral de 4 o de 5 (Eulophidae y Pteromalidae); esquinas del propodeo y antenas flabeladas (Eucharitidae); axilas del mesonoto (Aphelinidae y Encyrtidae); y diminutos parasitoides de huevos (Trichogrammatidae).",
                "Otros grupos de Parasitica: metasoma en el propodeo (Evaniidae); espina en el escutelo y más venación (Cynipidae y Figitidae); venación aún más reducida, sin vena marginal, y prepecto (Platygastridae); ovipositor muy largo en las hembras (Scelionidae); antenas pectinadas y poca venación (Megaspilidae); y avispitas diminutas (Mymarommatidae).",
                "El cierre de la clase menciona una última familia, transcrita fonéticamente como «pregida» en el material de clase, de metasoma muy comprimido y cara muy recta. Como no se sabe su nombre, no tiene ejercicio propio.",
              ],
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Torymidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Metafémur ensanchado y metatibia curva",
                "Metacoxa con quilla, ovipositor muy largo y color generalmente metalizado: Torymidae (agallícola y parasitoide)",
              ],
              explanation:
                "Torymidae y Chalcididae tienen el metafémur ensanchado y la metatibia curva. Torymidae se separa por la metacoxa con quilla, de aspecto cónico o triangular en corte transversal, el ovipositor muy largo y el color generalmente metalizado.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Chalcididae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Metafémur ensanchado y metatibia curva, a veces espinosa",
                "Metacoxa cilíndrica, redonda en corte transversal, y colores más opacos (amarillos, naranjas, negros o rojos): Chalcididae (parasitoide)",
              ],
              explanation:
                "A diferencia de Torymidae, la metacoxa es cilíndrica y los colores son más opacos. Es la familia representativa de las microavispas parasitoides de menos de 5 mm.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Eurytomidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Tegumento repujado, con numerosos huequitos en la cabeza y el mesosoma",
                "Pronoto y mesonoto «cuadraditos» en vista dorsal: Eurytomidae (carpófago importante en guanábana)",
              ],
              explanation:
                "El cuerpo muy repujado y el pronoto y mesonoto cuadrados identifican a Eurytomidae. Es un carpófago importante en guanábana, aunque el grupo también tiene parasitoides y fitófagos.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Mymaridae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "De las avispitas más diminutas",
                "Ala anterior en forma de raqueta y ala posterior como una laminita muy delgada: Mymaridae (parasitoide, a veces hiperparasitoide)",
              ],
              explanation:
                "Mymaridae es de las avispitas más diminutas. El ala anterior tiene forma de raqueta y la posterior es una laminita muy delgada.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Eulophidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Prepecto presente: se revisa la fórmula tarsomeral",
                "Fórmula tarsomeral homómera de 4: Eulophidae (parasitoide)",
              ],
              explanation:
                "Eulophidae y Pteromalidae se separan por la fórmula tarsomeral: Eulophidae es homómera de 4.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Pteromalidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Prepecto presente: se revisa la fórmula tarsomeral",
                "Fórmula tarsomeral homómera de 5: Pteromalidae (parasitoide de pupas coartatas y de Diaphorina citri)",
              ],
              explanation:
                "A diferencia de Eulophidae, es homómera de 5. Es parasitoide de pupas coartatas de moscas y parasitoide clave de Diaphorina citri.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Eucharitidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Esquinas terminales del propodeo y antenas generalmente flabeladas: Eucharitidae (parasitoide de hormigas)",
              ],
              explanation:
                "Eucharitidae se reconoce por las esquinas terminales del propodeo y las antenas generalmente flabeladas. Son los «decapitadores de hormigas»: consumen el interior y emergen por la cabeza.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Aphelinidae y Encyrtidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "Axilas del mesonoto, dos escleritos triangulares en el dorso",
                "Se separan por la «cinturita» o grado de cercanía de las axilas: Aphelinidae y Encyrtidae (parasitoides; Aphelinidae, clave contra la mosca blanca)",
              ],
              explanation:
                "Se separan observando las axilas del mesonoto y su cercanía o separación. Aphelinidae es un parasitoide clave de la mosca blanca. El grupo es fundamental en el control biológico.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Trichogrammatidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispas de menos de 1 cm, con prepecto y venación reducida a una vena dividida en unas tres partes: Chalcidoidea",
                "De las avispas más pequeñas de todo el grupo, con propodeo aunque sin cintura visible a simple vista",
                "Parasitoide diminuto de huevos: Trichogrammatidae (idiobionte, útil en control biológico)",
              ],
              explanation:
                "Son idiobiontes: no permiten que el hospedante siga su desarrollo. Son muy usadas y fáciles de criar en control biológico, por ejemplo sobre polillas.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Evaniidae (avispas bandera), del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispa parasitoide con caracteres especiales de venación, metasoma o escutelo",
                "Metasoma insertado en la parte anterior y dorsal del propodeo, que se mueve arriba y abajo: Evaniidae (parasitoide de ootecas de cucarachas)",
              ],
              explanation:
                "El metasoma insertado en el propodeo les da gran flexibilidad para moverlo arriba y abajo. Son parasitoides de ootecas de cucarachas.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cynipidae y Figitidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispa parasitoide con caracteres especiales de venación, metasoma o escutelo",
                "Un poco más de venación alar que Chalcidoidea",
                "Espina en el escutelo: Cynipidae y Figitidae",
              ],
              explanation:
                "Tienen un poco más de venación alar que Chalcidoidea y una espina en el escutelo. El material del curso no da caracteres que separen las dos familias.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Platygastridae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispa parasitoide con caracteres especiales de venación, metasoma o escutelo",
                "Prepecto presente",
                "Venación aún más reducida que Chalcidoidea, sin vena marginal visible: Platygastridae",
              ],
              explanation:
                "Platygastridae tiene prepecto y una venación aún más reducida que Chalcidoidea, sin vena marginal visible.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Scelionidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispa parasitoide con caracteres especiales de venación, metasoma o escutelo",
                "Hembras con ovipositor muy largo: Scelionidae (parasitoide)",
              ],
              explanation:
                "Scelionidae son microavispas parasitoides cuyas hembras tienen el ovipositor muy largo.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Megaspilidae (Ceraphronoidea), del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispa parasitoide con caracteres especiales de venación, metasoma o escutelo",
                "Venación muy reducida",
                "Antenas pectinadas: Megaspilidae",
              ],
              explanation:
                "Megaspilidae, de Ceraphronoidea, tiene la venación muy reducida y las antenas pectinadas.",
            },
            {
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Mymarommatidae, del primero al último.",
              items: [
                "Dos pares de alas membranosas acopladas con hámulos: Hymenoptera",
                "Propodeo fusionado al tórax y cintura de avispa: Apocrita",
                "Parasitoides sin aguijón: Parasitica",
                "Microavispa parasitoide con caracteres especiales de venación, metasoma o escutelo",
                "Avispita extremadamente pequeña, citada en el cierre de los microhimenópteros: Mymarommatidae",
              ],
              explanation:
                "El material del curso no da caracteres propios de Mymarommatidae, solo que es una avispita extremadamente pequeña. Se cita en el cierre de los microhimenópteros.",
            },
          ],
        },
        {
          id: "hym-foto",
          title: "Reconocimiento por foto",
          icon: "📷",
          shuffle: true,
          exercises: [
            {
              type: "info",
              title: "Reconocimiento por foto",
              bullets: [
                "Verás la foto de un insecto del grupo Hymenoptera. Escribe el nombre de su familia.",
                "Al responder, verás un breve resumen de sus caracteres diagnósticos.",
                "Si la foto trae dos imágenes, ambas son del mismo grupo.",
              ],
            },
            {
              images: [
                {
                  src: "./images/Argidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Argidae1.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Argidae",
              accepted: ["Argidae"],
              explanation:
                "Es Argidae. Grupo: Hymenoptera, Symphyta. Caracteres diagnósticos: antena de 3 antenómeros; celda discal y celda anal en el ala posterior.",
            },
            {
              image: {
                src: "./images/Pergidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Pergidae",
              accepted: ["Pergidae"],
              explanation:
                "Es Pergidae. Grupo: Hymenoptera, Symphyta. Caracteres diagnósticos: antena de 6 a 9 antenómeros, a veces pectinada; ala posterior sin celda costal ni celda anal.",
            },
            {
              images: [
                {
                  src: "./images/Tenthredinidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Tenthredinidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Tenthredinidae",
              accepted: ["Tenthredinidae"],
              explanation:
                "Es Tenthredinidae. Grupo: Hymenoptera, Symphyta. Caracteres diagnósticos: antena de 9 a 12 antenómeros, filiforme o pectinada; ala posterior con celda discal y celda anal.",
            },
            {
              image: {
                src: "./images/Siricidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Siricidae",
              accepted: ["Siricidae"],
              explanation:
                "Es Siricidae. Grupo: Hymenoptera, Symphyta. Caracteres diagnósticos: muchas celdas proximales y distales en el ala; cuerno en el ápice del abdomen y ovipositor muy esclerotizado.",
            },
            {
              images: [
                {
                  src: "./images/Vespidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Vespidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Vespidae",
              accepted: ["Vespidae"],
              explanation:
                "Es Vespidae. Grupo: Hymenoptera, Apocrita, Aculeata. Caracteres diagnósticos: ojos reniformes y pronoto en forma de «U» extendido hacia la tégula; celda discal del ala anterior muy larga y triangular, y alas enrolladas como pergamino al morir.",
            },
            {
              images: [
                {
                  src: "./images/Pompilidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Pompilidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Pompilidae",
              accepted: ["Pompilidae"],
              explanation:
                "Es Pompilidae. Grupo: Hymenoptera, Apocrita, Aculeata. Caracteres diagnósticos: patas medias y posteriores muy largas y esbeltas; sutura transversa en la mesopleura y celda discal no triangular.",
            },
            {
              images: [
                {
                  src: "./images/Scoliidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Scoliidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Scoliidae",
              accepted: ["Scoliidae"],
              explanation:
                "Es Scoliidae. Grupo: Hymenoptera, Apocrita, Aculeata. Caracteres diagnósticos: cuerpo muy robusto y densamente cerdoso, con ojos reniformes; pseudovenas, o pliegues longitudinales, en la porción apical de las alas.",
            },
            {
              image: {
                src: "./images/Formicidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Formicidae",
              accepted: ["Formicidae"],
              explanation:
                "Es Formicidae. Grupo: Hymenoptera, Apocrita, Aculeata. Caracteres diagnósticos: glándula metapleural; uno o dos peciolos, por dos constricciones, antes del gáster.",
            },
            {
              images: [
                {
                  src: "./images/Sphecidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Sphecidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Sphecidae",
              accepted: ["Sphecidae"],
              explanation:
                "Es Sphecidae. Grupo: Hymenoptera, Apocrita, Aculeata. Caracteres diagnósticos: ojos ovalados, no reniformes; lóbulo pronotal en forma de orejita y avispa peciolada, de peciolo estrecho y alargado.",
            },
            {
              image: {
                src: "./images/Crabronidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Crabronidae",
              accepted: ["Crabronidae"],
              explanation:
                "Es Crabronidae. Grupo: Hymenoptera, Apocrita, Aculeata. Caracteres diagnósticos: cuerpo muy robusto y ojos no reniformes; avispa pedunculada, con una sola constricción sin peciolo largo.",
            },
            {
              images: [
                {
                  src: "./images/Apidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Apidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Apidae",
              accepted: ["Apidae"],
              explanation:
                "Es Apidae. Grupo: Hymenoptera, Apocrita, Aculeata, abejas, glosa larga. Caracteres diagnósticos: metatibia con corbícula, aurícula y escopa en el basitarso, y 3 celdas submarginales.",
            },
            {
              images: [
                {
                  src: "./images/Megachilidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Megachilidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Megachilidae",
              accepted: ["Megachilidae"],
              explanation:
                "Es Megachilidae. Grupo: Hymenoptera, Apocrita, Aculeata, abejas, glosa larga. Caracteres diagnósticos: escopa ventral en el metasoma y 2 celdas submarginales.",
            },
            {
              images: [
                {
                  src: "./images/Halictidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Halictidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Halictidae",
              accepted: ["Halictidae"],
              explanation:
                "Es Halictidae. Grupo: Hymenoptera, Apocrita, Aculeata, abejas, glosa corta. Caracteres diagnósticos: vena M fuertemente curveada en el ala anterior y 3 celdas submarginales.",
            },
            {
              images: [
                {
                  src: "./images/Colletidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Colletidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Colletidae",
              accepted: ["Colletidae"],
              explanation:
                "Es Colletidae. Grupo: Hymenoptera, Apocrita, Aculeata, abejas, glosa corta. Caracteres diagnósticos: una sutura subantenal bajo cada antena.",
            },
            {
              images: [
                {
                  src: "./images/Andrenidae.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Andrenidae1.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Andrenidae",
              accepted: ["Andrenidae"],
              explanation:
                "Es Andrenidae. Grupo: Hymenoptera, Apocrita, Aculeata, abejas, glosa corta. Caracteres diagnósticos: dos suturas subantenales bajo cada antena.",
            },
            {
              images: [
                {
                  src: "./images/Ichneumonidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Ichneumonidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Ichneumonidae",
              accepted: ["Ichneumonidae"],
              explanation:
                "Es Ichneumonidae. Grupo: Hymenoptera, Apocrita, Parasitica, Ichneumonoidea. Caracteres diagnósticos: vena recurrente 2m-cu que cierra la celda discal 3.",
            },
            {
              images: [
                {
                  src: "./images/Braconidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Braconidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Braconidae",
              accepted: ["Braconidae"],
              explanation:
                "Es Braconidae. Grupo: Hymenoptera, Apocrita, Parasitica, Ichneumonoidea. Caracteres diagnósticos: sin vena recurrente 2m-cu, por lo que solo tiene 2 celdas discales.",
            },
            {
              image: {
                src: "./images/Agaonidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Hymenoptera es este insecto? Escribe su nombre.",
              answer: "Agaonidae",
              accepted: ["Agaonidae"],
              explanation:
                "Es Agaonidae. Grupo: Hymenoptera, Apocrita, Parasitica, Chalcidoidea. Caracteres diagnósticos: polinizadores y agallícolas de higos, con hembras aladas de cabeza aplanada y machos ápteros.",
            },
          ],
        },
        {
          id: "hym-habitos",
          title: "Hábitos y daño",
          icon: "🌿",
          exercises: [
            {
              type: "info",
              title: "Symphyta: hábito y daño",
              bullets: [
                "En Symphyta están las únicas familias estrictamente fitófagas del orden vistas en clase. Sus larvas son polípodas y no tienen ganchillos en las pseudopatas.",
                "Argidae: fitófago (filófago). Las larvas son gregarias y forman masas sobre el follaje. Las hembras abren el tejido por el envés con su ovipositor aserrado y dejan agujeros de oviposición. Las larvas esqueletizan las hojas, es decir, consumen solo partes de la lámina, y se agrupan para acabar el tejido más rápido. No se especifica un cultivo.",
                "Pergidae: fitófago (filófago). Comparte la oviposición en el envés y la esqueletización foliar de las larvas. No se cita un cultivo ni otro daño.",
                "Tenthredinidae: fitófago (filófago). Las larvas esqueletizan las hojas y levantan el abdomen mientras se alimentan, para dar paso a otras larvas. Son plagas importantes en manzana, pera e Hibiscus.",
                "Siricidae: xilófago endófito. La hembra inserta los huevos dentro de la madera con un ovipositor fuertemente esclerotizado, y la larva consume el tejido leñoso interno (Urocerus gigas).",
                "En el material de clase se menciona, sin nombrar la familia, que un grupo hermano de Apocrita dentro de Symphyta tiene hábitos parasitoides.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Symphyta con su hábito o su daño.",
              pairs: [
                {
                  left: "Argidae",
                  right: "Larvas gregarias que esqueletizan hojas",
                },
                {
                  left: "Tenthredinidae",
                  right: "Plaga de manzana, pera e Hibiscus",
                },
                {
                  left: "Siricidae",
                  right: "Xilófago: la larva consume madera (Urocerus gigas)",
                },
              ],
              explanation:
                "Argidae y Tenthredinidae son filófagas que esqueletizan hojas. Siricidae es xilófaga.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué significa que las larvas de Symphyta «esqueletizan» las hojas?",
              options: [
                "Consumen solo partes de la lámina, sin devorarla por completo",
                "Perforan el tallo y se alimentan de la médula",
                "Devoran la hoja completa, incluido el peciolo",
                "Inducen agallas en la hoja",
              ],
              answer: 0,
              explanation:
                "La esqueletización deja la lámina en parte intacta. Las larvas se agrupan para acabar el tejido más rápido.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Cómo abren las hembras de Argidae el tejido foliar para ovipositar?",
              options: [
                "Por el envés, con el ovipositor aserrado",
                "Por el haz, con un aguijón con veneno",
                "Perforando el tallo con las mandíbulas",
                "Sin abrir el tejido: ponen los huevos sobre la hoja",
              ],
              answer: 0,
              explanation:
                "El ovipositor aserrado de Symphyta abre el tejido vegetal, con frecuencia por el envés.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Dónde inserta los huevos la hembra de Siricidae?",
              options: [
                "Dentro de la madera, con un ovipositor fuertemente esclerotizado",
                "En el envés de las hojas",
                "En el interior de las flores",
                "En el cuerpo de otro insecto",
              ],
              answer: 0,
              explanation:
                "La larva se desarrolla consumiendo el tejido leñoso interno.",
            },
            {
              type: "info",
              title: "Aculeata: avispas cazadoras, parasitoides y hormigas",
              bullets: [
                "Vespidae: generalmente depredadoras (Polistes y avispas de chaqueta amarilla). No se menciona daño agrícola.",
                "Pompilidae: las larvas son carnívoras y consumen arañas o tarántulas que la madre paraliza con veneno y entierra (Pepsis). Los adultos son nectarívoros. No se menciona daño agrícola.",
                "Scoliidae: endoparasitoides de larvas de Melolonthidae («chizas»). No se menciona daño agrícola: controlan chizas en el suelo.",
                "Formicidae: hábitos variados. Son detritívoras (reciclan nutrientes), nectarívoras, algunas depredadoras, y hay simbiontes que protegen áfidos y hemípteros a cambio de secreciones. Las hormigas arrieras (Acromyrmex y Atta) no son filófagas directas: son defoliadoras que cortan hojas para alimentar un hongo cultivado en cámaras subterráneas.",
                "Daño de Formicidae: las arrieras son uno de los mayores problemas agrícolas por la defoliación severa, al cortar trozos de hojas con sus mandíbulas. No se especifica un cultivo.",
                "Sphecidae y Crabronidae: depredadoras (avispas apiformes, pecioladas y pedunculadas). No se menciona daño agrícola.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de avispas u hormigas con su hábito.",
              pairs: [
                {
                  left: "Vespidae",
                  right: "Depredadora (Polistes, avispas de chaqueta amarilla)",
                },
                {
                  left: "Pompilidae",
                  right: "Larvas carnívoras de arañas; adultos nectarívoros",
                },
                {
                  left: "Scoliidae",
                  right: "Endoparasitoide de chizas (Melolonthidae)",
                },
                {
                  left: "Formicidae",
                  right:
                    "Hábitos variados; las arrieras defolian para cultivar un hongo",
                },
                {
                  left: "Sphecidae",
                  right: "Depredadora (avispa apiforme peciolada)",
                },
              ],
              explanation:
                "Cada familia tiene un hábito propio. Ninguna, salvo las hormigas arrieras, se menciona como daño agrícola.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué consumen las larvas de Pompilidae?",
              options: [
                "Arañas o tarántulas paralizadas con veneno",
                "Larvas de Melolonthidae (chizas)",
                "Hojas esqueletizadas",
                "Néctar y polen",
              ],
              answer: 0,
              explanation:
                "La madre paraliza la presa con veneno y la entierra para alimentar a la larva.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué hormigas representan uno de los mayores problemas agrícolas por defoliación?",
              options: [
                "Las arrieras (Acromyrmex y Atta)",
                "Las hormigas detritívoras",
                "Las hormigas nectarívoras",
                "Las hormigas que protegen áfidos",
              ],
              answer: 0,
              explanation:
                "Las arrieras cortan trozos de hojas con sus mandíbulas.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Las hormigas arrieras no son filófagas directas. ¿Para qué cortan hojas?",
              options: [
                "Para alimentar un hongo cultivado en cámaras subterráneas",
                "Para envolver a sus larvas",
                "Para alimentarse de la lámina foliar",
                "Para construir nidos en la madera",
              ],
              answer: 0,
              explanation:
                "Son defoliadoras: el hongo es su alimento, no la hoja.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué controlan los Scoliidae en el suelo?",
              options: [
                "Chizas (larvas de Melolonthidae)",
                "Áfidos",
                "Larvas de Lepidoptera",
                "Arañas",
              ],
              answer: 0,
              explanation: "Son endoparasitoides de larvas de Melolonthidae.",
            },
            {
              type: "fill-blank",
              prompt: "Los adultos de Pompilidae son ___.",
              answer: "nectarívoros",
              accepted: [
                "nectarívoros",
                "nectarivoros",
                "nectarívoro",
                "nectarivoro",
              ],
              explanation:
                "Mientras las larvas son carnívoras, los adultos se alimentan de néctar.",
            },
            {
              type: "info",
              title: "Aculeata: abejas",
              bullets: [
                "Las abejas tienen aparato bucal masticador-lamedor y se alimentan de néctar y polen. Cumplen el servicio ecosistémico más importante, la polinización, para la producción de alimentos.",
                "Apidae: polinizadoras, nectarívoras y recolectoras de polen en la corbícula y la escopa. Incluye Apis mellifera (abeja mielera), Euglossini (abejas de las orquídeas, cuyos machos recolectan aromas florales en bolsillos de la metatibia para atraer hembras), Bombus y Xylocopa (polinización por zumbido, que transfiere polen al pistilo) y Meliponini (Trigona y Scaptotrigona). No se menciona daño agrícola.",
                "Megachilidae: recolectan polen en la escopa ventral y provisionan los nidos larvales con sustancias azucaradas. Se les llama «abejas cortadoras de hojas» porque hacen cortes semicirculares en el follaje para envolver a sus larvas, pero no se alimentan de las hojas. El corte es constructivo, para armar la celda larval, y no es un daño fitófago.",
                "Halictidae, Colletidae y Andrenidae: abejas de glosa corta, polinizadoras que se alimentan de polen y néctar. No se menciona daño ni otro hábito particular.",
              ],
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué servicio ecosistémico cumplen principalmente las abejas?",
              options: [
                "La polinización",
                "El control de plagas",
                "El reciclaje de madera",
                "La dispersión de semillas por hormigas",
              ],
              answer: 0,
              explanation:
                "Su alimentación de néctar y polen las vuelve polinizadoras clave para la producción de alimentos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Por qué a Megachilidae se le llama «abejas cortadoras de hojas»?",
              options: [
                "Cortan hojas para armar la celda larval, pero no se alimentan de ellas",
                "Se alimentan de la lámina foliar",
                "Esqueletizan las hojas como las larvas de Symphyta",
                "Inducen agallas en las hojas",
              ],
              answer: 0,
              explanation: "El corte es constructivo, no un daño fitófago.",
            },
            {
              type: "match",
              prompt: "Empareja cada grupo de abejas con su rasgo de hábito.",
              pairs: [
                { left: "Apis mellifera", right: "Abeja mielera" },
                {
                  left: "Euglossini",
                  right:
                    "Los machos recolectan aromas florales en bolsillos de la metatibia",
                },
                {
                  left: "Bombus y Xylocopa",
                  right: "Polinización por zumbido",
                },
                {
                  left: "Meliponini",
                  right: "Incluye Trigona y Scaptotrigona",
                },
              ],
              explanation:
                "Todos son Apidae y polinizadores. No se menciona daño agrícola.",
            },
            {
              type: "info",
              title: "Parasitica: hábito y daño",
              bullets: [
                "La mayoría de los adultos son nectarívoros o melífagos, o no se alimentan. Sus larvas son parasitoides: consumen el interior de otro insecto.",
                "Koinobiontes: mantienen vivo al hospedante durante su desarrollo. Idiobiontes: detienen el desarrollo del hospedante, como los parasitoides de huevos.",
                "Ichneumonidae: larvas parasitoides de larvas de otros insectos, que censan al hospedante oculto con las antenas y el ovipositor. No causan daño agrícola y se usan mucho en control biológico, por ejemplo del barrenador de la caña, Diatraea saccharalis (Crambidae).",
                "Braconidae: larvas endoparasitoides de larvas y también de áfidos. No causan daño agrícola y se usan mucho en control biológico contra Diatraea saccharalis y los pulgones.",
                "Chalcidoidea (familia representativa: Chalcididae): microavispas de menos de 1 cm (menos de 5 mm en Chalcididae), de gran relevancia agrícola. La mayoría son parasitoides y algunos son fitófagos. Sus familias se detallan en las tarjetas siguientes.",
                "Agaonidae: polinizadores y agallícolas (cecidófagos) obligados en las flores internas del higo o la breva (sicono de Ficus). La hembra entra al sicono y deposita huevos en algunas flores, y la larva induce una agalla de la que se alimenta. Los machos ápteros fecundan a las hembras todavía en pupa y abren los orificios de salida. No son plaga: son una asociación mutualista indispensable para polinizar el higo.",
              ],
            },
            {
              type: "match",
              prompt: "Empareja cada familia de Parasitica con su hábito.",
              pairs: [
                {
                  left: "Ichneumonidae",
                  right: "Parasitoide de larvas; controla Diatraea saccharalis",
                },
                {
                  left: "Braconidae",
                  right: "Endoparasitoide de larvas y de áfidos",
                },
                {
                  left: "Chalcidoidea",
                  right:
                    "Microavispas parasitoides; sin daño agrícola mencionado",
                },
                {
                  left: "Agaonidae",
                  right: "Polinizador y agallícola obligado del higo",
                },
              ],
              explanation:
                "Tres de estas familias son parasitoides de control biológico. Agaonidae poliniza y forma agallas en el higo.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué diferencia a los parasitoides koinobiontes de los idiobiontes?",
              options: [
                "Los koinobiontes mantienen vivo al hospedante mientras se desarrollan, y los idiobiontes detienen su desarrollo",
                "Los koinobiontes son ectoparásitos y los idiobiontes endoparásitos",
                "Los koinobiontes son adultos y los idiobiontes larvas",
                "Los koinobiontes atacan plantas y los idiobiontes insectos",
              ],
              answer: 0,
              explanation:
                "Los parasitoides de huevos son un ejemplo de idiobiontes.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué plaga se controla con Ichneumonidae y Braconidae en la caña?",
              options: [
                "El barrenador Diatraea saccharalis",
                "Las chizas de Melolonthidae",
                "Las arrieras Atta y Acromyrmex",
                "Las larvas de Tenthredinidae",
              ],
              answer: 0,
              explanation:
                "Ambas familias se usan mucho en control biológico del barrenador de la caña.",
            },
            {
              type: "multiple-choice",
              prompt:
                "Además de larvas, ¿qué insectos parasitan los Braconidae?",
              options: ["Áfidos (pulgones)", "Chizas", "Arañas", "Hormigas"],
              answer: 0,
              explanation:
                "Braconidae son endoparasitoides de larvas y también de áfidos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Por qué Agaonidae no se considera una plaga, aunque forme agallas?",
              options: [
                "Es una asociación mutualista indispensable para polinizar el higo y la breva",
                "Porque no se alimenta de la agalla",
                "Porque solo vive en la madera",
                "Porque ataca únicamente plantas silvestres",
              ],
              answer: 0,
              explanation:
                "Forma agallas en flores individuales del sicono, pero polinizar el higo depende de ella.",
            },
            {
              type: "info",
              title: "Chalcidoidea: hábito por familia",
              bullets: [
                "Torymidae: agallícola, que se alimenta de la agalla, y también registrada como parasitoide.",
                "Chalcididae: incluida en el bloque general de Chalcidoidea, como parasitoide.",
                "Agaonidae: asociada a los frutos en sicono (higo) de la familia Moraceae.",
                "Eurytomidae: importante carpófago en guanábana, aunque el grupo también tiene parasitoides y fitófagos.",
                "Mymaridae: parasitoides, que pueden actuar como hiperparasitoides.",
                "Eulophidae: grupo parasitoide. Pteromalidae: parasitoide de pupas coartatas de moscas y parasitoide clave de Diaphorina citri.",
                "Eucharitidae: parasitoides de hormigas, los «decapitadores de hormigas», que consumen el interior y emergen por la cabeza.",
                "Aphelinidae: parasitoide clave de la mosca blanca. Aphelinidae y Encyrtidae son fundamentales en el control biológico.",
                "Trichogrammatidae: parasitoides idiobiontes de huevos, muy usadas y fáciles de criar en control biológico, por ejemplo sobre polillas.",
              ],
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de Chalcidoidea con su hábito o su daño.",
              pairs: [
                {
                  left: "Torymidae",
                  right: "Agallícola y también parasitoide",
                },
                {
                  left: "Eurytomidae",
                  right: "Carpófago importante en guanábana",
                },
                {
                  left: "Pteromalidae",
                  right: "Parasitoide de pupas coartatas y de Diaphorina citri",
                },
                {
                  left: "Eucharitidae",
                  right: "Parasitoide de hormigas, los «decapitadores»",
                },
              ],
              explanation:
                "Cada familia de Chalcidoidea tiene un rol propio. Eurytomidae es la que se alimenta de frutos.",
            },
            {
              type: "match",
              prompt:
                "Empareja cada familia de microavispas con su hospedante o su rol.",
              pairs: [
                {
                  left: "Aphelinidae",
                  right: "Parasitoide clave de la mosca blanca",
                },
                {
                  left: "Trichogrammatidae",
                  right:
                    "Parasitoide idiobionte de huevos, útil en control biológico",
                },
                {
                  left: "Mymaridae",
                  right: "Parasitoide que puede ser hiperparasitoide",
                },
                {
                  left: "Evaniidae",
                  right: "Parasitoide de ootecas de cucarachas",
                },
              ],
              explanation:
                "Todas son parasitoides, y cada una con un hospedante o un rol distinto.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué parasitan los Eucharitidae?",
              options: [
                "Hormigas, a las que consumen por dentro y emergen por la cabeza",
                "Ootecas de cucarachas",
                "Huevos de polillas",
                "Pupas coartatas de moscas",
              ],
              answer: 0,
              explanation: "Por eso se les llama «decapitadores de hormigas».",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué significa que los Trichogrammatidae sean parasitoides idiobiontes de huevos?",
              options: [
                "No permiten que el hospedante siga su desarrollo",
                "Mantienen vivo al hospedante mientras se desarrollan",
                "Parasitan a otros parasitoides",
                "Se alimentan de agallas",
              ],
              answer: 0,
              explanation:
                "Los parasitoides de huevos son el ejemplo de idiobiontes. Son fáciles de criar y muy usados en control biológico.",
            },
            {
              type: "multiple-choice",
              prompt: "¿Qué hábito tiene Torymidae?",
              options: [
                "Agallícola y también parasitoide",
                "Solo carpófago en guanábana",
                "Parasitoide de hormigas",
                "Parasitoide de ootecas de cucarachas",
              ],
              answer: 0,
              explanation:
                "Se alimenta de la agalla y también está registrada como parasitoide.",
            },
            {
              type: "multiple-choice",
              prompt: "¿En qué cultivo es un carpófago importante Eurytomidae?",
              options: ["Guanábana", "Arroz", "Algodón", "Cacao"],
              answer: 0,
              explanation:
                "Es un carpófago importante en guanábana, aunque el grupo también tiene parasitoides y fitófagos.",
            },
            {
              type: "multiple-choice",
              prompt:
                "¿Qué familia de Parasitica es parasitoide de ootecas de cucarachas?",
              options: [
                "Evaniidae, las avispas bandera",
                "Scelionidae",
                "Platygastridae",
                "Mymarommatidae",
              ],
              answer: 0,
              explanation:
                "Evaniidae tiene el metasoma insertado en el propodeo, lo que le da flexibilidad para moverlo.",
            },
            {
              type: "fill-blank",
              prompt: "Los Eucharitidae son parasitoides de ___.",
              answer: "hormigas",
              accepted: ["hormigas", "hormiga"],
              explanation: "Son los «decapitadores de hormigas».",
            },
          ],
        },
      ],
    },
    // =========================================================================
    // COLEOPTERA
    // Una lección de identificación: ordenar los caracteres hasta cada familia.
    // =========================================================================
    {
      id: "coleoptera",
      title: "Coleoptera",
      lessons: [
        {
          id: "col-identificacion",
          title: "Identificación",
          icon: "🔎",
          exercises: [
            {
              type: "info",
              title: "Coleoptera: caracteres del orden",
              bullets: [
                "Coleoptera significa «alas en forma de estuche». Las alas anteriores se endurecen y forman los élitros, que se unen en una línea media dorsal.",
                "Las alas posteriores son membranosas, de dos a tres veces el tamaño del élitro, con venación muy reducida.",
                "El aparato bucal es masticador y hay gula, o sutura gular en los curculiónidos.",
                "El abdomen está compactado ventralmente: tiene 5 ventritos visibles frente a 7 u 8 urotergitos dorsales.",
                "El desarrollo es holometábolo, con pupa exarata.",
                "Los subórdenes Archostemata (35 especies) y Myxophaga (65 especies) son extremadamente raros en agrosistemas.",
              ],
            },
            {
              type: "info",
              title: "Los dos subórdenes de Coleoptera",
              bullets: [
                "1. Adephaga: la metacoxa divide el primer ventrito, el metatrocánter tiene forma de «frijolito» y la fórmula tarsomeral es 5-5-5. Todas sus larvas son campodeiformes y depredadoras. Terrestres: Carabidae y Cicindelidae. Acuáticos: Dytiscidae y Gyrinidae.",
                "2. Polyphaga: el primer ventrito es entero, el metatrocánter es pequeño y la metacoxa es proporcional al cuerpo. Acuático: Hydrophilidae. Antena lamelada: Passalidae, Melolonthidae y Scarabaeidae.",
                "Polyphaga, otros bloques: heterómeros 5-5-4 (Tenebrionidae); criptopentámeros (Curculionidae, Chrysomelidae y Cerambycidae); criptotetrámeros (Coccinellidae); élitros cortos (Staphylinidae); y homómeros de 5, de cuerpo blando o con salto (Cantharidae, Lampyridae, Lycidae y Elateridae).",
              ],
            },
            {
              type: "info",
              title: "Cómo se identifica una familia de Coleoptera",
              bullets: [
                "Se avanza de lo más general a lo más específico: orden, suborden, bloque y familia.",
                "Primero se observa la metapata y el abdomen en vista ventral: si la metacoxa divide el primer ventrito, es Adephaga; si el primer ventrito es entero, es Polyphaga.",
                "En Polyphaga se mira la antena (lamelada o no), la fórmula tarsomeral (5-5-4, criptopentámera, criptotetrámera u homómera de 5) y el largo de los élitros.",
                "Al final se revisan los caracteres propios de cada familia, como el rostro, el estrígilo, el canto frontal o el palpo securiforme.",
                "Cada pregunta pide ordenar esos caracteres, del primero al último, hasta llegar a una familia.",
              ],
            },
            {
              images: [
                {
                  src: "./images/Carabidae.png",
                  alt: "Fotografía 1 de 2 de la familia Carabidae.",
                },
                {
                  src: "./images/Carabidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Carabidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Carabidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Metacoxa que divide el primer ventrito, metatrocánter «frijolito» y fórmula 5-5-5: Adephaga",
                "Terrestres, de patas corredoras",
                "Estrígilo en la protibia, mandíbulas triangulares e inserción antenal bajo los ojos: Carabidae",
              ],
              explanation:
                "Carabidae es terrestre y tiene el estrígilo completo en la protibia (hueco, espuela y cepillo de setas), que limpia las antenas. Sus mandíbulas son más triangulares y las antenas se insertan justo encima de las mandíbulas y debajo de los ojos.",
            },
            {
              images: [
                {
                  src: "./images/Cicindelidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Cicindelidae.",
                },
                {
                  src: "./images/Cicindelidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Cicindelidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cicindelidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Metacoxa que divide el primer ventrito, metatrocánter «frijolito» y fórmula 5-5-5: Adephaga",
                "Terrestres, de patas corredoras",
                "Ojos muy grandes, mandíbulas muy pronunciadas e inserción antenal más arriba que en Carabidae: Cicindelidae",
              ],
              explanation:
                "Se separa de Carabidae por los ojos muy grandes («ojones»), las mandíbulas muy pronunciadas y la inserción antenal más arriba. Puede tener borde pronotal, por eso no se debe confiar solo en el estrígilo.",
            },
            {
              image: {
                src: "./images/Dytiscidae.png",
                alt: "Fotografía de la familia Dytiscidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Dytiscidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Metacoxa que divide el primer ventrito, metatrocánter «frijolito» y fórmula 5-5-5: Adephaga",
                "Acuáticos, de patas nadadoras con setas y placa metacoxal gigante",
                "Dos ojos compuestos grandes y normales, y antenas filiformes alargadas: Dytiscidae",
              ],
              explanation:
                "Dytiscidae tiene dos ojos compuestos grandes y normales, sin división por un canto frontal, y antenas alargadas. Gyrinidae, en cambio, parece tener cuatro ojos.",
            },
            {
              image: {
                src: "./images/Gyrinidae.png",
                alt: "Fotografía de la familia Gyrinidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Gyrinidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Metacoxa que divide el primer ventrito, metatrocánter «frijolito» y fórmula 5-5-5: Adephaga",
                "Acuáticos, de patas nadadoras",
                "Canto frontal que da la impresión de 4 ojos y antenas cortas y gruesas: Gyrinidae",
              ],
              explanation:
                "El canto frontal, una expansión de la gena que recubre el ojo, da la impresión de cuatro ojos. En el campo giran y brincan en la superficie del agua.",
            },
            {
              images: [
                {
                  src: "./images/Hydrophilidae.jpg",
                  alt: "Fotografía 1 de 2 de la familia Hydrophilidae.",
                },
                {
                  src: "./images/Hydrophilidae1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Hydrophilidae.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Hydrophilidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Acuático, de patas nadadoras",
                "Palpos maxilares más largos que la antena corta y espina esternal: Hydrophilidae",
              ],
              explanation:
                "Es el acuático de Polyphaga. Sus palpos maxilares, de 3 segmentos, son más largos que las antenas, que son cortas y claviformes, y con frecuencia tiene una espina esternal entre la propata y la mesopata.",
            },
            {
              image: {
                src: "./images/Passalidae.png",
                alt: "Fotografía de la familia Passalidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Passalidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Antenas lameladas: Scarabaeoidea",
                "Cuerpo alargado y deprimido, con una constricción entre el pronoto y los élitros",
                "Élitros estriados, cuerno pequeño en la cabeza y antena lamelada que no se cierra: Passalidae",
              ],
              explanation:
                "A diferencia de los otros Scarabaeoidea, la antena lamelada no se puede cerrar: tiene lamelas gruesas y separadas, como un peine. Tiene patas cavadoras y estridula cuando se le manipula.",
            },
            {
              image: {
                src: "./images/Melolonthidae.png",
                alt: "Fotografía de la familia Melolonthidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Melolonthidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Antenas lameladas: Scarabaeoidea",
                "Antena lamelada capaz de cerrarse",
                "Cuerpo muy corto y ancho, con tórax de proporción similar a la del abdomen en vista ventral: Melolonthidae (larvas rizófagas, «chizas»)",
              ],
              explanation:
                "Según el criterio del curso se separa de Scarabaeidae. Tiene espiráculos visibles en la parte apical bajo los élitros. Sus larvas son escarabeiformes («chizas»): blancas, en forma de C, hipognatas y rizófagas.",
            },
            {
              image: {
                src: "./images/Scarabaeidae.jpg",
                alt: "Fotografía de la familia Scarabaeidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Scarabaeidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Antenas lameladas: Scarabaeoidea",
                "Antena lamelada capaz de cerrarse",
                "Tórax de mayor proporción que el abdomen en vista ventral y clípeo en forma de cucharita: Scarabaeidae",
              ],
              explanation:
                "Comparte la antena lamelada compactable con Melolonthidae, pero en vista ventral su tórax es de mayor proporción que el abdomen y su clípeo tiene forma de cucharita.",
            },
            {
              image: {
                src: "./images/Tenebrionidae.jpg",
                alt: "Fotografía de la familia Tenebrionidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tenebrionidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula tarsomeral 5-5-4: heterómeros",
                "Canto frontal que solapa parcialmente el ojo, como una cachucha: Tenebrionidae (plaga de granos almacenados)",
              ],
              explanation:
                "Los heterómeros tienen 5 tarsómeros en la propata y la mesopata, y 4 en la metapata. Tenebrio molitor es plaga de granos almacenados.",
            },
            {
              image: {
                src: "./images/Curculionidae.JPG",
                alt: "Fotografía de la familia Curculionidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Curculionidae (verdaderos gorgojos o picudos), del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula criptopentámera: 5-5-5 con el 4° tarsómero oculto bajo un 3° en forma de corazón",
                "Cabeza prolongada en un rostro y sutura gular en lugar de gula",
                "Antenas geniculadas y clavadas, con el escapo muy largo en un escrobo antenal: Curculionidae",
              ],
              explanation:
                "Tiene rostro, con el aparato bucal en el ápice, y sutura gular en lugar de gula. La larva es curculioniforme: eucéfala, ápoda y no arqueada en C. Incluye Scolytinae (Hypothenemus, la broca del café), Entiminae (Compsus) y gorgojos de rostro largo como Rhynchophorus palmarum, Sitophilus oryzae, Premnotrypes y Elaeidobius kamerunicus, el polinizador.",
            },
            {
              image: {
                src: "./images/Chrysomelidae.png",
                alt: "Fotografía de la familia Chrysomelidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Chrysomelidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula criptopentámera: 5-5-5 con el 4° tarsómero oculto bajo un 3° en forma de corazón",
                "Antenas filiformes, sin clava, más cortas que la mitad del cuerpo",
                "Metafémur usualmente muy ancho: Chrysomelidae (fitófago)",
              ],
              explanation:
                "A diferencia de Cerambycidae, las antenas son cortas. Su hábito es fitófago: filófagos esqueletizadores, perforadores y espermófagos (Diabrotica, Cerotoma, Epitrix). Lycidae puede parecérsele por las antenas aserradas, pero es homómera de 5 y de élitros blandos y reticulados.",
            },
            {
              image: {
                src: "./images/Cerambycidae.jpg",
                alt: "Fotografía de la familia Cerambycidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cerambycidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula criptopentámera: 5-5-5 con el 4° tarsómero oculto bajo un 3° en forma de corazón",
                "Antenas muy largas, generalmente más largas que la mitad del cuerpo",
                "Ojos escotados o reniformes que rodean la inserción antenal: Cerambycidae",
              ],
              explanation:
                "Comparte la fórmula criptopentámera con Chrysomelidae y Curculionidae, pero se reconoce por las antenas muy largas, con algunas excepciones, y por los ojos escotados alrededor de la fosa antenal.",
            },
            {
              image: {
                src: "./images/Coccinellidae.JPG",
                alt: "Fotografía de la familia Coccinellidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Coccinellidae (mariquitas), del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula criptotetrámera: 4-4-4 con el 3° tarsómero oculto bajo el 4° en forma de corazón",
                "Cuerpo en forma de domo y antena corta clavada",
                "Palpo maxilar securiforme, en forma de hacha: Coccinellidae (mayormente depredador)",
              ],
              explanation:
                "El último palpómero maxilar, muy ensanchado y truncado, tiene forma de hacha. Son mayormente depredadores (Cycloneda sanguinea) y algunas especies son filófagas en solanáceas. Endomychidae y Erotylidae también tienen tarso criptotetrámero y forma de domo.",
            },
            {
              image: {
                src: "./images/Staphylinidae.JPG",
                alt: "Fotografía de la familia Staphylinidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Staphylinidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula tarsomeral homómera de 5, o variable según el grupo",
                "Élitros cortos que dejan expuestos 2 o 3 segmentos abdominales: Staphylinidae (depredador)",
              ],
              explanation:
                "Se diferencia de Nitidulidae por la cantidad de segmentos abdominales que dejan expuestos los élitros. Su hábito es depredador.",
            },
            {
              image: {
                src: "./images/Cantharidae.JPG",
                alt: "Fotografía de la familia Cantharidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Cantharidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula homómera de 5, de cuerpo blando o con mecanismo de salto",
                "Pronoto variable, cuadrado o trapezoidal",
                "Cabeza siempre visible dorsalmente y élitros blandos y lisos: Cantharidae (depredador)",
              ],
              explanation:
                "Comparte con Lampyridae la fórmula homómera de 5, pero en Cantharidae la cabeza siempre se ve desde arriba. Su hábito es depredador. Se separa de Lycidae porque sus mesocoxas son contiguas o casi contiguas y sus élitros no son reticulados.",
            },
            {
              image: {
                src: "./images/Lampyridae.jpg",
                alt: "Fotografía de la familia Lampyridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Lampyridae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula homómera de 5, de cuerpo blando o con mecanismo de salto",
                "Pronoto semicircular que se extiende sobre la cabeza, que no se ve dorsalmente",
                "Urómeros fotógenos ventrales y epipleura elitral sobresaliente: Lampyridae",
              ],
              explanation:
                "A diferencia de Cantharidae, el pronoto semicircular tapa la cabeza. Los urómeros fotógenos, ventrales y claros en los últimos segmentos de las hembras, producen la luz. Se separa de Lycidae porque sus mesocoxas son contiguas o casi contiguas y sus élitros no son reticulados.",
            },
            {
              type: "info",
              title: "Lycidae: élitros reticulados y cómo no confundirla",
              bullets: [
                "Élitros: tienen una red peculiar de líneas elevadas (esculturación reticulada), con las crestas longitudinales más marcadas que las transversales (Calopteron terminale). Donde la red es menos evidente, los élitros son al menos débilmente costados.",
                "Forma y consistencia: son escarabajos alargados, de élitros blandos, de 5 a 18 mm. En algunas especies los élitros se ensanchan ligeramente hacia atrás.",
                "Color y aposematismo: la mayoría son negruzcos, pero muchas especies son rojas, negras o amarillas, como Calopteron reticulatum, de élitros amarillos con la mitad posterior y una banda transversal anterior negras. Parecen desagradables para los depredadores y su patrón es imitado por ciertos Cerambycidae y algunas polillas Arctiidae.",
                "Frente a Lampyridae y Cantharidae: Lycidae tiene las mesocoxas claramente separadas, los élitros reticulados o costados, el fémur o la tibia comprimidos y el pronoto con una carina, un surco o una celda media longitudinal bien definida. Lampyridae y Cantharidae tienen las mesocoxas contiguas o casi contiguas, los élitros no reticulados, el fémur y la tibia rara vez comprimidos y el pronoto rara vez con carina, surco o celda media.",
                "Frente a Chrysomelidae: puede parecerse por las antenas aserradas, pero la fórmula tarsomeral de Lycidae es homómera de 5 (5-5-5), no criptopentámera, y sus élitros son blandos y reticulados, no de cutícula endurecida.",
                "Hábito: los adultos viven sobre el follaje y los troncos, usualmente en zonas boscosas, y se alimentan de jugos de materia vegetal en descomposición y ocasionalmente de otros insectos. Las larvas son depredadoras.",
              ],
            },
            {
              image: {
                src: "./images/Lycidae.jpg",
                alt: "Fotografía de la familia Lycidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Lycidae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula homómera de 5, de cuerpo blando o con mecanismo de salto",
                "Escarabajos alargados de élitros blandos, de 5 a 18 mm",
                "Élitros reticulados o costados, mesocoxas separadas y pronoto con carina, surco o celda media longitudinal: Lycidae (larvas depredadoras)",
              ],
              explanation:
                "Lycidae se separa de Lampyridae y Cantharidae porque sus mesocoxas están claramente separadas, sus élitros son reticulados o costados y el pronoto tiene una carina, un surco o una celda media longitudinal. Los adultos viven sobre el follaje y los troncos, y se alimentan de jugos de materia vegetal en descomposición y, ocasionalmente, de otros insectos. Las larvas son depredadoras.",
            },
            {
              image: {
                src: "./images/Elateridae.jpg",
                alt: "Fotografía de la familia Elateridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Elateridae, del primero al último.",
              items: [
                "Élitros con línea media, alas posteriores membranosas y aparato bucal masticador: Coleoptera",
                "Primer ventrito entero, metatrocánter pequeño y metacoxa proporcional: Polyphaga",
                "Fórmula homómera de 5, de cuerpo blando o con mecanismo de salto",
                "Proyecciones laterales posteriores agudas en el pronoto",
                "Espina prosternal que encaja en una cavidad mesosternal, para saltar con un «clic»: Elateridae (larvas rizófagas, «gusanos de alambre»)",
              ],
              explanation:
                "El mecanismo de salto es ventral: la espina del prosterno encaja en la cavidad del mesosterno. Algunos, los «cucuyos», tienen órganos fotógenos. Las larvas son elateriformes: esclerotizadas, los «gusanos de alambre».",
            },
          ],
        },
        {
          id: "col-foto",
          title: "Reconocimiento por foto",
          icon: "📷",
          shuffle: true,
          exercises: [
            {
              type: "info",
              title: "Reconocimiento por foto",
              bullets: [
                "Verás la foto de un insecto de Coleoptera. Escribe el nombre de su familia.",
                "Al responder, verás un breve resumen de sus caracteres diagnósticos.",
                "Si la foto trae dos imágenes, ambas son del mismo grupo.",
              ],
            },
            {
              images: [
                {
                  src: "./images/Carabidae.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Carabidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Carabidae",
              accepted: ["Carabidae"],
              explanation:
                "Es Carabidae. Grupo: Coleoptera, Adephaga. Caracteres diagnósticos: terrestres, de patas corredoras; estrígilo en la protibia, mandíbulas triangulares e inserción antenal bajo los ojos.",
            },
            {
              images: [
                {
                  src: "./images/Cicindelidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Cicindelidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Cicindelidae",
              accepted: ["Cicindelidae"],
              explanation:
                "Es Cicindelidae. Grupo: Coleoptera, Adephaga. Caracteres diagnósticos: terrestres, de patas corredoras; ojos muy grandes, mandíbulas muy pronunciadas e inserción antenal más arriba que en Carabidae.",
            },
            {
              image: {
                src: "./images/Dytiscidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Dytiscidae",
              accepted: ["Dytiscidae"],
              explanation:
                "Es Dytiscidae. Grupo: Coleoptera, Adephaga. Caracteres diagnósticos: acuáticos, de patas nadadoras con setas y placa metacoxal gigante; dos ojos compuestos grandes y normales, y antenas filiformes alargadas.",
            },
            {
              image: {
                src: "./images/Gyrinidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Gyrinidae",
              accepted: ["Gyrinidae"],
              explanation:
                "Es Gyrinidae. Grupo: Coleoptera, Adephaga. Caracteres diagnósticos: acuáticos, de patas nadadoras; canto frontal que da la impresión de 4 ojos y antenas cortas y gruesas.",
            },
            {
              images: [
                {
                  src: "./images/Hydrophilidae.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Hydrophilidae1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Hydrophilidae",
              accepted: ["Hydrophilidae"],
              explanation:
                "Es Hydrophilidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: acuático, de patas nadadoras; palpos maxilares más largos que la antena corta y espina esternal.",
            },
            {
              image: {
                src: "./images/Passalidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Passalidae",
              accepted: ["Passalidae"],
              explanation:
                "Es Passalidae. Grupo: Coleoptera, Polyphaga, Scarabaeoidea. Caracteres diagnósticos: cuerpo alargado y deprimido, con una constricción entre el pronoto y los élitros; élitros estriados, cuerno pequeño en la cabeza y antena lamelada que no se cierra.",
            },
            {
              image: {
                src: "./images/Melolonthidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Melolonthidae",
              accepted: ["Melolonthidae"],
              explanation:
                "Es Melolonthidae. Grupo: Coleoptera, Polyphaga, Scarabaeoidea. Caracteres diagnósticos: antena lamelada capaz de cerrarse; cuerpo muy corto y ancho, con tórax de proporción similar a la del abdomen en vista ventral.",
            },
            {
              image: {
                src: "./images/Scarabaeidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Scarabaeidae",
              accepted: ["Scarabaeidae"],
              explanation:
                "Es Scarabaeidae. Grupo: Coleoptera, Polyphaga, Scarabaeoidea. Caracteres diagnósticos: antena lamelada capaz de cerrarse; tórax de mayor proporción que el abdomen en vista ventral y clípeo en forma de cucharita.",
            },
            {
              image: {
                src: "./images/Tenebrionidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Tenebrionidae",
              accepted: ["Tenebrionidae"],
              explanation:
                "Es Tenebrionidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula tarsomeral 5-5-4; canto frontal que solapa parcialmente el ojo, como una cachucha.",
            },
            {
              image: {
                src: "./images/Curculionidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Curculionidae",
              accepted: ["Curculionidae"],
              explanation:
                "Es Curculionidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula criptopentámera; cabeza prolongada en un rostro y sutura gular en lugar de gula; antenas geniculadas y clavadas, con el escapo muy largo en un escrobo antenal.",
            },
            {
              image: {
                src: "./images/Chrysomelidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Chrysomelidae",
              accepted: ["Chrysomelidae"],
              explanation:
                "Es Chrysomelidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula criptopentámera; antenas filiformes, sin clava, más cortas que la mitad del cuerpo; metafémur usualmente muy ancho.",
            },
            {
              image: {
                src: "./images/Cerambycidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Cerambycidae",
              accepted: ["Cerambycidae"],
              explanation:
                "Es Cerambycidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula criptopentámera; antenas muy largas, generalmente más largas que la mitad del cuerpo; ojos escotados o reniformes que rodean la inserción antenal.",
            },
            {
              image: {
                src: "./images/Coccinellidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Coccinellidae",
              accepted: ["Coccinellidae"],
              explanation:
                "Es Coccinellidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula criptotetrámera; cuerpo en forma de domo y antena corta clavada; palpo maxilar securiforme, en forma de hacha.",
            },
            {
              image: {
                src: "./images/Staphylinidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Staphylinidae",
              accepted: ["Staphylinidae"],
              explanation:
                "Es Staphylinidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula tarsomeral homómera de 5, o variable según el grupo; élitros cortos que dejan expuestos 2 o 3 segmentos abdominales.",
            },
            {
              image: {
                src: "./images/Cantharidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Cantharidae",
              accepted: ["Cantharidae"],
              explanation:
                "Es Cantharidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula homómera de 5, de cuerpo blando o con mecanismo de salto; pronoto variable, cuadrado o trapezoidal; cabeza siempre visible dorsalmente y élitros blandos y lisos.",
            },
            {
              image: {
                src: "./images/Lampyridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Lampyridae",
              accepted: ["Lampyridae"],
              explanation:
                "Es Lampyridae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula homómera de 5, de cuerpo blando o con mecanismo de salto; pronoto semicircular que se extiende sobre la cabeza, que no se ve dorsalmente; urómeros fotógenos ventrales y epipleura elitral sobresaliente.",
            },
            {
              image: {
                src: "./images/Lycidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Lycidae",
              accepted: ["Lycidae"],
              explanation:
                "Es Lycidae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula homómera de 5, de cuerpo blando o con mecanismo de salto; escarabajos alargados de élitros blandos, de 5 a 18 mm; élitros reticulados o costados, mesocoxas separadas y pronoto con carina, surco o celda media longitudinal.",
            },
            {
              image: {
                src: "./images/Elateridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de Coleoptera es este insecto? Escribe su nombre.",
              answer: "Elateridae",
              accepted: ["Elateridae"],
              explanation:
                "Es Elateridae. Grupo: Coleoptera, Polyphaga. Caracteres diagnósticos: fórmula homómera de 5, de cuerpo blando o con mecanismo de salto; proyecciones laterales posteriores agudas en el pronoto; espina prosternal que encaja en una cavidad mesosternal, para saltar con un «clic».",
            },
          ],
        },
      ],
    },
    // =========================================================================
    // ÓRDENES MENORES
    // Una lección de identificación: ordenar los caracteres hasta cada orden o familia.
    // =========================================================================
    {
      id: "menores",
      title: "Órdenes menores",
      lessons: [
        {
          id: "men-identificacion",
          title: "Identificación",
          icon: "🔎",
          exercises: [
            {
              type: "info",
              title: "Órdenes menores: el panorama",
              bullets: [
                "Los hexápodos de los órdenes menores se agrupan en cuatro bloques.",
                "1. No insectos (Entognatha): aparato bucal interno y mandíbulas monocondílicas, sin acetábulo. Collembola, Protura y Diplura.",
                "2. Insectos basales, sin alas o paleópteros: ápteros (Archaeognatha y Thysanura) y Palaeoptera, que no pliegan las alas (Ephemeroptera y Odonata, con Anisoptera y Zygoptera).",
                "3. Neoptera hemimetábolos: Polyneoptera (Plecoptera, Embioptera, Zoraptera, Dermaptera, Orthoptera, Phasmatodea, Mantodea y Blattodea) y Paraneoptera menor (Psocoptera, Phthiraptera y Thysanoptera).",
                "4. Holometábolos menores, con huevo, larva, pupa y adulto: Neuroptera, Megaloptera, Strepsiptera, Mecoptera y Siphonaptera.",
                "En Odonata, Dermaptera y Orthoptera la clase desciende hasta caracteres de familia. En los demás órdenes se identifica el orden.",
              ],
            },
            {
              type: "info",
              title: "Rasgos que separan los bloques",
              bullets: [
                "Entognatha: mandíbulas monocondílicas, insertadas por un solo cóndilo. En el resto de los insectos aparece el acetábulo mandibular y las mandíbulas son dicondílicas.",
                "Ápteros basales: tres filamentos caudales, dos cercos y un epiprocto alargado.",
                "Palaeoptera: no pliegan las alas sobre el abdomen por carecer del esclerito correspondiente.",
                "Polyneoptera: ala anterior tipo tegmina y ala posterior membranosa con la región anal muy desarrollada, en forma de abanico.",
                "Odonata: depredadores adultos y náyades, estas con el labio modificado en forma de cuchara. Las alas tienen abundantes venas longitudinales y la cópula es «en forma de corazón».",
                "Orthoptera: Ensifera tiene antenas muy alargadas y tímpano en la protibia. Caelifera tiene antenas cortas y no tiene tímpano en la protibia.",
              ],
            },
            {
              type: "info",
              title: "Cómo se identifica un orden menor o su familia",
              bullets: [
                "Se avanza de lo más general a lo más específico: hexápodo, bloque, orden, suborden y familia.",
                "Primero se revisa el aparato bucal y la mandíbula, para separar los no insectos de los insectos verdaderos.",
                "Después, si hay alas, si se pliegan y si el desarrollo es hemimetábolo u holometábolo.",
                "En Odonata, Dermaptera y Orthoptera se sigue hasta familia con los caracteres de las alas, los cercos y las antenas.",
                "Cada pregunta pide ordenar esos caracteres, del primero al último, hasta llegar al orden o a la familia.",
              ],
            },
            {
              images: [
                {
                  src: "./images/Collembola.jpg",
                  alt: "Fotografía 1 de 2 de la familia Collembola.",
                },
                {
                  src: "./images/Collembola1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Collembola.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Collembola, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Aparato bucal interno y mandíbulas monocondílicas, sin acetábulo: Entognatha (no insectos)",
                "Fúrcula y retináculo ventrales, para saltos de gran alcance: Collembola (micófago y saprófago)",
              ],
              explanation:
                "Collembola es un hexápodo no insecto, con aparato bucal interno. La fúrcula y el retináculo ventrales le permiten saltar. Son micófagos y saprófagos clave en los suelos.",
            },
            {
              image: {
                src: "./images/Protura.png",
                alt: "Fotografía de la familia Protura.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Protura, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Aparato bucal interno y mandíbulas monocondílicas, sin acetábulo: Entognatha (no insectos)",
                "Sin antenas funcionales: usan las patas delanteras como órganos sensoriales y caminan solo sobre las meso y metapatas",
                "Más de 11 segmentos abdominales, con un segmento más en cada muda: Protura",
              ],
              explanation:
                "Protura carece de antenas funcionales y usa las patas delanteras como órganos sensoriales. Tiene más de 11 segmentos abdominales y suma uno en cada muda.",
            },
            {
              image: {
                src: "./images/Diplura.jpg",
                alt: "Fotografía de la familia Diplura.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Diplura, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Aparato bucal interno y mandíbulas monocondílicas, sin acetábulo: Entognatha (no insectos)",
                "Sin ojos",
                "Un par de cercos en la parte posterior del abdomen: Diplura (saprófago)",
              ],
              explanation:
                "Diplura no tiene ojos, es saprófago y lleva un par de cercos en el extremo posterior del abdomen.",
            },
            {
              image: {
                src: "./images/Archaeognatha.jpg",
                alt: "Fotografía de la familia Archaeognatha.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Archaeognatha, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Sin alas, con tres filamentos caudales (2 cercos y epiprocto alargado): ápteros basales",
                "Cuerpo «jorobadito» con cercos laterales divergentes respecto al epiprocto central: Archaeognatha",
              ],
              explanation:
                "Los ápteros basales tienen tres filamentos caudales. En Archaeognatha el cuerpo es «jorobadito» y los cercos laterales divergen del epiprocto.",
            },
            {
              image: {
                src: "./images/Thysanura.jpg",
                alt: "Fotografía de la familia Thysanura.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Thysanura (pescaditos de plata), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Sin alas, con tres filamentos caudales (2 cercos y epiprocto alargado): ápteros basales",
                "Cuerpo deprimido dorsoventralmente con los tres filamentos caudales rectos y en paralelo: Thysanura",
              ],
              explanation:
                "Thysanura, los «pescaditos de plata», tiene el cuerpo deprimido y los tres filamentos caudales rectos y alineados en paralelo.",
            },
            {
              images: [
                {
                  src: "./images/Ephemeroptera.png",
                  alt: "Fotografía 1 de 2 de la familia Ephemeroptera.",
                },
                {
                  src: "./images/Ephemeroptera1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Ephemeroptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Ephemeroptera, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que no pueden plegar las alas sobre el abdomen: Palaeoptera",
                "Adultos de vida efímera, con alas que no se pliegan hacia atrás: Ephemeroptera",
              ],
              explanation:
                "Los Palaeoptera no pliegan las alas sobre el abdomen porque carecen del esclerito correspondiente. Ephemeroptera se reconoce por los adultos de vida efímera.",
            },
            {
              image: {
                src: "./images/Aeshnidae.png",
                alt: "Fotografía de la familia Aeshnidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Aeshnidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que no pueden plegar las alas sobre el abdomen: Palaeoptera",
                "Depredadores con náyade de labio en cuchara, alas con muchas venas longitudinales y cópula en forma de corazón: Odonata",
                "Alas extendidas lateralmente en reposo: Anisoptera (libélulas)",
                "Triángulos alares de ambas alas orientados hacia el mismo lado y ojos holópticos: Aeshnidae (depredador)",
              ],
              explanation:
                "Dentro de Anisoptera, Aeshnidae tiene los triángulos de las alas anterior y posterior hacia el mismo lado y los ojos holópticos, que parecen uno solo.",
            },
            {
              image: {
                src: "./images/Gomphidae.png",
                alt: "Fotografía de la familia Gomphidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Gomphidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que no pueden plegar las alas sobre el abdomen: Palaeoptera",
                "Depredadores con náyade de labio en cuchara, alas con muchas venas longitudinales y cópula en forma de corazón: Odonata",
                "Alas extendidas lateralmente en reposo: Anisoptera (libélulas)",
                "Triángulos alares orientados hacia el mismo lado y ojos dicópticos, separados: Gomphidae (depredador)",
              ],
              explanation:
                "Comparte con Aeshnidae los triángulos alares hacia el mismo lado, pero sus ojos son dicópticos, es decir, separados.",
            },
            {
              image: {
                src: "./images/Libellulidae.png",
                alt: "Fotografía de la familia Libellulidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Libellulidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que no pueden plegar las alas sobre el abdomen: Palaeoptera",
                "Depredadores con náyade de labio en cuchara, alas con muchas venas longitudinales y cópula en forma de corazón: Odonata",
                "Alas extendidas lateralmente en reposo: Anisoptera (libélulas)",
                "Triángulos alares en diferente posición y lazo anal en forma de calcetín en el ala posterior: Libellulidae (depredador)",
              ],
              explanation:
                "A diferencia de Aeshnidae y Gomphidae, los triángulos alares están en diferente posición y el ala posterior tiene un lazo anal en forma de calcetín.",
            },
            {
              image: {
                src: "./images/Coenagrionidae.png",
                alt: "Fotografía de la familia Coenagrionidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Coenagrionidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que no pueden plegar las alas sobre el abdomen: Palaeoptera",
                "Depredadores con náyade de labio en cuchara, alas con muchas venas longitudinales y cópula en forma de corazón: Odonata",
                "Alas juntas sobre el dorso en reposo: Zygoptera (caballitos del diablo)",
                "Pocas venas (2) antes del nodo costal y alas pedunculadas, con la base más delgada: Coenagrionidae (depredador)",
              ],
              explanation:
                "Dentro de Zygoptera, Coenagrionidae tiene pocas venas antes del nodo costal y alas pedunculadas, con la base más delgada que el resto de la lámina.",
            },
            {
              image: {
                src: "./images/Calopterygidae.jpg",
                alt: "Fotografía de la familia Calopterygidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Calopterygidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que no pueden plegar las alas sobre el abdomen: Palaeoptera",
                "Depredadores con náyade de labio en cuchara, alas con muchas venas longitudinales y cópula en forma de corazón: Odonata",
                "Alas juntas sobre el dorso en reposo: Zygoptera (caballitos del diablo)",
                "Muchísimas venas antes del nodo costal y alas gruesas uniformemente desde la base: Calopterygidae (depredador)",
              ],
              explanation:
                "A diferencia de Coenagrionidae, tiene muchísimas venas antes del nodo costal y las alas no son pedunculadas.",
            },
            {
              image: {
                src: "./images/Plecoptera.png",
                alt: "Fotografía de la familia Plecoptera.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Plecoptera, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Ala posterior mucho más amplia que la anterior, con cercos",
                "Abanico anal plegado sobre el abdomen, con las alas en unas tres capas: Plecoptera",
              ],
              explanation:
                "En Plecoptera el ala posterior es mucho más amplia que la anterior. Pliegan el abanico anal sobre el abdomen y las alas quedan en unas tres capas.",
            },
            {
              images: [
                {
                  src: "./images/Embioptera.png",
                  alt: "Fotografía 1 de 2 de la familia Embioptera.",
                },
                {
                  src: "./images/Embioptera1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Embioptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Embioptera (Embiidina), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Seda producida en el basitarso para tejer galerías comunales, donde viven con huevos y ninfas",
                "Cercos asimétricos: Embioptera",
              ],
              explanation:
                "Embioptera teje galerías comunales con la seda de su basitarso, y sus cercos son asimétricos.",
            },
            {
              image: {
                src: "./images/Zoraptera.jpg",
                alt: "Fotografía de la familia Zoraptera.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Zoraptera, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Raros y de suelo",
                "Antenas muy cortas y tarsos de 2 tarsómeros: Zoraptera",
              ],
              explanation:
                "Zoraptera es un orden raro, de suelo, con antenas muy cortas y tarsos de solo dos tarsómeros.",
            },
            {
              image: {
                src: "./images/Forficulidae.jpg",
                alt: "Fotografía de la familia Forficulidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Forficulidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Cercos modificados en forma de tijeras o pinzas: Dermaptera (tijeretas)",
                "Pocos segmentos antenales",
                "Cercos más gruesos en la base que en el extremo caudal: Forficulidae (saprófago o depredador)",
              ],
              explanation:
                "Las familias de Dermaptera se separan por las antenas y los cercos. Forficulidae tiene pocos segmentos antenales y cercos más gruesos en la base.",
            },
            {
              image: {
                src: "./images/Labiidae.jpg",
                alt: "Fotografía de la familia Labiidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Labiidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Cercos modificados en forma de tijeras o pinzas: Dermaptera (tijeretas)",
                "Cercos rectos y triangulares: Labiidae (saprófago o depredador)",
              ],
              explanation:
                "Labiidae se reconoce por los cercos rectos y triangulares.",
            },
            {
              image: {
                src: "./images/Labiduridae.jpg",
                alt: "Fotografía de la familia Labiduridae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Labiduridae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Cercos modificados en forma de tijeras o pinzas: Dermaptera (tijeretas)",
                "Segmentos antenales demasiado largos y cercos rectos: Labiduridae (saprófago o depredador)",
              ],
              explanation:
                "Labiduridae tiene los segmentos antenales demasiado largos y los cercos rectos.",
            },
            {
              image: {
                src: "./images/Tettigoniidae.png",
                alt: "Fotografía de la familia Tettigoniidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tettigoniidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Grillos y langostas, que se separan en dos subórdenes: Orthoptera",
                "Antenas muy alargadas y tímpano en la protibia: Ensifera",
                "Aspecto de hoja y antenas muy largas: Tettigoniidae",
              ],
              explanation:
                "Dentro de Ensifera, Tettigoniidae tiene aspecto de hoja y antenas muy largas.",
            },
            {
              image: {
                src: "./images/Gryllidae.png",
                alt: "Fotografía de la familia Gryllidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Gryllidae (grillos comunes), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Grillos y langostas, que se separan en dos subórdenes: Orthoptera",
                "Antenas muy alargadas y tímpano en la protibia: Ensifera",
                "Grillos comunes: Gryllidae",
              ],
              explanation:
                "El material del curso no da caracteres propios de Gryllidae, solo que son los grillos comunes dentro de Ensifera.",
            },
            {
              image: {
                src: "./images/Gryllotalpidae.png",
                alt: "Fotografía de la familia Gryllotalpidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Gryllotalpidae (grillos topo), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Grillos y langostas, que se separan en dos subórdenes: Orthoptera",
                "Antenas muy alargadas y tímpano en la protibia: Ensifera",
                "Grillos topo: Gryllotalpidae (fitosaprófago de raíces enfermas)",
              ],
              explanation:
                "Los grillos topo son fitosaprófagos: se alimentan de raíces enfermas o en mal estado en las huertas.",
            },
            {
              image: {
                src: "./images/Acrididae.JPG",
                alt: "Fotografía de la familia Acrididae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Acrididae (saltamontes y langostas), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Grillos y langostas, que se separan en dos subórdenes: Orthoptera",
                "Antenas cortas y sin tímpano en la protibia: Caelifera",
                "Saltamontes y langostas, como la «langosta llanera»: Acrididae (plaga de pastos)",
              ],
              explanation:
                "Dentro de Caelifera, Acrididae reúne saltamontes y langostas, plagas importantes en pastos.",
            },
            {
              image: {
                src: "./images/Tetrigidae.JPG",
                alt: "Fotografía de la familia Tetrigidae.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Tetrigidae, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Grillos y langostas, que se separan en dos subórdenes: Orthoptera",
                "Antenas cortas y sin tímpano en la protibia: Caelifera",
                "Pronoto muy alargado hacia atrás sobre el abdomen: Tetrigidae",
              ],
              explanation:
                "Dentro de Caelifera, Tetrigidae tiene el pronoto muy alargado hacia atrás sobre el abdomen.",
            },
            {
              image: {
                src: "./images/Mantodea.jpg",
                alt: "Fotografía de la familia Mantodea.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Mantodea, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Propata raptorial con la procoxa muy alargada y camuflaje con flores u hojas: Mantodea (depredador)",
              ],
              explanation:
                "Todos los Mantodea son depredadores, con la propata raptorial y la procoxa muy alargada. Se camuflan con flores u hojas.",
            },
            {
              image: {
                src: "./images/Phasmatodea.jpg",
                alt: "Fotografía de la familia Phasmatodea.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Phasmatodea (mariapalitos), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Camuflaje extremo",
                "Escotadura o desplazamiento basal en las patas anteriores para alojar la cabeza al estirarlas: Phasmatodea",
              ],
              explanation:
                "Phasmatodea tiene un camuflaje extremo. Las patas anteriores tienen una escotadura o un desplazamiento basal para alojar la cabeza cuando se estiran.",
            },
            {
              image: {
                src: "./images/Blattodea.jpg",
                alt: "Fotografía de la familia Blattodea.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Blattodea (cucarachas y termitas), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Ala anterior tipo tegmina y ala posterior con la región anal en abanico: Polyneoptera",
                "Cucarachas, de patas muy espinosas, o termitas, eusociales con castas: Blattodea (cucarachas saprófagas; termitas xilófagas)",
              ],
              explanation:
                "Las cucarachas tienen las patas muy espinosas, son generalmente saprófagas o plagas domésticas y se dejan a nivel de orden. Las termitas (antes Isoptera) son eusociales, con castas de reproductores alados, obreras y soldados, algunos con proyección nasal, y son xilófagas.",
            },
            {
              images: [
                {
                  src: "./images/Psocoptera.jpg",
                  alt: "Fotografía 1 de 2 de la familia Psocoptera.",
                },
                {
                  src: "./images/Psocoptera1.png",
                  alt: "Fotografía 2 de 2 de la familia Psocoptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Psocoptera (piojos de las plantas o de los libros), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Hemimetábolos del grupo Paraneoptera menor: Paraneoptera",
                "Producen seda sobre cortezas o cultivos: Psocoptera (fitófago, sin daños graves)",
              ],
              explanation:
                "Psocoptera produce seda sobre cortezas o cultivos. Son fitófagos y no causan daños graves.",
            },
            {
              images: [
                {
                  src: "./images/Phthiraptera.jpg",
                  alt: "Fotografía 1 de 2 de la familia Phthiraptera.",
                },
                {
                  src: "./images/Phthiraptera1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Phthiraptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Phthiraptera (piojos parásitos), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Hemimetábolos del grupo Paraneoptera menor: Paraneoptera",
                "Piojos parásitos: Anoplura en humanos, e Ischnocera y Amblycera en aves, como las gallinas: Phthiraptera (parásito)",
              ],
              explanation:
                "En Phthiraptera, Anoplura reúne los piojos de humanos, e Ischnocera y Amblycera los piojos avícolas, como los de las gallinas.",
            },
            {
              images: [
                {
                  src: "./images/Thysanoptera.png",
                  alt: "Fotografía 1 de 2 de la familia Thysanoptera.",
                },
                {
                  src: "./images/Thysanoptera1.png",
                  alt: "Fotografía 2 de 2 de la familia Thysanoptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Thysanoptera (trips), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Alados que pliegan las alas, hemimetábolos: Neoptera",
                "Hemimetábolos del grupo Paraneoptera menor: Paraneoptera",
                "Diminutos, con aparato bucal raspador-lamedor",
                "Alas flecosas: Thysanoptera",
              ],
              explanation:
                "Los trips son diminutos, con aparato bucal raspador-lamedor y alas flecosas. Se dividen por el extremo abdominal en Terebrantia y Tubulifera, este último de abdomen tubular.",
            },
            {
              images: [
                {
                  src: "./images/Neuroptera.png",
                  alt: "Fotografía 1 de 2 de la familia Neuroptera.",
                },
                {
                  src: "./images/Neuroptera1.png",
                  alt: "Fotografía 2 de 2 de la familia Neuroptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Neuroptera, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Metamorfosis completa: huevo, larva, pupa y adulto: Endopterygota",
                "Antenas largas y muy segmentadas, aunque imiten a mantis o libélulas",
                "Larvas con la mandíbula y la maxila unidas en un tubito succionador: Neuroptera (depredador)",
              ],
              explanation:
                "Neuroptera incluye las crisopas, depredadores clave en el control biológico, en especial en frutales. Aunque imiten a mantis o libélulas, se separan de ellas por las antenas largas y muy segmentadas.",
            },
            {
              image: {
                src: "./images/Megaloptera.png",
                alt: "Fotografía de la familia Megaloptera.",
              },
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Megaloptera (matacaballos), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Metamorfosis completa: huevo, larva, pupa y adulto: Endopterygota",
                "Depredadores grandes con mandíbulas muy grandes: Megaloptera (depredador)",
              ],
              explanation:
                "Se les llama «matacaballos», aunque no matan ganado. Son depredadores grandes de mandíbulas muy grandes.",
            },
            {
              images: [
                {
                  src: "./images/Strepsiptera.jpg",
                  alt: "Fotografía 1 de 2 de la familia Strepsiptera.",
                },
                {
                  src: "./images/Strepsiptera1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Strepsiptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Strepsiptera, del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Metamorfosis completa: huevo, larva, pupa y adulto: Endopterygota",
                "Halterios en el mesotórax, no en el metatórax como en Diptera: Strepsiptera (parásito de avispas y abejas)",
              ],
              explanation:
                "Strepsiptera tiene los halterios en el mesotórax, a diferencia de Diptera, donde están en el metatórax. Son parásitos de avispas y abejas.",
            },
            {
              images: [
                {
                  src: "./images/Mecoptera.jpg",
                  alt: "Fotografía 1 de 2 de la familia Mecoptera.",
                },
                {
                  src: "./images/Mecoptera1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Mecoptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Mecoptera (moscas escorpión), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Metamorfosis completa: huevo, larva, pupa y adulto: Endopterygota",
                "Dos pares de alas",
                "Metasoma curvado como una cola de escorpión: Mecoptera",
              ],
              explanation:
                "Las «moscas escorpión» tienen dos pares de alas y el metasoma curvado como una cola de escorpión.",
            },
            {
              images: [
                {
                  src: "./images/Siphonaptera.jpg",
                  alt: "Fotografía 1 de 2 de la familia Siphonaptera.",
                },
                {
                  src: "./images/Siphonaptera1.jpg",
                  alt: "Fotografía 2 de 2 de la familia Siphonaptera.",
                },
              ],
              type: "order",
              prompt:
                "Ordena los caracteres que llevan a Siphonaptera (pulgas), del primero al último.",
              items: [
                "Hexápodo de un orden menor",
                "Mandíbulas dicondílicas, con acetábulo: insectos verdaderos",
                "Metamorfosis completa: huevo, larva, pupa y adulto: Endopterygota",
                "Ápteros, con aparato bucal picador: Siphonaptera",
              ],
              explanation:
                "Siphonaptera, las pulgas, es áptero y tiene aparato bucal picador. El texto del curso se interrumpe en este punto, así que no hay más caracteres.",
            },
          ],
        },
        {
          id: "men-foto",
          title: "Reconocimiento por foto",
          icon: "📷",
          shuffle: true,
          exercises: [
            {
              type: "info",
              title: "Reconocimiento por foto",
              bullets: [
                "Verás la foto de un hexápodo de un orden menor. Escribe el nombre de su orden o, en Odonata, Dermaptera y Orthoptera, de su familia.",
                "Al responder, verás un breve resumen de sus caracteres diagnósticos.",
                "Si la foto trae dos imágenes, ambas son del mismo grupo.",
              ],
            },
            {
              images: [
                {
                  src: "./images/Collembola.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Collembola1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Collembola",
              accepted: ["Collembola"],
              explanation:
                "Es Collembola. Grupo: Hexápodos, Entognatha (no insectos). Caracteres diagnósticos: fúrcula y retináculo ventrales, para saltos de gran alcance.",
            },
            {
              image: {
                src: "./images/Protura.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Protura",
              accepted: ["Protura"],
              explanation:
                "Es Protura. Grupo: Hexápodos, Entognatha (no insectos). Caracteres diagnósticos: sin antenas funcionales; más de 11 segmentos abdominales, con un segmento más en cada muda.",
            },
            {
              image: {
                src: "./images/Diplura.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Diplura",
              accepted: ["Diplura"],
              explanation:
                "Es Diplura. Grupo: Hexápodos, Entognatha (no insectos). Caracteres diagnósticos: sin ojos; un par de cercos en la parte posterior del abdomen.",
            },
            {
              image: {
                src: "./images/Archaeognatha.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Archaeognatha",
              accepted: ["Archaeognatha"],
              explanation:
                "Es Archaeognatha. Grupo: Hexápodos, insectos verdaderos, ápteros basales. Caracteres diagnósticos: cuerpo «jorobadito» con cercos laterales divergentes respecto al epiprocto central.",
            },
            {
              image: {
                src: "./images/Thysanura.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Thysanura",
              accepted: ["Thysanura"],
              explanation:
                "Es Thysanura. Grupo: Hexápodos, insectos verdaderos, ápteros basales. Caracteres diagnósticos: cuerpo deprimido dorsoventralmente con los tres filamentos caudales rectos y en paralelo.",
            },
            {
              images: [
                {
                  src: "./images/Ephemeroptera.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Ephemeroptera1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Ephemeroptera",
              accepted: ["Ephemeroptera"],
              explanation:
                "Es Ephemeroptera. Grupo: Hexápodos, insectos verdaderos, Palaeoptera. Caracteres diagnósticos: adultos de vida efímera, con alas que no se pliegan hacia atrás.",
            },
            {
              image: {
                src: "./images/Aeshnidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Aeshnidae",
              accepted: ["Aeshnidae"],
              explanation:
                "Es Aeshnidae. Grupo: Hexápodos, insectos verdaderos, Palaeoptera, Odonata, Anisoptera. Caracteres diagnósticos: triángulos alares de ambas alas orientados hacia el mismo lado y ojos holópticos.",
            },
            {
              image: {
                src: "./images/Gomphidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Gomphidae",
              accepted: ["Gomphidae"],
              explanation:
                "Es Gomphidae. Grupo: Hexápodos, insectos verdaderos, Palaeoptera, Odonata, Anisoptera. Caracteres diagnósticos: triángulos alares orientados hacia el mismo lado y ojos dicópticos, separados.",
            },
            {
              image: {
                src: "./images/Libellulidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Libellulidae",
              accepted: ["Libellulidae"],
              explanation:
                "Es Libellulidae. Grupo: Hexápodos, insectos verdaderos, Palaeoptera, Odonata, Anisoptera. Caracteres diagnósticos: triángulos alares en diferente posición y lazo anal en forma de calcetín en el ala posterior.",
            },
            {
              image: {
                src: "./images/Coenagrionidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Coenagrionidae",
              accepted: ["Coenagrionidae"],
              explanation:
                "Es Coenagrionidae. Grupo: Hexápodos, insectos verdaderos, Palaeoptera, Odonata, Zygoptera. Caracteres diagnósticos: pocas venas (2) antes del nodo costal y alas pedunculadas, con la base más delgada.",
            },
            {
              image: {
                src: "./images/Calopterygidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Calopterygidae",
              accepted: ["Calopterygidae"],
              explanation:
                "Es Calopterygidae. Grupo: Hexápodos, insectos verdaderos, Palaeoptera, Odonata, Zygoptera. Caracteres diagnósticos: muchísimas venas antes del nodo costal y alas gruesas uniformemente desde la base.",
            },
            {
              image: {
                src: "./images/Plecoptera.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Plecoptera",
              accepted: ["Plecoptera"],
              explanation:
                "Es Plecoptera. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera. Caracteres diagnósticos: ala posterior mucho más amplia que la anterior, con cercos; abanico anal plegado sobre el abdomen, con las alas en unas tres capas.",
            },
            {
              images: [
                {
                  src: "./images/Embioptera.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Embioptera1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Embioptera",
              accepted: ["Embioptera"],
              explanation:
                "Es Embioptera. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera. Caracteres diagnósticos: seda producida en el basitarso para tejer galerías comunales, donde viven con huevos y ninfas; cercos asimétricos.",
            },
            {
              image: {
                src: "./images/Zoraptera.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Zoraptera",
              accepted: ["Zoraptera"],
              explanation:
                "Es Zoraptera. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera. Caracteres diagnósticos: raros y de suelo; antenas muy cortas y tarsos de 2 tarsómeros.",
            },
            {
              image: {
                src: "./images/Forficulidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Forficulidae",
              accepted: ["Forficulidae"],
              explanation:
                "Es Forficulidae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Dermaptera. Caracteres diagnósticos: pocos segmentos antenales; cercos más gruesos en la base que en el extremo caudal.",
            },
            {
              image: {
                src: "./images/Labiidae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Labiidae",
              accepted: ["Labiidae"],
              explanation:
                "Es Labiidae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Dermaptera. Caracteres diagnósticos: cercos rectos y triangulares.",
            },
            {
              image: {
                src: "./images/Labiduridae.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Labiduridae",
              accepted: ["Labiduridae"],
              explanation:
                "Es Labiduridae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Dermaptera. Caracteres diagnósticos: segmentos antenales demasiado largos y cercos rectos.",
            },
            {
              image: {
                src: "./images/Tettigoniidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Tettigoniidae",
              accepted: ["Tettigoniidae"],
              explanation:
                "Es Tettigoniidae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Orthoptera, Ensifera. Caracteres diagnósticos: aspecto de hoja y antenas muy largas.",
            },
            {
              image: {
                src: "./images/Gryllidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Gryllidae",
              accepted: ["Gryllidae"],
              explanation:
                "Es Gryllidae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Orthoptera, Ensifera. Caracteres diagnósticos: grillos comunes.",
            },
            {
              image: {
                src: "./images/Gryllotalpidae.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Gryllotalpidae",
              accepted: ["Gryllotalpidae"],
              explanation:
                "Es Gryllotalpidae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Orthoptera, Ensifera. Caracteres diagnósticos: grillos topo.",
            },
            {
              image: {
                src: "./images/Acrididae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Acrididae",
              accepted: ["Acrididae"],
              explanation:
                "Es Acrididae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Orthoptera, Caelifera. Caracteres diagnósticos: saltamontes y langostas, como la «langosta llanera».",
            },
            {
              image: {
                src: "./images/Tetrigidae.JPG",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿Qué familia de hexápodos es este insecto? Escribe su nombre.",
              answer: "Tetrigidae",
              accepted: ["Tetrigidae"],
              explanation:
                "Es Tetrigidae. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera, Orthoptera, Caelifera. Caracteres diagnósticos: pronoto muy alargado hacia atrás sobre el abdomen.",
            },
            {
              image: {
                src: "./images/Mantodea.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Mantodea",
              accepted: ["Mantodea"],
              explanation:
                "Es Mantodea. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera. Caracteres diagnósticos: propata raptorial con la procoxa muy alargada y camuflaje con flores u hojas.",
            },
            {
              image: {
                src: "./images/Phasmatodea.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Phasmatodea",
              accepted: ["Phasmatodea"],
              explanation:
                "Es Phasmatodea. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera. Caracteres diagnósticos: camuflaje extremo; escotadura o desplazamiento basal en las patas anteriores para alojar la cabeza al estirarlas.",
            },
            {
              image: {
                src: "./images/Blattodea.jpg",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Blattodea",
              accepted: ["Blattodea"],
              explanation:
                "Es Blattodea. Grupo: Hexápodos, insectos verdaderos, Neoptera, Polyneoptera. Caracteres diagnósticos: cucarachas, de patas muy espinosas, o termitas, eusociales con castas.",
            },
            {
              images: [
                {
                  src: "./images/Psocoptera.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Psocoptera1.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Psocoptera",
              accepted: ["Psocoptera"],
              explanation:
                "Es Psocoptera. Grupo: Hexápodos, insectos verdaderos, Neoptera, Paraneoptera menor. Caracteres diagnósticos: producen seda sobre cortezas o cultivos.",
            },
            {
              images: [
                {
                  src: "./images/Phthiraptera.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Phthiraptera1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Phthiraptera",
              accepted: ["Phthiraptera"],
              explanation:
                "Es Phthiraptera. Grupo: Hexápodos, insectos verdaderos, Neoptera, Paraneoptera menor. Caracteres diagnósticos: piojos parásitos: Anoplura en humanos, e Ischnocera y Amblycera en aves, como las gallinas.",
            },
            {
              images: [
                {
                  src: "./images/Thysanoptera.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Thysanoptera1.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Thysanoptera",
              accepted: ["Thysanoptera"],
              explanation:
                "Es Thysanoptera. Grupo: Hexápodos, insectos verdaderos, Neoptera, Paraneoptera menor. Caracteres diagnósticos: diminutos, con aparato bucal raspador-lamedor; alas flecosas.",
            },
            {
              images: [
                {
                  src: "./images/Neuroptera.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Neuroptera1.png",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Neuroptera",
              accepted: ["Neuroptera"],
              explanation:
                "Es Neuroptera. Grupo: Hexápodos, insectos verdaderos, Endopterygota. Caracteres diagnósticos: antenas largas y muy segmentadas, aunque imiten a mantis o libélulas; larvas con la mandíbula y la maxila unidas en un tubito succionador.",
            },
            {
              image: {
                src: "./images/Megaloptera.png",
                alt: "Fotografía del insecto que se debe identificar.",
              },
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Megaloptera",
              accepted: ["Megaloptera"],
              explanation:
                "Es Megaloptera. Grupo: Hexápodos, insectos verdaderos, Endopterygota. Caracteres diagnósticos: depredadores grandes con mandíbulas muy grandes.",
            },
            {
              images: [
                {
                  src: "./images/Strepsiptera.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Strepsiptera1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Strepsiptera",
              accepted: ["Strepsiptera"],
              explanation:
                "Es Strepsiptera. Grupo: Hexápodos, insectos verdaderos, Endopterygota. Caracteres diagnósticos: halterios en el mesotórax, no en el metatórax como en Diptera.",
            },
            {
              images: [
                {
                  src: "./images/Mecoptera.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Mecoptera1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Mecoptera",
              accepted: ["Mecoptera"],
              explanation:
                "Es Mecoptera. Grupo: Hexápodos, insectos verdaderos, Endopterygota. Caracteres diagnósticos: dos pares de alas; metasoma curvado como una cola de escorpión.",
            },
            {
              images: [
                {
                  src: "./images/Siphonaptera.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
                {
                  src: "./images/Siphonaptera1.jpg",
                  alt: "Fotografía del insecto que se debe identificar.",
                },
              ],
              type: "fill-blank",
              prompt:
                "¿A qué orden pertenece este hexápodo? Escribe su nombre.",
              answer: "Siphonaptera",
              accepted: ["Siphonaptera"],
              explanation:
                "Es Siphonaptera. Grupo: Hexápodos, insectos verdaderos, Endopterygota. Caracteres diagnósticos: ápteros, con aparato bucal picador.",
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
