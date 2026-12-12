const types=['Všetko','Stavebnice','Plyšáky','Elektronika','Autá','Hry','Šport','Tvorenie','Figúrky']
const toys=`1LEGO Technic Ferrari F1
2Pokémon Snorlax
3Nintendo Switch 2
3Čarovný dráčik Skye
4Hot Wheels Super Loop
1LEGO Donkey Kong Arcade
2Squishmallows Axolotl
8Primal Hatch Megalodon
3VTech Kidi Superstar
8KPop Demon Hunters Rumi
3Robot Kockáč
6Futbalová lopta Mundial
3Robotické šteniatko
2Toy Story 5 Bullseye
3Karaoke s projektorom
8Armosaurs T-Rex Ajax
4Drevený vláčik
8Domček pre bábiky
8Zvieratká Mini Friends
3Toniebox Lite
7Giftie odznakovač
3Mini Brands gramofón
7Drevená kuchynka
2Flutter Monster
4Sklápač Max
4McLaren na diaľkové ovládanie
2Modrý macko
3Herný ovládač
5Rubikova kocka
4Zelený traktor
6Futbalová bránka
6Retro korčule
6Skateboard Street
6Basketbalová lopta
6Tenisová raketa Junior
4RC Monster Truck
4Pásový bager
4Hasičské auto
4Policajné auto
4Záchranársky vrtuľník
5Drevený šach
5UNO
5Rodinné preteky
5Jenga
5Dobble
3Detský fotoaparát
3Herné slúchadlá
3Tamagotchi
3Mini dron
3Vysielačky
1LEGO Harry Potter Rokfort
1LEGO Raketoplán
1LEGO Čerešňa
1LEGO Londýnsky autobus
1LEGO Millennium Falcon
2Panda červená
2Kapybara
2Medový macko
2Dúhový jednorožec
2Žralok obrovský
7Mikroskop
7Hvezdársky ďalekohľad
7Sopka v akcii
7Laboratórium kryštálov
7Vykopávky dinosaurov
7Maliarska súprava
7Náramky priateľstva
7Detský šijací stroj
7Play-Doh modelína
7Hrnčiarsky kruh
8Barbie
8Ken
8KPop Demon Hunters Mira
8KPop Demon Hunters Zoey
8Sylvanian Families Králiky
5Stolný futbal
6Stolný tenis
6Kolobežka
6Bedmintonová súprava
6Lietajúca futbalová lopta
3Programovateľný robot
3Instantný fotoaparát
3Elektronické bicie
3Dúhový klavír
3Tanečná podložka
1Magnetický hrad
1Guľôčková dráha
1Drevený zrub
1LEGO Buldozér
1LEGO Triceratops
8Safari Lev
8Safari Slon
8Safari Žirafa
8Safari Zebra
8Safari Hroch
5Štyri v rade
5Dúhové puzzle
5Beyblade X
6Jojo
6Speed stacking poháre`.split('\n').map((s,i)=>({id:i,name:s.slice(1),cat:+s[0],cost:[3,1,5,2,3,2,1,2,3,1,2,1,3,1,2,2,1,3,2,3][i%20]}))
const hints=`Prestriem stôl celej rodine.
Pomôžem odniesť ľahký nákup.
Odložím po večeri riad.
Poskladám a odložím opraté oblečenie.
Upracem spoločné hračky.
Odložím umytý riad z umývačky.
Pripravím súrodencovi desiatu.
Prečítam niekomu rozprávku.
Zavolám starým rodičom.
Napíšem niekomu pekný odkaz.
Pozvem do hry niekoho, kto je sám.
Požičiam spolužiakovi pomôcky.
Vysvetlím kamarátovi ťažkú úlohu.
Pochválim niekoho za snahu.
Vypočujem si kamaráta bez skákania do reči.
Pustím niekoho pred seba v rade.
Pomôžem upratať triedu.
Pochváľ mamu, že aká je pekná.
Pomôžem svojmu bratovi splniť úlohu od rodičov.
S rodičmi pôjdem na nákupy.`.split('\n')
const quips=['','Šéf stavby si ty. Aj keď poslednú kocku nájdeš až ráno v ponožke.','Profesionálny strážca vankúša. Plat si pýta v objatiach.','Zapni a ukáž, čo vieš. Rodičia si aj tak vypýtajú prvé kolo.','Parkovanie pod gaučom zadarmo. Vyťahovanie na vlastnú päsť.','Rodinný turnaj môže začať. Výhovorka „ja som ešte len trénoval“ platí raz.','Gauč si dá pauzu. Dnes zbieraš XP v reálnom svete.','Tvoj nápad, tvoje pravidlá. Upratovanie je posledný level.','Hlavná postava čaká na scenár. Dejový zvrat máš na starosti ty.']
const jokes=`Pit stop v obývačke. Pozor na zákrutu pri papučiach.
Objatie na plný výkon aj bez nabíjačky.
„Ešte jedno kolo.“ Slávna veta päť minút pred večerou.
Oheň na povel? Zatiaľ zvláda hlavne roztomilé pohľady.
Hore kolesami a stále na trati. Toto navigácia nedá.
Retro level, v ktorom má ocko konečne šancu vyhrať.
Úsmev 24/7. Aj v pondelok pred písomkou.
Keď si objednáš vajíčko a príde ti celý oceán.
Prvý koncert v izbe. Vstupné pre rodičov sú palacinky.
Spev, tanec a vrkoč s vlastným fanklubom.
Vyzerá nenápadne. Tvoj dom z kociek má iný názor.
Finále majstrovstiev sveta. Komentuješ ty, bráni mladší brat.
Papuču ti nezje. Už teraz má doma plusové body.
Na tomto koni sa ide rovno do krajiny snov.
Falošné tóny sú len remix originálu.
Krátke ruky, obrovská aura.
Meškanie päť minút. Na trati sedí mačka.
Štyri poschodia a ani jedna hypotéka.
Vyber si parťáka. Súboj o posledný medovník sa začína.
Rozprávkový playlist bez otravných reklám.
Vyrob trénerovi odznak za nervy z ocele.
Malá platňa, veľký vibe.
Otváram bistro. Dnes podávame vzduch so zemiakmi.
Príšera spod postele si práve vypýtala vlastný vankúš.
Náklad lega na ceste. Uvoľnite koberec!
Z nuly po okraj koberca za tri sekundy.
Modrá mu pristane viac ako pondelku.
Konečne budeš môcť povedať, že za to mohol ovládač.
Šesť farieb. Jedna otázka. Kto prelepil tie nálepky?
Farma volá. Dnes sa orie koberec.
Trafíš šibenicu alebo susedov plot?
Disco na ôsmich kolieskach.
Kickflip zatiaľ len v predstavách. Aj profíci raz začínali.
Trojka, ktorou sa doma pochváliš.
Tvoj servis. Súper zrazu potrebuje prestávku.
Spomaľovač? Myslíš skokanský mostík?
Sťahuješ piesok. Veľa piesku.
Sirénu si môžeš dorobiť ústami. Rodina ti poďakuje.
Páchateľ krádeže koláčov zanechal omrvinky.
Letecký pohľad na chaos v izbe.
Kráľ má len jeden krok. Dáma má celý plán.
Plus štyri. Kamarátstvo sa obnoví po večeri.
Vyhráva prvý v cieli. Alebo ten, kto nájde kocku.
Jeden zlý ťah a všetci zrazu kričia.
Vidíš zhodu? Tak prečo ju už kričí babka?
Tvoja prvá výstava bude na chladničke.
Herný zvuk v HD. Volanie na večeru tiež.
Digitálny miláčik s reálnym hladom.
Pilot bez kokpitu. Pristávacia plocha je pripravená.
Tu Základňa. Kakao je hotové. Prepínam.`.split('\n')
jokes.push(...`List z Rokfortu mešká? Postav si školu doma.
Odpočítavanie štartuje. Ponožky ostávajú na Zemi.
Stromček, ktorý kvitne aj v decembri.
Horné poschodie, prvý rad. Londýn ako na dlani.
Keď cesta do školy potrebuje hyperpohon.
Jediná panda, ktorá sa červená nonstop.
Kráľ chillovania. Aj domáca úloha pri ňom spomalí.
Med v cene nie je. Objatia sú neobmedzené.
Dúha dostala štyri nohy a vlastný účes.
Stráži more prikrývok pred pirátmi.
Zisti, ako vyzerá omrvinka v režime mega zoom.
Mesiac dnes hrá hlavnú úlohu.
Keď sa projekt z prírodovedy rozhodne vybuchnúť od radosti.
Vypestuj si vlastný poklad. Trpezlivosť je tu superschopnosť.
Archeológovia hľadajú kosti. Ty hľadáš aj druhú ponožku.
Biela plocha čaká. Daj jej poriadny glow up.
Pre celý tím. Aj pre kamoša, čo stále mešká.
Prvá módna kolekcia pre plyšákov je na ceste.
Pizza, drak alebo pizza pre draka?
Z hliny hrnček. Alebo veľmi originálna miska.
Ružová je dnes dress code.
Ken má plán. Zatiaľ ho nikomu nepovedal.
Mikrofón je pripravený. Kto dá najvyšší tón?
Rapová časť patrí tebe. Nádych a ideš.
Rodinka, ktorá zje aj poslednú mrkvu.
Derby na stole. VAR obsluhuje babka.
Malá loptička, veľká dráma.
Odraz, sklz a vietor vo vlasoch.
Košík, ktorý lieta aj bez nákupu.
Futbal v obývačke má nový level.
Prvý príkaz pre robota? Nájdi ovládač.
Fotka na papieri. Žiadne scrollovanie.
Bubeník v dome. Susedia dúfajú v slúchadlá.
Zlož si vlastnú zvučku na príchod zo školy.
Keď nohy hrajú a ruky majú voľno.
Hrad, ktorý drží pokope vďaka fyzike.
Gravitácia dnes robí nadčasy.
Chata na víkend pre tvoje figúrky.
Kopy kociek práve získali prirodzeného nepriateľa.
Tri rohy a nulová chuť cúvať.
Účes, ktorý prežije aj ranné vstávanie.
Najväčšie uši v partii. Všetky tajomstvá sú v bezpečí.
Na hornú poličku dosiahne aj bez stoličky.
Čierno-biely outfit, ktorý nikdy nevyjde z módy.
V bazéne zaberá dve dráhy.
Štvrtý žetón. Súper zrazu žiada odvetu.
Posledný dielik je vždy pod krabicou.
Roztoč arénu. Gravitácia čaká na svoju šancu.
Odíde a vráti sa. Na rozdiel od požičaného pera.
Postav vežu, zlož ju a skús prekonať svoj čas.`.split('\n'))

