// Guias em inglês (língua principal do site). Cada guia é um artigo completo,
// com respostas práticas sobre contar, guardar e conferir dinheiro em espécie.
// Bloco: { h: "título da seção", p: ["parágrafos"], list: ["itens"], steps: ["passos"], table: { head: [...], rows: [[...]] } }

export const GUIDES = [
  {
    slug: "how-to-cash-up-a-till",
    title: "How to Cash Up a Till at the End of the Day",
    description:
      "A step-by-step routine for closing a cash register: count the float, count the takings, compare with the system and deal with any difference.",
    intro: [
      "Cashing up (also called closing the till or balancing the drawer) is the moment you find out whether the cash in the drawer matches what your sales system says it should be. Done the same way every day, it takes a few minutes and catches mistakes while they are still easy to explain.",
      "This guide walks through a routine that works for a small shop, café or market stall, with or without a point-of-sale system.",
    ],
    calc: ["eur", "usd", "libra", "real"],
    blocks: [
      {
        h: "Before you start",
        list: [
          "Know your float: the fixed amount of change you start each day with (for example 150 in small notes and coins).",
          "Print or open the day's cash sales total from your till or POS. Card payments do not matter here; only cash.",
          "Count somewhere quiet, away from the shop floor, and ideally with a second person present.",
        ],
      },
      {
        h: "Step by step",
        steps: [
          "Take the drawer out and empty it denomination by denomination: all the 50s together, all the 20s together, and so on down to the smallest coin.",
          "Count each denomination and write down how many pieces you have, not the value. Counting pieces is faster and easier to check twice.",
          "Enter those counts in a counter like CashSum. It multiplies each count by its value and adds everything up, so you do not have to do the arithmetic by hand.",
          "Use the closing section under the counter: enter your float and the cash sales from your system. The expected amount is float + cash sales.",
          "Compare the counted total with the expected total. The difference tells you whether the till is balanced, over or short.",
          "Put the float back in the drawer in useful change (small notes and coins), and take the rest out as the day's takings to bank or store safely.",
          "Write down the result: date, who counted, counted total, expected total and difference. A simple notebook is enough.",
        ],
      },
      {
        h: "What to do if the till does not balance",
        p: [
          "Small differences happen, and most of them have ordinary causes. Before assuming anything worse, count again: most discrepancies disappear on the second count.",
        ],
        list: [
          "Wrong change given: a 20 mistaken for a 10 creates a difference of exactly 10. Look for a shortage that matches the gap between two denominations.",
          "A cash refund or a petty-cash payment that was not entered in the system.",
          "A card payment rung up as cash (the till looks short) or a cash payment rung up as card (the till looks over).",
          "The float was not the usual amount at the start of the day.",
          "Coins left in the drawer's back compartment or under the tray.",
        ],
      },
      {
        h: "How often and who",
        p: [
          "Cash up at least once a day, and also when the person responsible for the till changes in the middle of the day. Each person should only be responsible for a drawer they counted at the start of their shift. That way, if there is a difference, you know which shift it belongs to.",
          "If you keep a short record of every cash-up, patterns become visible quickly: a difference that always appears on the same day or shift is much easier to fix than one-off surprises.",
        ],
      },
    ],
  },
  {
    slug: "how-to-count-cash-fast",
    title: "How to Count Cash Quickly and Accurately",
    description:
      "Practical techniques to count banknotes and coins faster without mistakes, plus standard bundle sizes used by banks.",
    intro: [
      "Counting cash fast is mostly about organisation, not speed of the hands. People who count large amounts every day all follow the same few habits: sort first, count in fixed groups, and write down counts instead of running totals.",
    ],
    calc: ["usd", "eur", "peso", "rupee"],
    blocks: [
      {
        h: "Sort before you count",
        p: [
          "Never count a mixed pile. Separate notes by value first and turn them so they all face the same way. Do the same with coins. Sorting takes a minute and removes the most common error: adding a note of the wrong value to a stack.",
        ],
      },
      {
        h: "Count in groups of 10 and 100",
        steps: [
          "Count notes in groups of 10 and lay each group crosswise on the previous one, so the groups are easy to see.",
          "When you reach 10 groups, you have 100 notes: band or clip them and start a new stack.",
          "For coins, make piles of 10 (or use a coin tray) and count the piles, not the coins.",
          "Write down the number of pieces for each denomination. Enter those counts in a counter to get the total value.",
        ],
      },
      {
        h: "Check twice, differently",
        p: [
          "The second count should not repeat the first one in the same way. If you counted notes one by one the first time, count the groups of 10 the second time. If the two counts differ, count a third time and only then write down the result.",
          "Weighing is another quick check for coins: many banks and shops count coins by weight. A full roll or bag should always weigh the same.",
        ],
      },
      {
        h: "Bank bundle sizes (United States)",
        p: [
          "In the United States, the American Bankers Association uses colour-coded paper straps. Each strap holds 100 notes of the same value, and 10 straps make a bundle of 1,000 notes.",
        ],
        table: {
          head: ["Note", "Strap colour", "100 notes", "Bundle of 10 straps"],
          rows: [
            ["$1", "Blue", "$100", "$1,000"],
            ["$2", "Green", "$200", "$2,000"],
            ["$5", "Red", "$500", "$5,000"],
            ["$10", "Yellow", "$1,000", "$10,000"],
            ["$20", "Violet", "$2,000", "$20,000"],
            ["$50", "Brown", "$5,000", "$50,000"],
            ["$100", "Mustard", "$10,000", "$100,000"],
          ],
        },
      },
      {
        h: "Quick answers",
        list: [
          "How many $100 bills make $10,000? 100 bills, which is exactly one mustard strap.",
          "How many €50 notes make €5,000? 100 notes.",
          "How many £20 notes make £1,000? 50 notes.",
          "How many ₹500 notes make ₹1 lakh (100,000)? 200 notes.",
        ],
      },
    ],
  },
  {
    slug: "coin-roll-and-bag-values",
    title: "Coin Roll and Coin Bag Values by Currency",
    description:
      "How many coins go in a standard roll or bank bag for the US dollar, Canadian dollar, euro, pound sterling and Japanese yen.",
    intro: [
      "Banks accept coins in standard rolls or bags, and each one always holds the same number of coins. Knowing these numbers lets you count coins by the roll instead of one by one, and check a full roll at a glance.",
      "The tables below show the most common standard sizes. Some banks use different sizes for deposits, so check with your own bank before rolling large amounts.",
    ],
    calc: ["usd", "cad", "eur", "libra", "jpy"],
    blocks: [
      {
        h: "US dollar coin rolls",
        table: {
          head: ["Coin", "Coins per roll", "Roll value"],
          rows: [
            ["1¢ (penny)", "50", "$0.50"],
            ["5¢ (nickel)", "40", "$2.00"],
            ["10¢ (dime)", "50", "$5.00"],
            ["25¢ (quarter)", "40", "$10.00"],
            ["50¢ (half dollar)", "20", "$10.00"],
            ["$1 coin", "25", "$25.00"],
          ],
        },
      },
      {
        h: "Canadian dollar coin rolls",
        table: {
          head: ["Coin", "Coins per roll", "Roll value"],
          rows: [
            ["5¢", "40", "$2.00"],
            ["10¢", "50", "$5.00"],
            ["25¢", "40", "$10.00"],
            ["$1 (loonie)", "25", "$25.00"],
            ["$2 (toonie)", "25", "$50.00"],
          ],
        },
      },
      {
        h: "Euro coin rolls",
        table: {
          head: ["Coin", "Coins per roll", "Roll value"],
          rows: [
            ["1 cent", "50", "€0.50"],
            ["2 cent", "50", "€1.00"],
            ["5 cent", "50", "€2.50"],
            ["10 cent", "40", "€4.00"],
            ["20 cent", "40", "€8.00"],
            ["50 cent", "40", "€20.00"],
            ["€1", "25", "€25.00"],
            ["€2", "25", "€50.00"],
          ],
        },
      },
      {
        h: "UK coin bags",
        p: [
          "UK banks take coins in small plastic bags of a fixed value, and coins of different values should not be mixed in the same bag.",
        ],
        table: {
          head: ["Coin", "Coins per bag", "Bag value"],
          rows: [
            ["1p", "100", "£1"],
            ["2p", "50", "£1"],
            ["5p", "100", "£5"],
            ["10p", "50", "£5"],
            ["20p", "50", "£10"],
            ["50p", "20", "£10"],
            ["£1", "20", "£20"],
            ["£2", "10", "£20"],
          ],
        },
      },
      {
        h: "Japanese yen (bōkin rolls)",
        p: [
          "In Japan, banks wrap coins in rolls of 50 called bōkin (棒金). A roll of ¥100 coins is worth ¥5,000, and a roll of ¥500 coins is worth ¥25,000.",
        ],
        table: {
          head: ["Coin", "Coins per roll", "Roll value"],
          rows: [
            ["¥1", "50", "¥50"],
            ["¥5", "50", "¥250"],
            ["¥10", "50", "¥500"],
            ["¥50", "50", "¥2,500"],
            ["¥100", "50", "¥5,000"],
            ["¥500", "50", "¥25,000"],
          ],
        },
      },
      {
        h: "Counting rolls in CashSum",
        p: [
          "If you have full rolls, multiply: 3 rolls of quarters is 120 coins. Enter 120 next to 25¢ in the counter and add any loose coins to the same field. The total updates instantly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-spot-counterfeit-money",
    title: "How to Spot Counterfeit Banknotes: Euro, Dollar and Pound",
    description:
      "Quick checks anyone at a till can do in seconds to spot a fake euro, US dollar or pound sterling note, and what to do if you receive one.",
    intro: [
      "Most counterfeit notes are caught by simple checks that take a few seconds: how the note feels, what you see when you hold it up to the light, and what changes when you tilt it. You do not need special equipment for these, although a UV lamp helps.",
      "Always compare a suspicious note with one you know is genuine. This guide covers the main features; the central banks publish full details on their websites.",
    ],
    calc: ["eur", "usd", "libra"],
    blocks: [
      {
        h: "Euro notes: feel, look, tilt",
        p: [
          "The European Central Bank recommends three checks for euro notes.",
        ],
        list: [
          "Feel: the paper is firm and crisp, and the main image, the letters and the value have raised print you can feel with your finger.",
          "Look: hold the note against the light. You should see a watermark with the portrait and value, and a dark security thread across the note. On the newer Europa series, a window near the hologram becomes see-through and shows a portrait.",
          "Tilt: the hologram changes image when you tilt the note. On the Europa series, the large number in the bottom-left corner (the emerald number) changes colour and shows a light moving up and down.",
        ],
      },
      {
        h: "US dollar notes",
        list: [
          "Feel: genuine notes have raised printing you can feel, especially on the portrait's clothing.",
          "Watermark and security thread: on $5 notes and higher, hold the note to the light to see a faint portrait watermark and an embedded thread that runs from top to bottom.",
          "Colour-shifting ink: on $10, $20, $50 and $100 notes, the number in the lower-right corner of the front changes colour when you tilt it.",
          "The $100 note has a blue 3-D security ribbon woven into the paper, with images that move when you tilt it.",
          "Check that the watermark portrait matches the main portrait. A common trick is bleaching a $5 note and printing a $100 design on it.",
        ],
      },
      {
        h: "Pound sterling (Bank of England polymer notes)",
        list: [
          "All current Bank of England notes are polymer, smooth and slightly slippery, and they spring back when scrunched.",
          "Each note has a clear see-through window with the monarch's portrait, and metallic foil patches that change when tilted.",
          "The £20 and £50 notes also have a second small see-through window in the bottom corner.",
          "Under UV light, the value of the note appears in bright red and green on the front.",
        ],
      },
      {
        h: "If you think a note is fake",
        steps: [
          "Do not hand it back to the customer or try to pass it on: knowingly using a counterfeit note is a crime in almost every country.",
          "Politely explain that you need to check the note, and compare it with a genuine one of the same value.",
          "If it is still suspicious, keep it, note who gave it and when, and contact the police or your bank, which will send it to the central bank for examination.",
          "Genuine notes that are confiscated by mistake are normally returned or reimbursed after examination.",
        ],
      },
    ],
  },
  {
    slug: "how-much-change-to-keep-in-a-till",
    title: "How Much Change to Keep in a Till (Cash Float Guide)",
    description:
      "How to choose the right float for your cash register, which notes and coins to include, and how to stop running out of change.",
    intro: [
      "The float is the fixed amount of change you put in the till at the start of every day. Too small and you run out of coins at the busiest moment; too large and you are holding cash that could be in the bank.",
      "There is no single right number, but there is a simple way to work out yours.",
    ],
    calc: ["eur", "usd", "libra", "real", "peso"],
    blocks: [
      {
        h: "Start from your typical sale",
        p: [
          "Look at your usual cash payments. If most customers pay a 12.50 purchase with a 20 note, every sale uses one 5 note and coins worth 2.50 in change. Multiply by the number of cash sales before your first chance to get more change (often the whole day) and you have a realistic minimum.",
          "Many small shops end up with a float of between 100 and 300 in local currency, but a market stall that takes lots of large notes may need more.",
        ],
      },
      {
        h: "What the float should contain",
        list: [
          "Mostly the small notes and coins you give as change, not large notes. A 50 note in the float is almost never useful.",
          "More of the denominations just below your common payment note: if customers often pay with 20s, keep plenty of 10s and 5s.",
          "Enough of each coin to give change for your most common prices.",
        ],
      },
      {
        h: "Keep the float the same every day",
        p: [
          "Use the same amount, made up the same way, every day. It makes cashing up faster, because you always know exactly what to put back, and it makes differences easy to spot.",
          "At the end of the day, take out everything above the float as takings, and rebuild the float with small change for the next day. Write the float amount down when you cash up so the expected total is always float + cash sales.",
        ],
      },
      {
        h: "Signs your float is wrong",
        list: [
          "You regularly ask customers for smaller notes or round prices up or down: the float is too small or has the wrong mix.",
          "Large amounts of the float are never used: it is bigger than it needs to be.",
          "You run out of one coin in particular: increase just that coin, not the whole float.",
        ],
      },
    ],
  },

  // ---------- Guías en español (México, Argentina y resto de América Latina) ----------
  {
    slug: "como-hacer-el-cierre-de-caja",
    lang: "es",
    title: "Cómo hacer el cierre de caja al final del día",
    description:
      "Paso a paso para cerrar la caja de un negocio: contar el fondo, contar el efectivo, comparar con el sistema y qué hacer si sobra o falta dinero.",
    intro: [
      "El cierre de caja (o arqueo de caja) es el momento en que comparas el efectivo que hay en el cajón con lo que dice tu sistema de ventas. Si lo haces siempre igual, toma pocos minutos y detecta los errores cuando todavía es fácil explicarlos.",
      "Esta guía sirve para una tienda, un café, un puesto de mercado o cualquier negocio que cobre en efectivo, con o sin punto de venta.",
    ],
    calc: ["peso", "ars", "usd"],
    blocks: [
      {
        h: "Antes de empezar",
        list: [
          "Conoce tu fondo de caja: la cantidad fija de cambio con la que abres cada día (por ejemplo, 1,000 pesos en billetes chicos y monedas).",
          "Ten a mano el total de ventas en efectivo del día. Los pagos con tarjeta o transferencia no entran en esta cuenta.",
          "Cuenta en un lugar tranquilo, lejos del mostrador y, si es posible, con otra persona presente.",
        ],
      },
      {
        h: "Paso a paso",
        steps: [
          "Saca el cajón y separa el dinero por denominación: todos los billetes de 500 juntos, todos los de 200 juntos, y así hasta la moneda más chica.",
          "Cuenta cada denominación y anota cuántas piezas hay, no el valor. Contar piezas es más rápido y más fácil de revisar.",
          "Escribe esas cantidades en un contador como CashSum. Multiplica cada cantidad por su valor y suma todo, sin hacer cuentas a mano.",
          "Usa la sección de cierre de caja debajo del contador: escribe el fondo y las ventas en efectivo del sistema. Lo esperado en caja es fondo + ventas en efectivo.",
          "Compara el total contado con el total esperado. La diferencia te dice si la caja cuadra, si sobra o si falta.",
          "Deja en el cajón el fondo en cambio útil (billetes chicos y monedas) y retira el resto como venta del día para depositar o guardar.",
          "Anota el resultado: fecha, quién contó, total contado, total esperado y diferencia. Un cuaderno es suficiente.",
        ],
      },
      {
        h: "Qué hacer si la caja no cuadra",
        p: [
          "Las diferencias pequeñas son normales y casi siempre tienen una causa sencilla. Antes de pensar en algo peor, vuelve a contar: la mayoría de las diferencias desaparecen en el segundo conteo.",
        ],
        list: [
          "Cambio mal dado: confundir un billete de 200 con uno de 100 crea una diferencia de exactamente 100. Busca faltantes que coincidan con la diferencia entre dos billetes.",
          "Una devolución en efectivo o un gasto pagado con dinero de la caja que no se registró en el sistema.",
          "Un pago con tarjeta registrado como efectivo (la caja parece tener faltante) o al revés (parece tener sobrante).",
          "El fondo con el que se abrió no era el de siempre.",
          "Monedas olvidadas debajo de la bandeja o en el fondo del cajón.",
        ],
      },
      {
        h: "Cada cuánto y quién",
        p: [
          "Haz el cierre al menos una vez al día, y también cuando cambia la persona responsable de la caja a mitad del día. Cada persona debe responder solo por una caja que contó al empezar su turno; así, si hay diferencia, sabes a qué turno corresponde.",
        ],
      },
    ],
  },
  {
    slug: "como-contar-dinero-rapido",
    lang: "es",
    title: "Cómo contar dinero rápido y sin errores",
    description:
      "Técnicas prácticas para contar billetes y monedas más rápido y sin equivocarte, con respuestas rápidas para pesos mexicanos y argentinos.",
    intro: [
      "Contar efectivo rápido depende más de la organización que de la velocidad de las manos. Quienes cuentan mucho dinero todos los días siguen los mismos hábitos: separar primero, contar en grupos fijos y anotar cantidades en lugar de ir sumando de memoria.",
    ],
    calc: ["peso", "ars", "usd", "eur"],
    blocks: [
      {
        h: "Separa antes de contar",
        p: [
          "Nunca cuentes un montón mezclado. Primero separa los billetes por valor y ponlos todos del mismo lado. Haz lo mismo con las monedas. Separar toma un minuto y elimina el error más común: meter un billete de otro valor en un fajo.",
        ],
      },
      {
        h: "Cuenta en grupos de 10 y de 100",
        steps: [
          "Cuenta los billetes de 10 en 10 y pon cada grupo cruzado sobre el anterior, para que se vean bien separados.",
          "Cuando tengas 10 grupos, tienes 100 billetes: es un fajo. Átalo con una liga o una faja y empieza otro.",
          "Con las monedas, haz pilas de 10 (o usa una charola para monedas) y cuenta las pilas, no las monedas.",
          "Anota cuántas piezas hay de cada denominación y escribe esas cantidades en un contador para ver el total.",
        ],
      },
      {
        h: "Revisa dos veces, de forma distinta",
        p: [
          "El segundo conteo no debe repetir el primero igual. Si la primera vez contaste billete por billete, la segunda cuenta los grupos de 10. Si los dos conteos no coinciden, cuenta una tercera vez y solo entonces anota el resultado.",
        ],
      },
      {
        h: "Respuestas rápidas",
        list: [
          "¿Cuántos billetes de 500 son 50 mil pesos? 100 billetes (100 × 500 = 50,000).",
          "¿Cuántos billetes de 1,000 son 100 mil pesos? 100 billetes, es decir, un fajo.",
          "¿Cuántos billetes de 200 son 10 mil pesos? 50 billetes.",
          "En Argentina: ¿cuántos billetes de 10.000 son 1 millón? 100 billetes; con billetes de 2.000 serían 500.",
          "¿Cuántos billetes de 100 dólares son 10 mil dólares? 100 billetes.",
        ],
      },
    ],
  },
  {
    slug: "como-detectar-billetes-falsos",
    lang: "es",
    title: "Cómo detectar billetes falsos: toca, mira y gira",
    description:
      "Las tres revisiones que cualquier cajero puede hacer en segundos para detectar un billete falso de pesos o dólares, y qué hacer si recibes uno.",
    intro: [
      "La mayoría de los billetes falsos se detectan con revisiones simples que toman unos segundos: cómo se siente el billete, qué se ve a contraluz y qué cambia al girarlo. Son las mismas revisiones que recomiendan los bancos centrales: tocar, mirar y girar.",
      "Compara siempre un billete sospechoso con uno que sepas que es auténtico. Los detalles de cada serie están en los sitios del Banco de México y del Banco Central de la República Argentina.",
    ],
    calc: ["peso", "ars", "usd"],
    blocks: [
      {
        h: "1. Toca",
        list: [
          "El papel (o polímero) de un billete auténtico tiene una textura firme, distinta de la de un papel común.",
          "Algunas partes tienen relieve: con la yema del dedo se siente la tinta en la imagen principal, los textos y el número del valor.",
          "Un billete demasiado liso, blando o que se siente como papel de impresora es sospechoso.",
        ],
      },
      {
        h: "2. Mira a contraluz",
        list: [
          "Al poner el billete contra la luz aparece una marca de agua con un retrato o el valor, visible por ambos lados.",
          "Hay un hilo de seguridad dentro del papel o una ventana transparente, según la serie.",
          "En los billetes de polímero, la ventana transparente debe ser realmente transparente, no un dibujo impreso.",
        ],
      },
      {
        h: "3. Gira",
        list: [
          "Al inclinar el billete, algunos elementos cambian de color o muestran movimiento, como el número del valor o el hilo de seguridad.",
          "Si nada cambia al girarlo, o los colores se ven planos e iguales desde cualquier ángulo, revisa con más cuidado.",
          "En dólares, los billetes de 10, 20, 50 y 100 tienen el número de la esquina inferior derecha con tinta que cambia de color, y el de 100 tiene una cinta azul de seguridad con imágenes que se mueven.",
        ],
      },
      {
        h: "Si crees que un billete es falso",
        steps: [
          "No lo devuelvas al cliente ni intentes usarlo: poner en circulación un billete falso a sabiendas es delito.",
          "Explica con amabilidad que necesitas revisarlo y compáralo con uno auténtico del mismo valor.",
          "Si sigue pareciendo falso, guárdalo, anota quién lo entregó y cuándo, y llévalo a tu banco, que lo envía al banco central para su análisis.",
        ],
      },
    ],
  },
  {
    slug: "cuanto-cambio-dejar-en-caja",
    lang: "es",
    title: "Cuánto cambio dejar en la caja (fondo de caja)",
    description:
      "Cómo calcular el fondo de caja de tu negocio, qué billetes y monedas incluir y cómo dejar de quedarte sin cambio.",
    intro: [
      "El fondo de caja es la cantidad fija de cambio que pones en la caja al empezar cada día. Si es muy chico, te quedas sin monedas en el momento de más venta; si es muy grande, tienes dinero parado que podría estar en el banco.",
      "No hay un número único correcto, pero hay una forma simple de calcular el tuyo.",
    ],
    calc: ["peso", "ars", "usd"],
    blocks: [
      {
        h: "Parte de tu venta típica",
        p: [
          "Mira cómo te pagan en efectivo. Si la mayoría paga una compra de 85 pesos con un billete de 100, cada venta usa monedas por 15 pesos de cambio. Multiplica por la cantidad de ventas en efectivo hasta que puedas conseguir más cambio (muchas veces, todo el día) y tienes un mínimo realista.",
        ],
      },
      {
        h: "Qué debe tener el fondo",
        list: [
          "Sobre todo billetes chicos y monedas para dar cambio, no billetes grandes.",
          "Más cantidad de las denominaciones justo debajo del billete con que más te pagan: si los clientes pagan con billetes de 500, ten bastantes de 200, 100 y 50.",
          "Suficientes monedas de cada valor para dar cambio en tus precios más comunes.",
        ],
      },
      {
        h: "Usa siempre el mismo fondo",
        p: [
          "Abre todos los días con la misma cantidad y la misma combinación de billetes y monedas. El cierre de caja se vuelve más rápido, porque siempre sabes qué dejar, y las diferencias se ven enseguida.",
          "Al cerrar, retira todo lo que pase del fondo como venta del día y arma de nuevo el fondo con cambio chico para el día siguiente.",
        ],
      },
      {
        h: "Señales de que tu fondo no es el correcto",
        list: [
          "Pides seguido a los clientes billetes más chicos o redondeas precios: el fondo es chico o tiene la combinación equivocada.",
          "Una buena parte del fondo nunca se usa: es más grande de lo necesario.",
          "Te quedas sin una moneda en particular: aumenta solo esa moneda, no todo el fondo.",
        ],
      },
    ],
  },
];

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug);
}
