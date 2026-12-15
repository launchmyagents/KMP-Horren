export interface AdviesSectie {
  kop: string;
  alineas?: string[];
  lijst?: string[];
  stappen?: string[];
}

export interface AdviesArtikel {
  slug: string;
  titel: string;
  metaTitel: string;
  metaBeschrijving: string;
  doelterm: string;
  /** Direct antwoord op de vraag in de kop, binnen honderd woorden. */
  samenvatting: string;
  bijgewerkt: string;
  secties: AdviesSectie[];
  vragen: { question: string; answer: string }[];
  verwant: { label: string; href: string }[];
}

export const ADVIES: AdviesArtikel[] = [
  {
    slug: "hordeur-plaatsen",
    titel: "Hordeur plaatsen: zo doet u het zelf",
    metaTitel: "Hordeur plaatsen in 6 stappen",
    metaBeschrijving:
      "Een hordeur plaatst u zelf in ongeveer een uur. Welk gereedschap u nodig heeft, hoe u het kozijn uitlijnt en waar het meestal misgaat.",
    doelterm: "hordeur plaatsen",
    samenvatting:
      "Een hordeur plaatsen kost ongeveer een uur en u heeft er een boormachine, een waterpas en een schroevendraaier voor nodig. Het werk zit hem niet in het schroeven maar in het uitlijnen: staat het kozijn niet zuiver waterpas en haaks, dan sluit de deur nooit helemaal aan en laat hij muggen door. Meet daarom eerst, zet het kozijn los vast, controleer de werking en draai pas daarna alles aan.",
    bijgewerkt: "2026-11-17",
    secties: [
      {
        kop: "Wat u nodig heeft",
        lijst: [
          "Boormachine met steenboor of houtboor, afhankelijk van uw kozijn",
          "Waterpas van minimaal 60 centimeter",
          "Kruiskopschroevendraaier of een schroefmachine met koppeling",
          "Potlood en rolmaat",
          "Eventueel pluggen, als u in steen of in beton boort",
        ],
      },
      {
        kop: "In zes stappen",
        stappen: [
          "Houd het kozijn van de hordeur in de opening en teken de boorgaten af. Werk met zijn tweeën als de deur breder is dan een meter.",
          "Controleer met de waterpas of de bovenregel zuiver horizontaal staat voordat u een gat boort. Een scheve bovenregel is achteraf niet meer te corrigeren.",
          "Boor de gaten en zet het kozijn losjes vast, dus de schroeven net niet aangedraaid.",
          "Hang de deur in en doe hem een paar keer open en dicht. Hij hoort vanzelf in het slot te vallen zonder dat u hoeft te duwen.",
          "Corrigeer waar nodig met dunne vulplaatjes achter het kozijn. Dat is normaal: vrijwel geen enkele deuropening is perfect haaks.",
          "Draai alle schroeven aan en controleer de werking nog een laatste keer.",
        ],
      },
      {
        kop: "Waar het meestal misgaat",
        alineas: [
          "De drie fouten die wij het vaakst terugzien zijn meetfouten, geen montagefouten.",
          "De eerste is meten op één plek. Een deuropening is zelden overal even breed. Meet boven, in het midden en onderin. Ga uit van de kleinste maat.",
          "De tweede is de vloer vergeten. Ligt er nog een drempel, een deurmat of straks een nieuwe vloer, dan verandert de hoogte en loopt de deur aan.",
          "De derde is te strak meten. Een hordeur heeft speling nodig om te kunnen bewegen. Bij een plissé hordeur gaat het om een paar millimeter. Die ruimte hoort in de maat te zitten, niet eruit.",
        ],
      },
      {
        kop: "Wanneer u het beter niet zelf doet",
        alineas: [
          "Bij een schuifpui, bij een opening breder dan twee en een halve meter en bij een kozijn dat zichtbaar uit het lood staat, wordt zelf plaatsen lastig. Niet omdat het werk moeilijker is, maar omdat een meetfout daar veel zwaarder doorwerkt.",
          "In die gevallen is onze inmeetservice goedkoper dan een hor die niet past. Wij komen langs en meten op. De maatvoering is dan onze verantwoordelijkheid.",
        ],
      },
    ],
    vragen: [
      {
        question: "Hoe lang duurt het plaatsen van een hordeur?",
        answer:
          "Reken op ongeveer een uur voor een enkele deur, inclusief uitlijnen en controleren. Een dubbele deur duurt iets langer omdat beide helften op elkaar moeten aansluiten.",
      },
      {
        question: "Moet ik boren in mijn kozijn?",
        answer:
          "Bij een hordeur vrijwel altijd, omdat de deur zijn gewicht ergens kwijt moet. Bij onze inzethorren voor ramen hoeft dat juist niet: die klemmen zichzelf vast met een veerconstructie.",
      },
      {
        question: "Kan een hordeur ook in een huurwoning?",
        answer:
          "Dat hangt af van uw verhuurder, omdat er geboord wordt. Vraag het na voordat u bestelt, want een hor op maat kunnen wij niet terugnemen.",
      },
    ],
    verwant: [
      { label: "Hordeuren op maat bekijken", href: "/producten/deurhorren" },
      { label: "Hor opmeten", href: "/advies/hor-opmeten" },
      { label: "Inmeetservice aanvragen", href: "/inmeetservice" },
    ],
  },
  {
    slug: "hor-schoonmaken",
    titel: "Hor schoonmaken zonder het gaas te beschadigen",
    metaTitel: "Hor schoonmaken: wat wel en niet werkt",
    metaBeschrijving:
      "Horgaas gaat jaren mee als u het goed schoonmaakt. Welke middelen veilig zijn, welke het gaas uitrekken en hoe vaak het nodig is.",
    doelterm: "hor schoonmaken",
    samenvatting:
      "Een hor maakt u schoon met lauw water, een scheutje afwasmiddel en een zachte borstel of microvezeldoek. Meer is het niet en meer moet het ook niet zijn. De meeste schade aan horgaas ontstaat niet door vuil maar door schoonmaken: een hogedrukreiniger rekt het gaas uit, een schuurspons maakt het dof en een allesreiniger met oplosmiddel tast de coating aan. Twee keer per jaar is genoeg, aan het begin en aan het eind van het seizoen.",
    bijgewerkt: "2026-11-17",
    secties: [
      {
        kop: "Zo doet u het",
        stappen: [
          "Haal de hor uit het kozijn en leg hem plat neer, op een handdoek of op het gras. Rechtop schoonmaken drukt het gaas uit vorm.",
          "Zuig eerst het losse stof eraf met de borstelmond van de stofzuiger, op de laagste stand.",
          "Maak een sopje van lauw water met een paar druppels afwasmiddel.",
          "Ga met een zachte borstel of een microvezeldoek in één richting over het gaas en boen niet heen en weer.",
          "Spoel af met de tuinslang op lage druk of met een plantenspuit.",
          "Laat de hor plat drogen voordat u hem terugzet. Een vochtig profiel geeft kringen op het kozijn.",
        ],
      },
      {
        kop: "Wat u beter niet gebruikt",
        lijst: [
          "Hogedrukreiniger. Dit is veruit de fout die wij het vaakst zien. Het gaas rekt uit en komt niet meer terug in vorm.",
          "Schuurspons of staalwol. Laat krassen achter in het gaas en in de lak van het profiel.",
          "Allesreiniger met ammoniak of oplosmiddel. Tast de coating van het gaas en de afwerking van het aluminium aan.",
          "Afwasborstel met harde haren. Werkt op de ruit, niet op gaas.",
        ],
      },
      {
        kop: "Plissé horren vragen iets anders",
        alineas: [
          "Een plissé hor heeft een gevouwen doek dat in de rails loopt. Die rails is het onderdeel dat aandacht nodig heeft, niet het doek.",
          "Zuig de onderrails uit of blaas hem schoon. Zand en stof in de geleiding zijn de reden dat een plissé hor stroef gaat lopen. Dat voelt als slijtage, maar het is gewoon vuil.",
          "Het doek zelf veegt u af met een licht vochtige microvezeldoek. Niet nat maken en niet in de was.",
        ],
      },
      {
        kop: "Hoe vaak schoonmaken?",
        alineas: [
          "Twee keer per jaar is voor de meeste woningen genoeg. Eén keer in het voorjaar voordat u de horren weer gebruikt en één keer in het najaar voordat ze opgeborgen worden.",
          "Woont u aan een drukke weg, vlak bij de kust of naast akkerland, maak er dan drie of vier keer per jaar van. Fijnstof, zout en landbouwstof hechten zich sterker dan gewoon huisstof.",
        ],
      },
    ],
    vragen: [
      {
        question: "Mag horgaas in de wasmachine?",
        answer:
          "Nee. Het doek van een plissé hor heeft vouwen die precies op hun plek moeten blijven zitten. Een wasprogramma haalt die eruit. Gaas van een inzethor zit vast in het profiel en gaat er sowieso niet uit.",
      },
      {
        question: "Hoe krijg ik vet of aanslag van de keukenhor af?",
        answer:
          "Gebruik hetzelfde sopje maar laat het vijf minuten intrekken voordat u borstelt. Vet laat los door weken, niet door kracht.",
      },
      {
        question: "Mijn gaas is dof geworden, is dat vuil?",
        answer:
          "Meestal wel, maar als het na schoonmaken dof blijft is de coating beschadigd. Dat is niet te herstellen, wel te vervangen. Losse gaasdoeken zijn bij ons na te bestellen.",
      },
    ],
    verwant: [
      { label: "Hor repareren", href: "/advies/hor-repareren" },
      { label: "Welk horgaas past bij u", href: "/advies/horgaas-kiezen" },
      { label: "Onze horren bekijken", href: "/producten" },
    ],
  },
  {
    slug: "hor-repareren",
    titel: "Hor repareren of horgaas vervangen",
    metaTitel: "Hor repareren en horgaas vervangen",
    metaBeschrijving:
      "Een gat in het gaas, een losse klem of een stroeve plissé hor. Wat u zelf oplost, wat vervangen moet worden en wanneer repareren niet meer loont.",
    doelterm: "hor repareren",
    samenvatting:
      "De meeste horschades zijn te repareren zonder de hele hor te vervangen. Een klein gaatje plakt u dicht met een reparatiepatch en een versleten veerklem vervangt u afzonderlijk. Een stroef lopende plissé hor is bijna altijd een vieze rails en geen kapotte hor. Vervangen loont pas als het gaas op meerdere plekken scheurt of als het profiel verbogen is. Losse onderdelen zoals gaas, klemmen en profielen zijn bij ons na te bestellen.",
    bijgewerkt: "2026-11-17",
    secties: [
      {
        kop: "Een gat of scheur in het gaas",
        alineas: [
          "Tot ongeveer een centimeter is een reparatiepatch de snelste oplossing. Dat is een zelfklevend stukje gaas dat u over het gat drukt. Maak het gaas eromheen eerst schoon en droog, anders laat de lijm na een paar weken los.",
          "Is de scheur langer, dan is dichtplakken uitstel. De spanning in het gaas trekt de scheur verder open en u ziet de patch bovendien zitten. In dat geval vervangt u het hele doek.",
        ],
      },
      {
        kop: "Horgaas vervangen in een inzethor",
        alineas: [
          "Twee woorden vooraf. De keder is het rubberen koordje dat het gaas in de groef van het profiel klemt. Een kederroller is het wieltje waarmee u dat koordje terugdrukt. Zo'n roller kost bij de bouwmarkt een paar euro.",
        ],
        stappen: [
          "Leg de hor plat en wip de rubberen kederstrip met een platte schroevendraaier uit de groef.",
          "Haal het oude gaas eruit en gooi de keder niet weg, die kunt u meestal hergebruiken.",
          "Leg het nieuwe gaas over het frame, zodat het aan alle kanten ruim overlapt.",
          "Begin in het midden van de lange zijde en druk de keder met een kederroller terug in de groef.",
          "Houd het gaas licht op spanning terwijl u rolt, maar trek het niet strak. Te strak getrokken gaas trekt het profiel krom.",
          "Snijd de overlap af met een afbreekmes, net buiten de keder.",
        ],
      },
      {
        kop: "Een plissé hor die stroef loopt",
        alineas: [
          "Dit is in negen van de tien gevallen vuil in de onderrails en geen defect. Zuig de rails uit en veeg hem na met een licht vochtige doek.",
          "Helpt dat niet, controleer dan of de rails nog recht ligt. Een rails waar iemand op gestapt heeft of die ingedrukt is, klemt het doek.",
          "Smeer de rails niet met olie of siliconenspray. Dat werkt een week en trekt daarna stof aan, waardoor het probleem erger terugkomt.",
        ],
      },
      {
        kop: "Wanneer repareren niet meer loont",
        lijst: [
          "Het profiel is verbogen of gescheurd. Dan sluit de hor nooit meer goed aan.",
          "Het gaas scheurt op meerdere plekken tegelijk. Dat betekent dat de coating overal verouderd is.",
          "De hor is ouder dan tien jaar en het gaas is bros. Nieuw gaas in een oud profiel houdt het dan niet lang.",
        ],
      },
      {
        kop: "Garantie",
        alineas: [
          "Wij geven drie jaar garantie op constructie en onderdelen. Schade door gebruik, zoals een scheur die ontstaat doordat er iets tegenaan gewaaid is, valt daar niet onder. Twijfelt u of iets onder de garantie valt, stuur dan een foto mee als u contact opneemt. Dat scheelt een keer heen en weer mailen.",
        ],
      },
    ],
    vragen: [
      {
        question: "Kan ik losse onderdelen nabestellen?",
        answer:
          "Ja. Gaas, klemmen en profielen zijn los te bestellen. Geef bij uw aanvraag het type hor en de maat door, dan weten wij welk profiel erin zit.",
      },
      {
        question: "Wat kost horgaas vervangen?",
        answer:
          "Dat hangt af van het formaat en het type gaas. Een doek standaardgaas is een fractie van de prijs van een nieuwe hor, dus zolang het profiel nog onbeschadigd is, loont vervangen vrijwel altijd.",
      },
      {
        question: "Mijn hond heeft door het gaas gelopen, wat nu?",
        answer:
          "Vervang het doek en kies dan petscreen. Dat gaas is een stuk sterker en is bedoeld voor huishoudens met honden of katten.",
      },
    ],
    verwant: [
      { label: "Welk horgaas past bij u", href: "/advies/horgaas-kiezen" },
      { label: "Hor schoonmaken", href: "/advies/hor-schoonmaken" },
      { label: "Contact opnemen", href: "/contact" },
    ],
  },
  {
    slug: "horgaas-kiezen",
    titel: "Welk horgaas past bij uw situatie",
    metaTitel: "Horgaas kiezen: standaard, pollen of petscreen",
    metaBeschrijving:
      "Standaardgaas, anti-pollengaas of petscreen. Het verschil in doorkijk, luchtdoorlaat en sterkte. Zo kiest u het gaas dat bij uw situatie past.",
    doelterm: "pollengaas",
    samenvatting:
      "Er zijn drie soorten horgaas en de keuze hangt af van wat u tegen wilt houden. Standaardgaas houdt insecten tegen en laat het meeste licht en lucht door. Anti-pollengaas heeft een veel fijnere structuur en vangt ook stuifmeel. Dat merkt u als u hooikoorts heeft. Petscreen is grover maar vele malen sterker en is bedoeld voor huishoudens met een hond of kat. Fijner gaas betekent altijd iets minder doorkijk en iets minder luchtstroom.",
    bijgewerkt: "2026-11-17",
    secties: [
      {
        kop: "Standaardgaas",
        alineas: [
          "Dit is het gaas dat in de meeste horren zit en voor de meeste woningen de juiste keuze. Het houdt muggen, vliegen en wespen tegen en u kijkt er nagenoeg ongehinderd doorheen.",
          "Kies dit tenzij u een concrete reden heeft om het niet te doen. Fijner of sterker gaas gaat altijd iets ten koste van de doorkijk of de luchtstroom. Dat merkt u elke dag, terwijl u de extra eigenschap misschien maar een paar weken per jaar nodig heeft.",
        ],
      },
      {
        kop: "Anti-pollengaas",
        alineas: [
          "De mazen zijn zoveel fijner dat stuifmeel er grotendeels buiten blijft. Mensen met hooikoorts die hun slaapkamerraam 's nachts open willen, merken hier het meeste van.",
          "Er is een keerzijde: het gaas is dichter, dus er gaat minder lucht doorheen en de doorkijk is wat melkachtiger. In een slaapkamer weegt dat vrijwel nooit op tegen een nacht doorslapen. In een woonkamer met uitzicht weegt het soms wel.",
          "Overweeg het per ruimte in plaats van voor het hele huis. Anti-pollengaas op de slaapkamer en standaardgaas beneden is een heel normale combinatie.",
        ],
      },
      {
        kop: "Petscreen",
        alineas: [
          "Petscreen is letterlijk huisdierengaas. Het is gemaakt van dikkere draad en is bestand tegen nagels en tegen een hond die ertegenaan springt. Dit is het gaas dat u kiest als een gewone hor binnen één seizoen kapotgaat.",
          "Het gaas is zichtbaar grover en donkerder dan standaardgaas. Dat is geen gebrek maar de reden dat het sterk is.",
        ],
      },
      {
        kop: "Kort naast elkaar",
        lijst: [
          "Doorkijk: standaard is het best, petscreen het minst.",
          "Luchtdoorlaat: standaard is het best, anti-pollengaas het minst.",
          "Sterkte: petscreen is veruit het sterkst.",
          "Houdt stuifmeel tegen: alleen anti-pollengaas.",
        ],
      },
      {
        kop: "Twijfelt u?",
        alineas: [
          "Bel ons even. Welk gaas verstandig is hangt af van de ruimte, de ligging en wie er woont. Dat is in twee minuten aan de telefoon duidelijker dan in een vergelijkingstabel. U kunt het gaas later overigens los vervangen zonder de hele hor te vernieuwen.",
        ],
      },
    ],
    vragen: [
      {
        question: "Kan ik later ander gaas in dezelfde hor krijgen?",
        answer:
          "Ja. Het gaas zit met een rubberen keder in het profiel en is te vervangen zonder dat de hor eruit hoeft. Losse doeken zijn na te bestellen.",
      },
      {
        question: "Houdt anti-pollengaas ook fijnstof tegen?",
        answer:
          "Gedeeltelijk, maar het is er niet voor gemaakt en wij claimen dat ook niet. Het is ontwikkeld voor stuifmeel.",
      },
      {
        question: "Is petscreen nodig bij een kat die niet naar buiten gaat?",
        answer:
          "Meestal wel. Een kat hoeft niet naar buiten te willen om zijn nagels in het gaas te zetten. Juist bij inzethorren op kattenhoogte is petscreen het overwegen waard.",
      },
    ],
    verwant: [
      { label: "Raamhorren op maat", href: "/producten/raamhorren" },
      { label: "Hor repareren", href: "/advies/hor-repareren" },
      { label: "Hor schoonmaken", href: "/advies/hor-schoonmaken" },
    ],
  },
  {
    slug: "hor-opmeten",
    titel: "Hor opmeten: welke maat heeft u nodig",
    metaTitel: "Hor opmeten zonder meetfout",
    metaBeschrijving:
      "Dagmaat of buitenmaat, waar u precies meet en waarom u op drie plekken moet meten. De meetinstructie per type hor.",
    doelterm: "hor opmeten",
    samenvatting:
      "Welke maat u opgeeft hangt af van het type hor. Voor een inzethor meet u de dagmaat, dus de kleinste vrije opening in het kozijn. Voor een voorzethor meet u de buitenmaat van het kozijn, omdat de hor ervoor komt. Meet altijd op drie plekken: boven, midden en onder. Geef bij een inzethor de kleinste maat door. Trek zelf geen speling af, dat doen wij. Trekt u er zelf ook iets af, dan wordt de hor te klein en gaat hij rammelen.",
    bijgewerkt: "2026-11-17",
    secties: [
      {
        kop: "Dagmaat of buitenmaat",
        alineas: [
          "De dagmaat is de vrije opening: van kozijnhout tot kozijnhout, de ruimte waar daglicht doorheen valt. Die maat heeft u nodig bij alles wat in het kozijn valt, dus bij inzethorren en bij veerstifthorren, die met uitschuifbare veerstiften in het kozijn worden geklemd.",
          "De buitenmaat is de maat over het kozijn heen. Die heeft u nodig bij alles wat voor het kozijn komt, dus bij voorzethorren en bij de meeste hordeuren.",
          "Weet u niet zeker in welke categorie uw situatie valt, meet dan beide maten en geef ze allebei door. Wij halen er dan de juiste uit.",
        ],
      },
      {
        kop: "Meet op drie plekken",
        alineas: [
          "Vrijwel geen enkel kozijn is overal precies even breed. Een verschil van drie of vier millimeter tussen boven en onder is volstrekt normaal, ook in nieuwbouw.",
          "Meet daarom de breedte boven, in het midden en onderin. Meet de hoogte links, in het midden en rechts. Bij een inzethor geeft u de kleinste maat door, want die bepaalt of de hor er überhaupt in past.",
        ],
      },
      {
        kop: "Let op deze vier dingen",
        lijst: [
          "Meet in millimeters en niet in centimeters. Een afronding van een halve centimeter is bij een hor het verschil tussen passen en niet passen.",
          "Haal eerst het meetlint langs het kozijn zonder iets te noteren, zodat u ziet waar de vernauwingen zitten.",
          "Kijk naar obstakels in het kozijn, zoals een raamboompje, een scharnier of een rolluikkast. Die bepalen hoeveel inbouwdiepte er overblijft, dus hoeveel ruimte er in het kozijn is om de hor in te zetten.",
          "Houd rekening met de vloer bij hordeuren. Een drempel, een deurmat of een vloer die nog gelegd moet worden verandert de hoogte.",
        ],
      },
      {
        kop: "Draai-kiepramen",
        alineas: [
          "Bij een draai-kiepraam komt de hor aan de binnenzijde en moet het raam er nog langs kunnen kiepen. De inbouwdiepte is daarom belangrijker dan bij een gewoon raam.",
          "Is er te weinig diepte, dan is een voorzet-inzethor de oplossing. Die komt op het kozijn in plaats van erin. Dan heeft u de buitenmaat nodig.",
        ],
      },
      {
        kop: "Liever niet zelf meten",
        alineas: [
          "Dat hoeft ook niet. Meten is wel de stap waar een fout geld kost: alles wordt op maat gemaakt, dus een verkeerd gemeten hor kunnen wij niet terugnemen.",
          "Met onze inmeetservice komen wij bij u langs en meten wij op. De maatvoering is dan onze verantwoordelijkheid. Bij meerdere ramen of bij een schuifpui verdient dat zich bijna altijd terug.",
        ],
      },
    ],
    vragen: [
      {
        question: "Moet ik speling aftrekken van mijn maat?",
        answer:
          "Nee. Geef de werkelijk gemeten maat door. Wij verwerken de benodigde speling in de productie. Trekt u er zelf ook nog iets af, dan wordt de hor te klein.",
      },
      {
        question: "Hoe meet ik een dakraam op?",
        answer:
          "Bij Velux en Fakro staat het typenummer op een plaatje aan de bovenzijde van het raam. U ziet het als u het raam openklapt. Dat nummer is nauwkeuriger dan zelf meten, dus geef dat door als u het kunt vinden.",
      },
      {
        question: "Wat als ik toch verkeerd meet?",
        answer:
          "Omdat het maatwerk is kunnen wij de hor niet terugnemen. Twijfelt u over uw maten, stuur ze dan vooraf naar ons toe met een foto van het kozijn. Wij kijken er gratis naar.",
      },
    ],
    verwant: [
      { label: "Inmeetservice aanvragen", href: "/inmeetservice" },
      { label: "Hordeur plaatsen", href: "/advies/hordeur-plaatsen" },
      { label: "Alle horren bekijken", href: "/producten" },
    ],
  },
  {
    slug: "hor-draaikiepraam",
    titel: "Hor voor een draai-kiepraam: welke past er wel",
    metaTitel: "Hor voor draai-kiepraam: welke past er wel",
    metaBeschrijving:
      "Een draai-kiepraam kantelt én draait, dus de hor moet in de raamopening klemmen. Welke inzethor past, tot welke maat en wanneer u hem er even uit haalt.",
    doelterm: "hor draaikiepraam",
    samenvatting:
      "Voor een draai-kiepraam heeft u een hor nodig die binnen in de raamopening klemt en die u er in een paar seconden weer uit haalt. Is de raamopening diep genoeg, dan blijft die hor zitten als u het raam kiept. Draait u het raam helemaal open, dan zwaait het hele raamblad door de opening en moet de hor er even uit. Een inzethor is daarop gemaakt: hij klemt zonder boren of schroeven en is eenvoudig uitneembaar. Een hor die vóór het kozijn gemonteerd zit, kunt u er niet even tussenuit halen.",
    bijgewerkt: "2026-12-15",
    secties: [
      {
        kop: "Wat een draai-kiepraam anders maakt",
        alineas: [
          "Een draai-kiepraam heeft één raamboompje met drie standen. Omlaag is het raam dicht. Horizontaal draait het hele raam als een deur de kamer in. Rechtop kantelt alleen de bovenkant naar binnen, terwijl de onderkant als scharnierpunt in het kozijn blijft staan.",
          "U komt ook de schrijfwijze draaikiepraam zonder streepje tegen. Dat is hetzelfde raam.",
          "Die twee open standen vragen heel verschillende dingen van een hor. Bij het kantelen komt alleen de bovenkant van het raamblad een stuk naar binnen en blijft de rest van de opening vrij. Bij het draaien gaat het hele raamblad door de opening heen, de kamer in.",
          "Daar zit het antwoord al in. Een hor die in de opening klemt, kan blijven zitten als u kiept, op voorwaarde dat de opening dieper is dan de afstand die de bovenkant van het raamblad naar binnen aflegt. In een ondiep kunststof kozijn is die ruimte er niet altijd. Bij helemaal opendraaien moet de hor er hoe dan ook even uit. Dat is bij dit raamtype de normale gang van zaken, geen gebrek.",
        ],
      },
      {
        kop: "In het kozijn of op het kozijn",
        alineas: [
          "Er zijn twee plekken waar een hor kan zitten: binnen in de raamopening of ervoor. Een inzethor valt in de opening. Een voorzethor wordt aan de kamerzijde op het kozijn gemonteerd.",
          "Bij een draai-kiepraam is een inzethor de eerste keuze. Die zit vlak in het kozijn en laat het raam gewoon zijn werk doen. Blijft er in de opening te weinig diepte over voor een inzethor, dan komt de voorzet plissé hor in beeld. Daarvoor heeft u de buitenmaat nodig: de maat over het kozijn heen, niet de dagmaat.",
          "Buiten aan het kozijn is geen optie. Daar kunt u er zelf niet bij, niet om hem schoon te maken en niet om hem weg te halen. Op een verdieping helemaal niet.",
        ],
      },
      {
        kop: "De hor die hier in past",
        alineas: [
          "Een inzethor valt binnen in de raamopening en klemt zichzelf vast tussen de twee zijkanten van het kozijn. Die zijkanten heten samen de dagkant: het stuk kozijn dat u ziet als u van opzij in de opening kijkt.",
          "Onze Luxe Inzethor klemt vast zonder boren of schroeven en is eenvoudig uitneembaar. Dat laatste is bij dit raamtype geen bijzaak. U haalt hem eruit als u het raam helemaal opendraait of als de ruit gezeemd moet worden. Daarna zet u hem net zo snel weer terug. Wij maken hem van 300 tot 1500 millimeter breed, bij een hoogte van 300 tot 2000 millimeter.",
          "Is uw raam breder of hoger dan dat, dan komt u uit bij de Inzet Plissé Hor. Die zit op dezelfde plek in het kozijn, klemt net zo vast zonder boren of schroeven en is net zo eenvoudig uitneembaar, maar heeft een geplisseerd doek dat u opzij schuift. Wij maken deze hor van 300 tot 1800 millimeter breed, bij een hoogte van 300 tot 2400 millimeter.",
          "Bij dit model schuift u het doek opzij. Daarmee komt u bij het raamboompje en kunt u het raam kiepen, opnieuw als de diepte dat toelaat. Helemaal opendraaien gaat er niet mee, want de rails boven en onder blijven in de opening staan en daar zwaait het raamblad doorheen. Zet u dit raam regelmatig helemaal open, houd er dan rekening mee dat dit model daar niet op gemaakt is.",
          "Blijft er in de dagkant te weinig diepte over voor een inzethor, stuur ons dan een foto van het geopende raam met uw maten erbij. Wat er in zo'n kozijn nog kan, verschilt per situatie. Daar zeggen wij liever iets over nadat wij het gezien hebben.",
        ],
      },
      {
        kop: "Controleer eerst de inbouwdiepte",
        alineas: [
          "Een inzethor heeft diepte nodig in de dagkant. Vijf dingen bepalen hoeveel daarvan overblijft.",
        ],
        lijst: [
          "Het raamblad zelf. Dat komt in de kiepstand de kamer in en heeft die ruimte dus als eerste nodig.",
          "Het raamboompje. Dat zit op het raamblad en steekt de kamer in, dus de hor moet erlangs kunnen zonder ertegenaan te komen.",
          "Het beslag dat het raam in de kiepstand houdt. Dat zit bovenin en neemt daar een deel van de opening in.",
          "Een rolluikkast. Een inbouwkast neemt bovenin hoogte weg, dus meet de hoogte tot de onderkant van de kast.",
          "Gordijnen of een vitragerail aan de binnenzijde. De hor past daar meestal wel achter, maar u moet er nog bij kunnen om hem uit te nemen.",
        ],
      },
      {
        kop: "Opmeten en bestellen",
        alineas: [
          "Voor een inzethor geeft u de dagmaat door: de vrije opening van kozijn tot kozijn, in millimeters. Meet de breedte boven, in het midden en onderin. Doe daarna hetzelfde met de hoogte, dus links, in het midden en rechts.",
          "Geef de kleinste breedte en de kleinste hoogte door, want die bepalen of de hor er nog in past. Verschillen uw maten onderling meer dan een paar millimeter, zet dat er dan bij. Trek er zelf niets vanaf. De benodigde speling verwerken wij in de productie.",
          "Bij het bestellen kiest u ook de profieldiepte. Daar komt de diepte die u net gemeten heeft terug. Het standaardprofiel is 19 millimeter diep en houdt 16 millimeter vrij. Dat volstaat in een kozijn zonder obstakels. Zit er een ventilatierooster of een lekdorpel in de weg, dan gaat u naar een dieper profiel, tot 43 millimeter met 40 millimeter vrije ruimte. Weet u het niet zeker, geef dan uw gemeten diepte door, dan kiezen wij het profiel.",
          "Elke hor maken wij op maat, dus een verkeerd gemeten hor kunnen wij niet terugnemen. Weet u niet zeker of u goed gemeten heeft, laat uw maten dan eerst door ons nakijken. Een foto van het kozijn erbij is genoeg.",
        ],
      },
    ],
    vragen: [
      {
        question: "Welke hor voor draai-kiepraam?",
        answer:
          "Een inzethor, dus een hor die binnen in de raamopening zit. Bij ons is dat de Luxe Inzethor, tot 1500 millimeter breed bij 2000 millimeter hoog. Boven die maat gaat u naar de Inzet Plissé Hor, tot 1800 bij 2400 millimeter. Bij allebei geldt dat u het raam kunt blijven kiepen zolang er genoeg diepte in de dagkant zit. Wilt u het raam ook helemaal kunnen opendraaien, kies dan de Luxe Inzethor: die neemt u er in een paar seconden uit.",
      },
      {
        question: "Kan ik zelf een hor voor mijn draai-kiepraam maken?",
        answer:
          "Dat kan. In de bouwmarkt liggen aluminium profielsets met een rol gaas en een rubberen keder om dat gaas mee vast te zetten. U zaagt het profiel zelf op maat. Het staat of valt met zuiver zagen onder 45 graden en met een frame dat in één vlak blijft. Zaagt u één hoek niet strak, dan sluit het gaas daar niet aan en komen de muggen precies daar binnen.",
      },
      {
        question: "Waarom is een hor zo duur?",
        answer:
          "Een rol gaas uit de bouwmarkt is een stuk goedkoper en dat klopt ook: dat is gaas op een rol. Wat u bij ons betaalt, zit in het profiel dat per raam op maat wordt gezaagd. Daarnaast betaalt u voor het maatwerk uit onze eigen Nederlandse fabriek en voor de klemmen en hoeken die het frame strak in het kozijn houden. Voor een schuurraam is die rol gaas een prima keuze. Voor een slaapkamerraam dat de hele zomer openstaat merkt u het verschil elke nacht.",
      },
      {
        question: "Welke hor is geschikt voor een raam dat naar buiten draait?",
        answer:
          "Daar speelt iets anders: bij een naar buiten draaiend raam zit meestal een uitzetijzer in de weg, de stang waarmee u het raam vastzet. U heeft dan een hor nodig die u opzij kunt schuiven om bij die stang te komen. In ons stuk over horren voor een raam met uitzetijzer staat hoe dat werkt.",
      },
    ],
    verwant: [
      { label: "Luxe Inzethor bekijken", href: "/producten/luxe-inzethor" },
      {
        label: "Inzet Plissé Hor bekijken",
        href: "/producten/inzet-plisse-hor",
      },
      { label: "Hor opmeten", href: "/advies/hor-opmeten" },
      {
        label: "Hor voor een raam met uitzetijzer",
        href: "/advies/hor-uitzetraam",
      },
    ],
  },
  {
    slug: "hor-uitzetraam",
    titel: "Hor voor een raam met uitzetijzer",
    metaTitel: "Hor voor raam met uitzetijzer",
    metaBeschrijving:
      "Bij een naar buiten draaiend raam zit de stang van het uitzetijzer in de weg. Welke hor u dan kiest en hoe u ziet of een inzet- of voorzethor past.",
    doelterm: "hor voor raam met uitzetijzer",
    samenvatting:
      "Bij een raam dat naar buiten draait moet u bij het uitzetijzer kunnen, de stang waarmee u het raam openzet en vastklikt. Een hor die de hele opening afdekt zit daar precies voor. De oplossing is een plissé hor waarvan u het doek opzij schuift: in het kozijn als er diepte genoeg is, anders op het kozijn. Een hor met een uitsparing rond het beslag kan ook, maar die laat op die plek muggen door.",
    bijgewerkt: "2026-12-15",
    secties: [
      {
        kop: "Eerst vaststellen wat voor raam u heeft",
        alineas: [
          "Zet het raam open en kijk welke kant het op gaat. Gaat het van u af, dan heeft u een naar buiten draaiend raam. Komt het de kamer in, dan is het een draaiend of een draai-kiepraam en gelden andere regels.",
          "Kijk daarna waar het beslag zit. Het uitzetijzer is de metalen stang tussen kozijn en raam waarmee u het raam in een stand vastzet. Zit die stang onderin of opzij aan de kamerzijde, dan komt een hor er precies overheen te staan.",
          "Let ook op hoe u het raam bedient. Bij het ene raam klikt u de stang over een pen. Bij het andere draait u aan een zwengel. Die handeling moet u met de hor erin kunnen blijven doen.",
        ],
      },
      {
        kop: "Waarom het uitzetijzer het probleem is",
        alineas: [
          "Bij dit raamtype zit de hor aan de kamerzijde, want aan de buitenkant kunt u er niet bij om hem schoon te maken of weg te halen. Precies daar zit ook het uitzetijzer.",
          "Zet u er een hor in die de hele opening afdekt, dan zit die tussen u en de stang in. Het raam openzetten kan dan alleen nog door eerst de hor weg te halen. Dat doet u één keer. Daarna blijft het raam dicht.",
        ],
      },
      {
        kop: "Een plissé hor die u opzij schuift",
        alineas: [
          "Bij een plissé hor zit het doek in vouwen, zoals bij een harmonica. U schuift het naar één kant en dan staat de opening vrij. Zo komt u bij het uitzetijzer, zet u het raam in de stand die u wilt en schuift u het doek daarna weer dicht.",
          "De Inzet Plissé Hor zit in het kozijn zelf. Omdat het doek naar de zijkant gaat, blijft de stang bereikbaar zonder dat de hor uit het kozijn hoeft. Wij maken hem van 300 tot 1800 millimeter breed, bij een hoogte van 300 tot 2400 millimeter.",
        ],
      },
      {
        kop: "Een uitsparing rond het beslag",
        alineas: [
          "De tweede route is het gaas uitsparen op de plek van de stang. U houdt dan een hor met een vast frame waar een hoek uit is gesneden, zodat het beslag erdoorheen steekt.",
          "Daar zit één nadeel aan: een uitsparing is een opening in het gaas. Muggen gaan daar gewoon doorheen. Hoe strak het sluit, hangt helemaal af van de vorm van het beslag.",
          "Dit kunt u niet in de webshop aanvinken. Stuur een foto van het geopende raam mee bij uw aanvraag, dan laten wij weten wat in uw geval verstandiger is: een uitsparing of een hor die opzij schuift.",
        ],
      },
      {
        kop: "Inzet of voorzet: hoe u kiest",
        alineas: [
          "Een inzethor valt in de opening. Een voorzethor komt ervoor op het kozijn. Bij een raam met uitzetijzer bepaalt de inbouwdiepte welke van de twee kan.",
          "Die diepte meet u van de kamerzijde van het kozijn tot het gesloten raamblad. Neemt het beslag daar het grootste deel van in, dan blijft er voor een inzethor te weinig over.",
          "Blijft er wel ruimte over, dan bepaalt die maat welk profiel u kiest. Het standaardprofiel is 19 millimeter diep en houdt 16 millimeter vrij, genoeg voor een kozijn zonder obstakels. Zit er een ventilatierooster of een lekdorpel in de weg, dan gaat u naar een dieper profiel, tot 43 millimeter met 40 millimeter vrije ruimte. Weet u het niet zeker, geef dan uw gemeten diepte door.",
          "De Voorzet Plissé Hor is voor die situatie gemaakt. Hij heeft hetzelfde geplisseerde doek, maar wordt op het kozijn gemonteerd in plaats van erin. De opening zelf blijft daardoor helemaal vrij voor het beslag. Houd er wel rekening mee dat zo'n hor op het kozijn wordt bevestigd, dus daar komen bevestigingsgaatjes in.",
          "Voor een voorzethor geeft u de buitenmaat van het kozijn door en niet de dagmaat. Wij maken deze uitvoering van 300 tot 1500 millimeter breed, bij een hoogte van 300 tot 2000 millimeter. Valt uw raam daarbuiten, geef uw maten dan aan ons door voordat u iets bestelt.",
        ],
      },
      {
        kop: "Wat u aan ons doorgeeft",
        lijst: [
          "Hoe het raam opengaat: naar buiten draaiend, naar binnen draaiend of kantelend.",
          "Waar de stang van het uitzetijzer zit, dus onderin of opzij.",
          "De inbouwdiepte, gemeten van de kamerzijde van het kozijn tot het gesloten raamblad.",
          "De dagmaat en de buitenmaat allebei, als u twijfelt welke van de twee wij nodig hebben.",
          "Een foto van het raam in open stand. Daar zien wij in één blik aan welk beslag erin zit.",
        ],
      },
    ],
    vragen: [
      {
        question: "Kan ik het raam nog gewoon openzetten met een hor erin?",
        answer:
          "Bij een plissé hor wel. U schuift het doek opzij, zet het raam in de stand die u wilt en schuift het doek terug. Bij een hor die de hele opening afdekt niet: die moet er dan eerst uit.",
      },
      {
        question: "Hoe weet ik of er genoeg inbouwdiepte is voor een inzethor?",
        answer:
          "Meet van de kamerzijde van het kozijn tot het gesloten raamblad en kijk hoeveel van die diepte het beslag al inneemt. Wat overblijft bepaalt het profiel: 19 millimeter voor een kozijn zonder obstakels, dieper als er een ventilatierooster of een lekdorpel zit, tot 43 millimeter. Blijft er minder over dan het ondiepste profiel nodig heeft, dan komt de hor op het kozijn in plaats van erin.",
      },
      {
        question: "Beschadigt het uitzetijzer de hor?",
        answer:
          "Niet als de hor zo gekozen is dat de stang er niet tegenaan komt. Schuurt het beslag toch langs het doek, schuif het doek dan opzij voordat u het raam bedient en laat het ons weten. Een beschadigd doek kunt u bij ons los nabestellen, dus het hele systeem hoeft er niet aan.",
      },
      {
        question: "Kan ik de hor er in de winter uit halen?",
        answer:
          "Bij een plissé hor hoeft dat niet. Die blijft het hele jaar in of op het kozijn zitten en in de winter schuift u het doek helemaal opzij. U heeft dan vrij zicht en bedient het raam zoals u gewend bent. Een voorzethor zit op het kozijn bevestigd, dus die haalt u er sowieso niet even af.",
      },
    ],
    verwant: [
      {
        label: "Inzet Plissé Hor bekijken",
        href: "/producten/inzet-plisse-hor",
      },
      {
        label: "Voorzet Plissé Hor bekijken",
        href: "/producten/voorzet-plisse-hor",
      },
      { label: "Hor opmeten", href: "/advies/hor-opmeten" },
    ],
  },
  {
    slug: "hordeur-dubbele-deuren",
    titel: "Hordeur voor dubbele openslaande deuren",
    metaTitel: "Hordeur voor dubbele deuren",
    metaBeschrijving:
      "Twee openslaande deuren vragen om een hor die in het midden sluit. Zo meet u de hele opening op en zo voorkomt u de fout die het vaakst gemaakt wordt.",
    doelterm: "dubbele hordeur",
    samenvatting:
      "Bij twee openslaande deuren of een brede tuindeur kiest u een hordeur die in het midden sluit. Twee plissédelen komen dan vanuit de zijkanten naar elkaar toe, zodat u beide deuren kunt blijven gebruiken en in het midden naar buiten loopt. Meet daarvoor de hele opening op en niet één deur: een dubbel stel is samen meestal breder dan de maximale maat van een enkele hordeur. Die ene maat is wat wij bij dubbele deuren het vaakst mis zien gaan.",
    bijgewerkt: "2026-12-15",
    secties: [
      {
        kop: "Waarom één schuivend deel hier tekortschiet",
        alineas: [
          "Een enkele plissé hordeur schuift vanaf één kant dicht. Bij één deur werkt dat prettig: u trekt het doek in één beweging open en aan de zijkant blijft maar een smal pakket over.",
          "Een enkele uitvoering maken wij tot 1200 millimeter breed. Twee openslaande deuren halen samen al gauw 1800 tot 2000 millimeter, dus daar valt één schuivend deel af.",
          "Een dubbele uitvoering deelt die breedte in tweeën. Twee plissédelen komen vanuit de zijkanten naar het midden en sluiten daar op elkaar. U loopt er in het midden doorheen, net als bij de deuren zelf.",
        ],
      },
      {
        kop: "Zo meet u de doorgang op",
        stappen: [
          "Zet beide deuren open, zodat de hele doorgang vrij voor u ligt.",
          "Meet op ongeveer een meter hoogte de breedte over het hele kozijn, dus van de buitenzijde links tot de buitenzijde rechts. Een hordeur komt vóór het kozijn te staan, dus die buitenmaat hebben wij nodig.",
          "Meet dezelfde maat op twee andere hoogtes, bovenin en onderin. Zo'n brede opening is bijna nooit overal even breed.",
          "Meet de hoogte links, in het midden en rechts, vanaf de vloer waar de hordeur op komt te staan.",
          "Noteer alles in millimeters en geef de kleinste breedte en de kleinste hoogte aan ons door. Verschillen de maten onderling meer dan een paar millimeter, meld dat er dan bij. Omdat elke hordeur op maat wordt gemaakt, kunnen wij een verkeerd gemeten hordeur niet terugnemen.",
          "Weet u niet zeker waar het kozijn ophoudt, meet dan ook de vrije opening en geef beide maten door.",
        ],
      },
      {
        kop: "Waar het misgaat",
        lijst: [
          "De maat van één deur doorgeven. Bij twee deuren van 900 millimeter is de doorgang geen 900 millimeter maar ruim 1800.",
          "Binnen in de opening meten terwijl de hordeur voor het kozijn komt te staan. De hordeur wordt dan te smal en sluit aan weerszijden niet op het kozijn aan.",
          "De vloer vergeten. Meet de hoogte vanaf de vloer die er straks ligt en niet vanaf de vloer die er nu ligt. In het stuk over een hordeur plaatsen staat waar dat misgaat.",
          "Vergeten dat de deuren zelf ook ergens heen moeten. Draaien uw deuren naar binnen, dan zwaaien ze tegen de hordeur aan. Dat lost u niet op door het doek opzij te schuiven, want de rails blijven in de doorgang staan. Leg die situatie eerst aan ons voor.",
        ],
      },
      {
        kop: "Hoe de twee delen in het midden sluiten",
        alineas: [
          "De twee plissédelen komen in het midden samen en worden daar magnetisch vastgehouden. U duwt ze met één hand tegen elkaar en ze blijven dicht.",
          "Om naar buiten te lopen schuift u een van de twee delen opzij. Het maakt niet uit welke, want de twee helften zijn gelijk opgebouwd.",
        ],
      },
      {
        kop: "Wanneer een enkele hordeur genoeg is",
        alineas: [
          "Heeft u één deur die binnen die 1200 millimeter valt, dan kunt u met een enkele uitvoering toe. De Plissé Hordeur (Enkel) schuift vanaf één kant dicht en blijft op elke stand staan. Wij maken hem van 600 tot 1200 millimeter breed, bij een hoogte van 1800 tot 2600 millimeter. Hij heeft een lage ondergeleider, dus er ligt geen hoge rand in de doorgang waar u met een kinderwagen overheen moet.",
          "Heeft u een dubbel stel deuren, meet dan altijd eerst de hele opening op, ook als u de tweede deur in de praktijk dicht laat. Zo'n stel gaat vrijwel altijd over die grens heen, dus een enkele uitvoering valt dan af.",
          "Twijfelt u tussen de twee, geef dan uw maten door en vertel erbij hoe u de deuren gebruikt.",
        ],
      },
      {
        kop: "Plaatsen en laten opmeten",
        alineas: [
          "Een dubbele hordeur plaatsen duurt langer dan een enkele, omdat de twee helften in het midden precies op elkaar moeten uitkomen. Een kozijn dat uit het lood staat, laat daar een kier open. In het stuk over een hordeur plaatsen staat hoe u het kozijn uitlijnt.",
          "Meet u liever niet zelf, dan kunt u onze inmeetservice aanvragen. Wij komen dan langs en meten zelf op, dus de maatvoering ligt bij ons.",
          "Woont u verder weg, dan meet u zelf op. Stuur uw maten met een foto van de geopende deuren naar ons toe, dan controleren wij ze voordat de hordeur in productie gaat.",
        ],
      },
    ],
    vragen: [
      {
        question: "Kan ik mijn tuindeuren nog allebei gebruiken?",
        answer:
          "Ja. Daarvoor kiest u juist twee delen. U schuift het doek vanuit het midden naar de kant die u nodig heeft en opent de deur erachter gewoon.",
      },
      {
        question: "Hoe breed kan een dubbele hordeur zijn?",
        answer:
          "Van 1200 tot 2400 millimeter breed, bij een hoogte van 1800 tot 2600 millimeter. Valt uw doorgang buiten die maten, vraag ons dan eerst wat er mogelijk is.",
      },
      {
        question: "Moet ik de breedte van één deur of van de hele opening opgeven?",
        answer:
          "Van de hele opening, gemeten over het kozijn heen. De hordeur komt vóór het kozijn te staan en moet de volledige doorgang dekken. Meet daarom met beide deuren open, van de buitenzijde links tot de buitenzijde rechts.",
      },
      {
        question: "Mijn deuren draaien naar binnen, kan dat?",
        answer:
          "Niet zonder meer, want de deuren komen bij het openen tegen de hordeur aan. Het doek opzij schuiven helpt daar niet, omdat de rails in de doorgang blijven staan. Stuur ons een foto van de geopende deuren, dan laten wij u weten wat er in uw situatie mogelijk is.",
      },
    ],
    verwant: [
      {
        label: "Plissé Hordeur (Dubbel) bekijken",
        href: "/producten/plisse-hordeur-dubbel",
      },
      {
        label: "Plissé Hordeur (Enkel) bekijken",
        href: "/producten/plisse-hordeur-enkel",
      },
      { label: "Hordeur plaatsen", href: "/advies/hordeur-plaatsen" },
    ],
  },
];