const additions = [
  ['Dres Real Madrid', 6, 2, 'Biely dres a špagety na obed. Toto bude ťažšie ako El Clásico.', 'futbal real madrid'],
  ['Dres FC Barcelona', 6, 2, 'Tiki-taka na chodbe. Mama práve odpískala koniec prvého polčasu.', 'futbal barca barça'],
  ['Album s futbalovými kartičkami', 6, 2, 'Máš trikrát toho istého brankára? Aspoň máš pokrytú celú bránu.', 'futbal karticky album'],
  ['Futbalové Monopoly', 5, 3, 'Kúpiš celý klub a o dve políčka ďalej nemáš ani na párok.', 'futbal monopoly'],
  ['LEGO Štadión Santiago Bernabéu', 1, 5, 'Real hrá dnes u teba. Lístky do prvého radu majú plyšáky.', 'futbal real madrid santiago bernabeo'],
  ['Mobil', 3, 5, 'Prvá správa od mamy príde z vedľajšej izby. „Príď jesť.“', 'telefon smartfon smartphone'],
  ['Tablet', 3, 4, 'Na veľkej obrazovke vidno každý detail. Aj odtlačky po čokoláde.', 'tablet'],
  ['EA SPORTS FC 27 pre PS5', 5, 3, 'Gól v 90. minúte. Opakovačku si pozrieš sedemkrát. Súper ani raz.', 'ps hra fc27 fc 27 playstation futbal'],
  ['LEGO Futbalové ihrisko', 1, 3, 'Rozhodca stojí na jednej kocke. Aj tak videl ten faul lepšie ako ty.', 'futbal ihrisko'],
  ['LEGO Štadión Camp Nou', 1, 5, 'Postav si vlastný Camp Nou. Yamal už čaká v tuneli, ale rozhodca sa stratil pod gaučom.', 'futbal fc barcelona barca barça camp nou yamal']
]
for (const [name,cat,cost,joke,tags] of additions) {
  toys.push({id:toys.length,name,cat,cost,tags,isNew:true})
  jokes.push(joke)
}
