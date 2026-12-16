// TODO LO QUE CAMBIA DE UN LOCAL A OTRO ESTÁ AQUÍ (generado desde _gen/carta.py).
window.LOCAL = {
  // true = propuesta para el dueño: muestra el aviso de "propuesta" y no se indexa en Google.
  demo: true,
  // false = el pedido se abre en WhatsApp SIN número (eliges tú el contacto). Su teléfono (977 66 16 25) es fijo:
  // para recibir pedidos por WhatsApp hace falta su móvil. Cuando lo den, poner el número y pedidosReales: true.
  pedidosReales: false,

  nombre: "La Locanda dei Sapori",
  direccion: "Carrer de Mar, 10-12",
  cp: "43700",
  ciudad: "El Vendrell",
  telefono: "977 66 16 25",
  whatsapp: "",
  facebook: "https://www.facebook.com/LaLocandaElVendrell",
  nota: "4,7",
  resenas: 1299,
  mapa: "La Locanda dei Sapori, Carrer de Mar 10, 43700 El Vendrell",

  // 0 = domingo ... 6 = sábado. null = cerrado. Cada día: franjas [abre, cierra] en horas decimales (16.5 = 16:30). Datos de Google Maps.
  horario: [null, null, [[13,16.5],[20,23.5]], [[13,16.5],[20,23.5]], [[13,16.5],[20,23.5]], [[13,16],[20,23.5]], [[13,16],[20,23.5]]],
  pedidoHoras: ["13:00", "23:00"],

  // Carta copiada de su carta digital (qr.recafy.com). Cada plato: [castellano, catalán, precio, -, descripción es, descripción ca, foto]
  carta: [
   {
    "es": "Sugerencias",
    "ca": "Suggeriments",
    "platos": [
     [
      "Cremoso de ceps con speck crujiente, avellanas y yema frita",
      "Cremoso de ceps amb speck cruixent, avellanes i rovell fregit",
      18.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Boletus a la piemontese",
      "Boletus a la piemontese",
      18.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Carne cruda con ceps frescos y parmigiano",
      "Carn crua amb ceps frescos i parmigiano",
      26.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Braseado de closques con ceps frescos",
      "Braseado de closques amb ceps frescos",
      26.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Spaghetti con almejas y ceps frescos",
      "Spaghetti amb cloïsses i ceps frescos",
      25.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Pizza Boletus",
      "Pizza Boletus",
      19.5,
      null,
      "Crema de pecorino tartufato, guanciale, ceps frescos y rúcula",
      "Crema de pecorino tartufato, guanciale, ceps frescos i rúcula",
      ""
     ],
     [
      "Civet de jabalí con ceps frescos",
      "Civet de senglar amb ceps frescos",
      28.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Pizza la \"Pecora nera\"",
      "Pizza la \"Pecora nera\"",
      19.5,
      null,
      "Crema de pecorino tartufato, scamorza y salsiccia",
      "Crema de pecorino tartufato, scamorza i salsiccia",
      ""
     ],
     [
      "Calamares braseados con cremoso de boniato y avellanas tostadas",
      "Calamars braseados amb cremoso de boniato i avellanes tostadas",
      18.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Tuétano a la brasa con tartare de atún rojo",
      "Moll d'os a la brasa amb tartare de tonyina vermella",
      25.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Civet de jabalí con patatas chafadas",
      "Civet de senglar amb patates xafades",
      24.9,
      null,
      "",
      "",
      "civet"
     ],
     [
      "Bacalao confitado con romero, cremoso de castañas y chips de boniato",
      "Bacallà confitado amb romero, cremoso de castañas i chips de boniato",
      24.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Paccheri con ragù genovese",
      "Paccheri amb ragù genovese",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Carpaccio de pulpo con cítricos mediterráneo",
      "Carpaccio de pop amb cítrics mediterráneo",
      24.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Calzone \"ripieno\" napoletano",
      "Calzone \"ripieno\" napoletano",
      15.9,
      null,
      "Ricotta, provola, salame, parmigiano, tomate",
      "Ricotta, provola, salame, parmigiano, tomàquet",
      ""
     ],
     [
      "Carne cruda de angus con pecorino tartufato",
      "Carn crua de angus amb pecorino tartufato",
      22.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Raviolo \"abierto\" con carrillera de ternera y su jugo",
      "Raviolo \"abierto\" amb galta de vedella i su jugo",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Carrillera de ternera a baja temperatura con patatas chafadas",
      "Carrillera de vedella a baja temperatura amb patates xafades",
      22.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Tagliatelle a la \"gricia\" con pecorino de trufa di Moliterno",
      "Tagliatelle a la \"gricia\" amb pecorino de tòfona di Moliterno",
      18.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Pizza \"Provola e pepe\"",
      "Pizza \"Provola e pepe\"",
      13.5,
      null,
      "",
      "",
      ""
     ]
    ]
   },
   {
    "es": "Antipasti",
    "ca": "Antipasti",
    "platos": [
     [
      "Carne cruda all'Albese",
      "Carn crua all'Albese",
      21,
      null,
      "Deliciosa tartare de carne cortada a cuchillo con mayonesa de avellanas",
      "Deliciosa tartare de carn cortada a cuchillo amb mayonesa de avellanes",
      ""
     ],
     [
      "Antipasto Rustico",
      "Antipasto Rustico",
      23.5,
      null,
      "De embutidos y quesos regionales",
      "De embotits i formatges regionals",
      ""
     ],
     [
      "Vitello Tonnato",
      "Vitello Tonnato",
      18.9,
      null,
      "Un clásico de nuestra zona, el rey de los entrantes",
      "Un clàssic de la nostra zona, el rei dels entrants",
      "vitello"
     ],
     [
      "Caprese con burrata D.O.P.",
      "Caprese amb burrata D.O.P.",
      16.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Ensalada de mango, burrata, jamón ibérico y pistachos",
      "Amanida de mango, burrata, pernil ibèric i festucs",
      17.9,
      null,
      "",
      "",
      "mango-burrata"
     ],
     [
      "Carpaccio de Bresaola",
      "Carpaccio de Bresaola",
      18.9,
      null,
      "Típica cecina del norte de Italia en finas lonchas con rúcula y parmesano",
      "Típica cecina del norte de Italia en finas lonchas amb rúcula i parmesano",
      ""
     ],
     [
      "Tartare de atún rojo",
      "Pastísre de tonyina vermella",
      21.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Pulpo crujiente",
      "Pop cruixent",
      24.9,
      null,
      "Pulpo en costra crujiente de panko, cremoso de coliflor y verdura encurtida",
      "Pop en costra cruixent de panko, cremoso de coliflor i verdura encurtida",
      ""
     ],
     [
      "Braseado de closques all i bitcho",
      "Braseado de closques all i bitcho",
      23.5,
      null,
      "Almejas, mejillones y tallarines salteados con ajo y guindilla",
      "Almejas, musclos i tallarines saltats amb all i bitxo",
      ""
     ],
     [
      "Degustación de carpaccio de mar",
      "Degustació de carpaccio de mar",
      23.5,
      null,
      "Pulpo, atún rojo y bacalao cortados finos y aliñados con cítricos",
      "Pop, tonyina vermella i bacallà cortados finos i aliñados amb cítrics",
      ""
     ],
     [
      "Ceviche de corvina",
      "Ceviche de corvina",
      19.5,
      null,
      "Con gambas rojas, leche de coco y mango",
      "Amb gambes vermelles, llet de coco i mango",
      "ceviche"
     ],
     [
      "Los mejillones de La Locanda",
      "Los musclos de La Locanda",
      14.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Fritura crujiente de playa",
      "Fritura cruixent de platja",
      16.9,
      null,
      "Boquerones, calamares, bacalao y gambetas",
      "Boquerones, calamars, bacallà i gambetes",
      ""
     ]
    ]
   },
   {
    "es": "Pasta con marisco",
    "ca": "Pasta amb marisc",
    "platos": [
     [
      "Linguine con pulpo y mejillones",
      "Linguine amb pop i musclos",
      21,
      null,
      "",
      "",
      ""
     ],
     [
      "Spaghetti con le vongole (almejas)",
      "Spaghetti amb le vongole (cloïsses)",
      18.9,
      null,
      "",
      "",
      "vongole"
     ],
     [
      "Spaghetti con almejas y erizos de mar",
      "Spaghetti amb cloïsses i garotes de mar",
      19.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Spaghetti cremosos con almejas y ortigas de mar",
      "Spaghetti cremosos amb cloïsses i ortigues de mar",
      19.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Paccheri con cangrejos azules del Delta y almejas",
      "Paccheri amb crancs blaus del Delta i cloïsses",
      24,
      null,
      "",
      "",
      ""
     ],
     [
      "Calamarata ai frutti di mare con azafrán",
      "Calamarata ai frutti di mare amb azafrán",
      28,
      null,
      "",
      "",
      "calamarata"
     ],
     [
      "Linguine ai frutti di mare",
      "Linguine ai frutti di mare",
      28,
      null,
      "",
      "",
      ""
     ],
     [
      "Linguine con gambas rojas",
      "Linguine amb gambes vermelles",
      24,
      null,
      "",
      "",
      "gambas"
     ],
     [
      "Tagliatelle al nero di seppia con zamburiñas, pistachos y burrata",
      "Tagliatelle al nero di seppia amb zamburiñas, festucs i burrata",
      21,
      null,
      "",
      "",
      "nero-seppia"
     ],
     [
      "Fregola sarda ai frutti di mare",
      "Fregola sarda ai frutti di mare",
      28,
      null,
      "",
      "",
      ""
     ]
    ]
   },
   {
    "es": "Pasta fresca",
    "ca": "Pasta fresca",
    "platos": [
     [
      "Pasta fresca al ragù bolognese",
      "Pasta fresca al ragù bolognese",
      15.9,
      null,
      "Elige formato: garganelli, tagliatelle, pappardelle o gnocchi",
      "Tria format: garganelli, tagliatelle, pappardelle o gnocchi",
      ""
     ],
     [
      "Pasta fresca al ragù de caza",
      "Pasta fresca al ragù de caza",
      16.9,
      null,
      "Hecho con jabalí y ciervo, como una boloñesa pero más sabroso. Elige formato: garganelli, tagliatelle, pappardelle o gnocchi",
      "Fet amb senglar i cérvol, com una bolonyesa però més saborosa. Tria format: garganelli, tagliatelle, pappardelle o gnocchi",
      ""
     ],
     [
      "Pasta fresca al pesto genovese",
      "Pasta fresca al pesto genovese",
      16.9,
      null,
      "Elige formato: garganelli, tagliatelle, pappardelle o gnocchi",
      "Tria format: garganelli, tagliatelle, pappardelle o gnocchi",
      ""
     ],
     [
      "Pasta fresca ai funghi porcini (ceps)",
      "Pasta fresca ai funghi porcini (ceps)",
      17.5,
      null,
      "Elige formato: garganelli, tagliatelle, pappardelle o gnocchi",
      "Tria format: garganelli, tagliatelle, pappardelle o gnocchi",
      ""
     ],
     [
      "Pasta fresca alla Norma",
      "Pasta fresca alla Norma",
      16.9,
      null,
      "Con berenjenas, tomate y ricotta. Elige formato: garganelli, tagliatelle, pappardelle o gnocchi",
      "Amb albergínies, tomàquet i ricotta. Tria format: garganelli, tagliatelle, pappardelle o gnocchi",
      ""
     ],
     [
      "Ravioli \"Cacio e pepe\" con guanciale crujiente",
      "Ravioli \"Cacio e pepe\" amb guanciale cruixent",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Ravioli con ragù bolognese",
      "Ravioli amb ragù bolognese",
      17.9,
      null,
      "",
      "",
      "ravioli-ragu"
     ],
     [
      "Ravioli con pomodoro",
      "Ravioli amb pomodoro",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Ravioli con gorgonzola o fontina",
      "Ravioli amb gorgonzola o fontina",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Ravioli ai funghi porcini (ceps)",
      "Ravioli ai funghi porcini (ceps)",
      19.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Ravioli con panna e prosciutto",
      "Ravioli amb panna e prosciutto",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Ravioli con \"burro e salvia\"",
      "Ravioli amb \"burro e sàlvia\"",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Ravioli rellenos de calabaza con crema de ricotta y amaretti",
      "Ravioli farcits de carbassa amb crema de ricotta i amaretti",
      17.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Triangoli de pera y gorgonzola",
      "Triangoli de pera i gorgonzola",
      17.9,
      null,
      "Con mantequilla, salvia y nueces",
      "Amb mantega, sàlvia i nous",
      ""
     ]
    ]
   },
   {
    "es": "Clásicos y risotti",
    "ca": "Clàssics i risottos",
    "platos": [
     [
      "Spaghetti alla puttanesca",
      "Spaghetti alla puttanesca",
      16.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Spaghetti con pomodorini e basilico",
      "Spaghetti amb pomodorini e basilico",
      13.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Gnocchi alla \"bava\" (con fontina)",
      "Gnocchi alla \"bava\" (amb fontina)",
      16.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Paccheri all'amatriciana",
      "Paccheri all'amatriciana",
      16.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Spaghetti alla carbonara",
      "Spaghetti alla carbonara",
      16.9,
      null,
      "Guanciale, huevo y pecorino",
      "Guanciale, ou i pecorino",
      ""
     ],
     [
      "Lasagna nonna Anna",
      "Lasagna nonna Anna",
      16.9,
      null,
      "",
      "",
      "lasagna"
     ],
     [
      "Risotto ai funghi porcini",
      "Risotto ai funghi porcini",
      23.5,
      null,
      "Un clásico que nunca cansa, para disfrutarlo el doble, pruébalo en temporada",
      "Un clásico que nunca cansa, para disfrutarlo el doble, pruébalo en temporada",
      ""
     ],
     [
      "Risotto ai frutti di mare",
      "Risotto ai frutti di mare",
      28.5,
      null,
      "Si quieres, lo hacemos también con tinta",
      "Si quieres, lo hacemos también amb tinta",
      ""
     ],
     [
      "Risotto con ortigas y tartare de gambas",
      "Risotto amb ortigas i tartare de gambes",
      24.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Risotto con cangrejos azules del Delta",
      "Risotto amb crancs blaus del Delta",
      25.9,
      null,
      "",
      "",
      ""
     ]
    ]
   },
   {
    "es": "Carnes y pescados",
    "ca": "Carns i peixos",
    "platos": [
     [
      "Bistecca alla Fiorentina 800 g",
      "Bistecca alla Fiorentina 800 g",
      48,
      null,
      "Conocido como T-bone: jugoso entrecôte y solomillo en la misma pieza",
      "Conocido como T-bone: jugoso entrecôte i solomillo en la misma pieza",
      "bistecca"
     ],
     [
      "Bistecca alla Fiorentina 1 kg",
      "Bistecca alla Fiorentina 1 kg",
      65,
      null,
      "Conocido como T-bone: jugoso entrecôte y solomillo en la misma pieza",
      "Conocido como T-bone: jugoso entrecôte i solomillo en la misma pieza",
      "bistecca"
     ],
     [
      "Entrecôte madurado a la brasa",
      "Entrecôte madurat a la brasa",
      31,
      null,
      "Aromatizado con ajo, romero y salvia",
      "Aromatitzat amb all, romero i sàlvia",
      ""
     ],
     [
      "Tagliata de ternera",
      "Tagliata de vedella",
      24.9,
      null,
      "Jugoso corte de carne con poca grasa, tierna, hecha a la brasa, cortada y servida",
      "Jugoso corte de carn amb poca grasa, tierna, hecha a la brasa, cortada i servida",
      "tagliata"
     ],
     [
      "Costoletta alla milanese",
      "Costoletta alla milanese",
      21.5,
      null,
      "La auténtica milanese, hecha con una buena chuleta de entrecôte con su hueso",
      "L'autèntica milanesa, feta amb una bona costella d'entrecôte amb el seu os",
      ""
     ],
     [
      "Milanese clásica",
      "Milanesa clàssica",
      18.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Medallón de ternera en costra de panko",
      "Medallón de vedella en costra de panko",
      24,
      null,
      "Aromatizada, con mayonesa de gorgonzola",
      "Aromatitzada, amb mayonesa de gorgonzola",
      ""
     ],
     [
      "Rib-eye de vaca madurada a la brasa",
      "Rib-eye de vaca madurada a la brasa",
      35,
      null,
      "",
      "",
      ""
     ],
     [
      "Tataki de atún rojo",
      "Tataki de tonyina vermella",
      25.9,
      null,
      "En costra de sésamo o de pistachos, con guacamole",
      "En costra de sésamo o de festucs, amb guacamole",
      ""
     ],
     [
      "Suquet de corvina a la caribeña",
      "Suquet de corvina a la caribeña",
      23.5,
      null,
      "Lomo de corvina con gambas rojas, almejas y un toque de leche de coco",
      "Llom de corvina amb gambes vermelles, cloïsses i un toc de llet de coco",
      ""
     ],
     [
      "Corvina a la brasa",
      "Corvina a la brasa",
      23.5,
      null,
      "Con tomillo limonero, tomates semiasados y verduritas, a la brasa de encina",
      "Amb tomillo limonero, tomàquets semiassats i verduretes, a la brasa d'alzina",
      ""
     ],
     [
      "Bacalao frito sobre crema de burrata",
      "Bacallà frito sobre crema de burrata",
      18.9,
      null,
      "Con ensalada de naranjas y speck crujiente",
      "Amb ensalada de taronges i speck cruixent",
      ""
     ],
     [
      "Bacalao al pil-pil de boletus (ceps)",
      "Bacallà al pil-pil de boletus (ceps)",
      21,
      null,
      "",
      "",
      ""
     ]
    ]
   },
   {
    "es": "Pizzas",
    "ca": "Pizzes",
    "platos": [
     [
      "Margherita",
      "Margherita",
      12.9,
      null,
      "Tomate y mozzarella di bufala",
      "Tomàquet i mozzarella di bufala",
      "margherita"
     ],
     [
      "Prosciutto",
      "Prosciutto",
      13.5,
      null,
      "Tomate, mozzarella y jamón dulce",
      "Tomàquet, mozzarella i pernil dolç",
      ""
     ],
     [
      "Prosciutto e Funghi",
      "Prosciutto e Funghi",
      14.5,
      null,
      "Tomate, mozzarella, jamón dulce y champiñones",
      "Tomàquet, mozzarella, pernil dolç i xampinyons",
      ""
     ],
     [
      "4 Stagioni",
      "4 Stagioni",
      14.9,
      null,
      "Tomate, mozzarella, jamón dulce, champiñones, alcachofas y olivas negras",
      "Tomàquet, mozzarella, pernil dolç, xampinyons, carxofes i olives negres",
      ""
     ],
     [
      "4 Formaggi",
      "4 Formaggi",
      14.9,
      null,
      "Tomate, mozzarella, scamorza, gorgonzola y parmigiano",
      "Tomàquet, mozzarella, scamorza, gorgonzola i parmigiano",
      ""
     ],
     [
      "Parmigiana",
      "Parmigiana",
      14.5,
      null,
      "Tomate, mozzarella, scamorza, berenjenas y salsiccia",
      "Tomàquet, mozzarella, scamorza, albergínies i salsiccia",
      ""
     ],
     [
      "Mi versión de la Marinara",
      "Mi versión de la Marinara",
      14.9,
      null,
      "Tomate, ajo, orégano, sardinas ligeramente ahumadas, olivas y tomate seco",
      "Tomàquet, all, orenga, sardines lleugerament fumades, olives i tomàquet sec",
      ""
     ],
     [
      "Tonno e Cipolla",
      "Tonno e Cipolla",
      13.5,
      null,
      "Tomate, mozzarella, atún y cebolla",
      "Tomàquet, mozzarella, tonyina i ceba",
      ""
     ],
     [
      "Fabrizio",
      "Fabrizio",
      13.5,
      null,
      "Tomate, mozzarella, jamón dulce y atún",
      "Tomàquet, mozzarella, pernil dolç i tonyina",
      ""
     ],
     [
      "Porcini (boletus)",
      "Porcini (boletus)",
      15.9,
      null,
      "Tomate, mozzarella, ceps, salsiccia y parmesano",
      "Tomàquet, mozzarella, ceps, salsiccia i parmesano",
      "porcini"
     ],
     [
      "Diavola",
      "Diavola",
      14.9,
      null,
      "Tomate, mozzarella y salame piccante",
      "Tomàquet, mozzarella i salame piccante",
      ""
     ],
     [
      "Napoletana",
      "Napoletana",
      14.9,
      null,
      "Tomate, mozzarella, anchoas, olivas y alcaparras",
      "Tomàquet, mozzarella, anxoves, olives i tàperes",
      "pizza"
     ],
     [
      "Gustosa",
      "Gustosa",
      15.9,
      null,
      "Tomate, mozzarella, gorgonzola, salame piccante, bacon y huevo",
      "Tomàquet, mozzarella, gorgonzola, salame piccante, bacon i ou",
      ""
     ],
     [
      "Americana",
      "Americana",
      13.5,
      null,
      "Tomate, mozzarella y patatas fritas",
      "Tomàquet, mozzarella i patates fregides",
      ""
     ],
     [
      "Frutti di mare",
      "Frutti di mare",
      19.5,
      null,
      "Tomate, mozzarella, gambas, mejillones y almejas salteados",
      "Tomàquet, mozzarella, gambes, musclos i cloïsses saltats",
      ""
     ],
     [
      "Partenopea",
      "Partenopea",
      18.5,
      null,
      "Tomate, mozzarella, gambas rojas, calabacín y rúcula",
      "Tomàquet, mozzarella, gambes vermelles, carbassó i rúcula",
      ""
     ],
     [
      "Ortolana",
      "Ortolana",
      13.9,
      null,
      "Tomate, mozzarella, berenjenas, calabacín y alcachofas",
      "Tomàquet, mozzarella, albergínies, carbassó i carxofes",
      ""
     ],
     [
      "Ibérica (bianca)",
      "Ibérica (bianca)",
      16.9,
      null,
      "Mozzarella, jamón ibérico y parmigiano",
      "Mozzarella, pernil ibèric i parmigiano",
      ""
     ],
     [
      "Primavera (bianca)",
      "Primavera (bianca)",
      14.9,
      null,
      "Mozzarella, tomate fresco, bresaola, rúcula y parmigiano",
      "Mozzarella, tomàquet fresc, bresaola, rúcula i parmigiano",
      ""
     ],
     [
      "Frecce Tricolore (bianca)",
      "Frecce Tricolore (bianca)",
      13.9,
      null,
      "Tomate fresco, burrata y rúcula",
      "Tomàquet fresco, burrata i rúcula",
      ""
     ],
     [
      "Carbonara (bianca)",
      "Carbonara (bianca)",
      14.5,
      null,
      "Mozzarella, pancetta, huevo y pecorino",
      "Mozzarella, pancetta, ou i pecorino",
      ""
     ],
     [
      "Carbonara Ricca (bianca)",
      "Carbonara Ricca (bianca)",
      15.5,
      null,
      "Mozzarella, scamorza, nata, pancetta, calabacín y huevo",
      "Mozzarella, scamorza, nata, pancetta, carbassó i ou",
      ""
     ],
     [
      "Valdostana (bianca)",
      "Valdostana (bianca)",
      14.5,
      null,
      "Mozzarella, gorgonzola, jamón dulce y champiñones",
      "Mozzarella, gorgonzola, pernil dolç i xampinyons",
      ""
     ],
     [
      "Parma (bianca)",
      "Parma (bianca)",
      14.9,
      null,
      "Mozzarella, tomate fresco, jamón de Parma, rúcula y parmigiano",
      "Mozzarella, tomàquet fresc, pernil de Parma, rúcula i parmigiano",
      ""
     ],
     [
      "Bella Napoli (bianca)",
      "Bella Napoli (bianca)",
      14.5,
      null,
      "Mozzarella, scamorza, friarielli (grelos) y salsiccia",
      "Mozzarella, scamorza, friarielli (grelos) i salsiccia",
      ""
     ],
     [
      "Claudia (bianca)",
      "Claudia (bianca)",
      14.5,
      null,
      "Mozzarella, gorgonzola, peras, nueces, rúcula y parmigiano",
      "Mozzarella, gorgonzola, peres, nous, rúcula i parmigiano",
      ""
     ],
     [
      "Tartufata (bianca)",
      "Tartufata (bianca)",
      18.9,
      null,
      "Stracciatella con aceite de trufa blanca, jamón ibérico y pistachos",
      "Stracciatella amb aceite de tòfona blanca, pernil ibèric i festucs",
      "tartufata"
     ],
     [
      "Lara (bianca)",
      "Lara (bianca)",
      13.5,
      null,
      "Mozzarella, gorgonzola y salame piccante",
      "Mozzarella, gorgonzola i salame piccante",
      ""
     ],
     [
      "Roastbeef (bianca)",
      "Roastbeef (bianca)",
      18.9,
      null,
      "Crema de grana, scamorza, roastbeef, mizuna y parmigiano",
      "Crema de grana, scamorza, roastbeef, mizuna i parmigiano",
      ""
     ],
     [
      "Taleggio, guanciale y ceps (bianca)",
      "Taleggio, guanciale i ceps (bianca)",
      14.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Calzone classico",
      "Calzone classico",
      12.5,
      null,
      "Tomate, mozzarella, jamón dulce y champiñones",
      "Tomàquet, mozzarella, pernil dolç i xampinyons",
      ""
     ],
     [
      "Calzone Lupita",
      "Calzone Lupita",
      13.5,
      null,
      "Tomate, mozzarella, jamón dulce, salame piccante y chile",
      "Tomàquet, mozzarella, pernil dolç, salame piccante i chile",
      ""
     ],
     [
      "Calzone 4 Formaggi",
      "Calzone 4 Formaggi",
      13.5,
      null,
      "Tomate, mozzarella, scamorza, gorgonzola y parmigiano",
      "Tomàquet, mozzarella, scamorza, gorgonzola i parmigiano",
      ""
     ],
     [
      "Calzone Alpino",
      "Calzone Alpino",
      14.9,
      null,
      "Mozzarella, gorgonzola, jamón dulce, alcachofas y champiñones",
      "Mozzarella, gorgonzola, pernil dolç, carxofes i xampinyons",
      ""
     ],
     [
      "Calzone abierto",
      "Calzone abierto",
      15.9,
      null,
      "Con mortadela, rúcula, burrata, tomates secos y pistachos",
      "Amb mortadela, rúcula, burrata, tomàquets secs i festucs",
      "calzone"
     ],
     [
      "Focaccia classica",
      "Focaccia classica",
      5.5,
      null,
      "Con aceite e.v.o. y escamas de sal",
      "Amb aceite e.v.o. i escamas de sal",
      ""
     ],
     [
      "Focaccia con cipolla",
      "Focaccia amb cipolla",
      5.5,
      null,
      "",
      "",
      ""
     ],
     [
      "Focaccia sfiziosa",
      "Focaccia sfiziosa",
      8,
      null,
      "Con cherry, rúcula y parmigiano",
      "Amb cherry, rúcula i parmigiano",
      ""
     ],
     [
      "Focaccia con lardo della Val d'Aosta",
      "Focaccia amb lardo della Val d'Aosta",
      7.5,
      null,
      "",
      "",
      ""
     ]
    ]
   },
   {
    "es": "Postres",
    "ca": "Postres",
    "platos": [
     [
      "Tarta de queso casera",
      "Pastís de formatge casolà",
      7.5,
      null,
      "",
      "",
      "tarta"
     ],
     [
      "Tabla de quesos italianos",
      "Tabla de formatges italianos",
      18.9,
      null,
      "",
      "",
      ""
     ],
     [
      "Tiramisù",
      "Tiramisù",
      6.5,
      null,
      "El más conocido de los postres italianos... ¿ya has probado el nuestro?",
      "El més conegut dels postres italians... ja has provat el nostre?",
      ""
     ],
     [
      "Pocket coffee",
      "Pocket coffee",
      6.5,
      null,
      "Nuestra deliciosa panna cotta con la energía del café y un toque de chocolate",
      "Nuestra deliciosa panna cotta amb la energía del café i un toque de chocolate",
      ""
     ],
     [
      "Panna cotta",
      "Panna cotta",
      5.9,
      null,
      "Delicioso «flan» de nata, a elegir con crema de mango o frutos del bosque",
      "Deliciós «flam» de nata, a triar amb crema de mango o fruits del bosc",
      ""
     ],
     [
      "Mousse de Nutella",
      "Mousse de Nutella",
      6,
      null,
      "Para los más golosos: el auténtico sabor de Nutella sin empalagar",
      "Per als més llaminers: l'autèntic sabor de Nutella sense embafar",
      ""
     ],
     [
      "Salame del Papa",
      "Salame del Papa",
      6,
      null,
      "O fuet de chocolate, como un praliné de avellanas y cacao",
      "O fuet de chocolate, como un praliné de avellanes i cacao",
      ""
     ],
     [
      "Tarta de manzana",
      "Pastís de poma",
      5.9,
      null,
      "Simple, con dos ingredientes importantes: manzanas y mucho cariño",
      "Simple, amb dos ingredientes importantes: pomes i molt de carinyo",
      ""
     ],
     [
      "Degustación de postres",
      "Degustació de postres",
      16.9,
      null,
      "¿Indeciso? Prueba un poco de todo",
      "Indecís? Tasta una mica de tot",
      ""
     ],
     [
      "Bonet (bunèt)",
      "Bonet (bunèt)",
      5.8,
      null,
      "Típico flan de cacao y amaretti (galletas de almendra) piamontés, muy goloso",
      "Típico flan de cacao i amaretti (galletas de almendra) piamontés, muy goloso",
      ""
     ],
     [
      "Tris di cannoli siciliani mignon",
      "Tris di cannoli siciliani mignon",
      5.9,
      null,
      "Crujientes galletas de cacao rellenas de ricotta dulce y pistachos",
      "Crujientes galletas de cacao rellenas de ricotta dulce i festucs",
      ""
     ],
     [
      "Crema shakerata de coco con lima, fruta fresca y pistachos",
      "Crema shakerata de coco amb lima, fruta fresca i festucs",
      6,
      null,
      "",
      "",
      ""
     ]
    ]
   }
  ]
};
