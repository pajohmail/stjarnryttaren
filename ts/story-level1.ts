/**
 * 📚 BANA 1: DET MAGISKA BREVET
 * En omfattande introduktion till Stjärnriket
 * ~25 scener med flera vägar
 */

import { Scene } from './story-types.js';

export const level1Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 1.1: MORGONEN
    // ==========================================

    'level1_start': {
        id: 'level1_start',
        level: 1,
        emoji: '🌅',
        text: `Solen steg upp över hustaken och fyllde {NAMN}s rum med varmt, gyllene ljus.

Det var en alldeles vanlig morgon. Eller så trodde {NAMN} i alla fall.

Fåglarna sjöng utanför fönstret. En liten rödhake satt på fönsterkarmen och tittade in med sina små, svarta ögon.

{NAMN} gäspade och sträckte på sig. Vad skulle hen göra idag?`,
        choices: [
            {
                id: 'look_window',
                emoji: '🪟',
                text: 'Titta ut genom fönstret',
                nextScene: 'level1_window'
            },
            {
                id: 'go_breakfast',
                emoji: '🥣',
                text: 'Gå och äta frukost först',
                nextScene: 'level1_breakfast'
            },
            {
                id: 'stay_bed',
                emoji: '🛏️',
                text: 'Stanna i sängen lite till',
                nextScene: 'level1_bed'
            }
        ]
    },

    'level1_window': {
        id: 'level1_window',
        level: 1,
        emoji: '🪟',
        text: `{NAMN} gick fram till fönstret och tittade ut.

Trädgården låg stilla i morgonljuset. Blommorna glittrade av dagg. Men vänta... vad var det där?

Något lyste i gräset! Det blinkade i rosa och guld, nästan som om det ville fånga {NAMN}s uppmärksamhet.

Rödhaken på fönsterkarmen kvittrade och flög ner mot det lysande föremålet.

"Kom! Kom!" verkade fågeln säga.`,
        choices: [
            {
                id: 'go_garden_now',
                emoji: '🏃',
                text: 'Springa ut i trädgården direkt!',
                nextScene: 'level1_garden_pajamas'
            },
            {
                id: 'get_dressed',
                emoji: '👕',
                text: 'Klä på sig först',
                nextScene: 'level1_getting_dressed'
            }
        ]
    },

    'level1_bed': {
        id: 'level1_bed',
        level: 1,
        emoji: '😴',
        text: `{NAMN} vände sig om och drog täcket över huvudet. Bara fem minuter till...

Men det gick inte att somna om. Något kändes annorlunda idag. Luften nästan {{vibrerade}} av magi.

Plötsligt hördes ett svagt ljud. PLING! Som en liten klocka.

{NAMN} satte sig upp. Ljudet kom från... trädgården?

Rödhaken utanför fönstret kvittrade ivrigt.`,
        choices: [
            {
                id: 'investigate_sound',
                emoji: '👂',
                text: 'Undersöka ljudet',
                nextScene: 'level1_window'
            }
        ]
    },

    'level1_breakfast': {
        id: 'level1_breakfast',
        level: 1,
        emoji: '🥣',
        text: `{NAMN} gick ner till köket. Doften av nybakat bröd fyllde luften.

Men köket var tomt. På bordet stod en skål med gröt och ett glas juice, men ingen annan var där.

En lapp låg bredvid skålen:

"God morgon älskling! Vi är ute och handlar. Finns något speciellt i trädgården som väntar på dig! Puss!"

Speciellt i trädgården? Vad kunde det vara?`,
        choices: [
            {
                id: 'eat_first',
                emoji: '🥄',
                text: 'Äta frukost först',
                nextScene: 'level1_eating'
            },
            {
                id: 'garden_immediately',
                emoji: '🌳',
                text: 'Gå ut i trädgården genast!',
                nextScene: 'level1_garden_pajamas'
            }
        ]
    },

    'level1_eating': {
        id: 'level1_eating',
        level: 1,
        emoji: '🥄',
        text: `{NAMN} satte sig och åt sin gröt. Den var god, med kanel och honung.

Medan hen åt tittade hen ut genom köksfönstret. Trädgården såg så fin ut i morgonljuset.

Vänta! Var det något som {{glittrade}} där ute? Något rosa och guldigt?

{NAMN} kunde inte sitta still längre. Hen drack upp juicen i ett enda svep och reste sig.`,
        choices: [
            {
                id: 'run_outside',
                emoji: '🏃',
                text: 'Springa ut!',
                nextScene: 'level1_garden_dressed'
            }
        ]
    },

    'level1_getting_dressed': {
        id: 'level1_getting_dressed',
        level: 1,
        emoji: '👕',
        text: `{NAMN} öppnade garderoben. Vad skulle hen ha på sig idag?

Det var en varm sommardag, så något lätt vore bäst. Hen hittade sina favoritsaker:

En bekväm t-shirt, ett par shorts, och sina bästa skor – de med stjärnor på!

När {NAMN} var klädd kände hen sig redo för vad som helst. Äventyrsredo!`,
        choices: [
            {
                id: 'go_garden_dressed',
                emoji: '🌳',
                text: 'Gå ut i trädgården',
                nextScene: 'level1_garden_dressed'
            }
        ]
    },

    'level1_garden_pajamas': {
        id: 'level1_garden_pajamas',
        level: 1,
        emoji: '🏃',
        text: `{NAMN} sprang ut i trädgården – fortfarande i pyjamas!

Gräset var kallt och vått mot fötterna, men {NAMN} brydde sig inte. Det glittrande föremålet låg mitt på gräsmattan.

Grannen, fru Andersson, tittade förvånat över staketet.

"Är du ute i pyjamas, lilla vän?" frågade hon och log.

{NAMN} rodnade lite men fortsatte mot det lysande föremålet. Det var viktigare än vad grannarna tyckte!`,
        choices: [
            {
                id: 'continue_to_light',
                emoji: '✨',
                text: 'Fortsätta mot ljuset',
                nextScene: 'level1_finding_letter'
            }
        ]
    },

    'level1_garden_dressed': {
        id: 'level1_garden_dressed',
        level: 1,
        emoji: '🌳',
        text: `{NAMN} gick ut genom köksdörren och in i trädgården.

Solen värmde skönt. Bin surrade bland blommorna. Fjärilar dansade i luften.

Men {NAMN}s ögon drogs omedelbart till något mitt på gräsmattan.

Där låg något som {{glittrade}} så starkt att det nästan var svårt att titta på det. Rosa och guld virvlade runt varandra som magi.

Rödhaken satt bredvid föremålet och kvittrade uppmuntrande.`,
        choices: [
            {
                id: 'approach_carefully',
                emoji: '🚶',
                text: 'Närma sig försiktigt',
                nextScene: 'level1_approaching_letter'
            },
            {
                id: 'run_to_it',
                emoji: '🏃',
                text: 'Springa fram!',
                nextScene: 'level1_finding_letter'
            }
        ]
    },

    'level1_approaching_letter': {
        id: 'level1_approaching_letter',
        level: 1,
        emoji: '🚶',
        text: `{NAMN} gick försiktigt närmare det glittrande föremålet.

Med varje steg kunde hen se det bättre. Det var... ett brev! Ett gammaldags brev med ett vaxsigill.

Men det var inget vanligt brev. Det lyste inifrån som om det var fullt av stjärnor. Vaxsigillet hade formen av en {{enhörning}}.

Rödhaken hoppade runt brevet och kvittrade.

"För {NAMN}" stod det på framsidan, skrivet med guldiga bokstäver.`,
        choices: [
            {
                id: 'pick_up_letter',
                emoji: '✉️',
                text: 'Plocka upp brevet',
                nextScene: 'level1_holding_letter'
            },
            {
                id: 'examine_seal',
                emoji: '🔍',
                text: 'Titta noga på sigillet först',
                nextScene: 'level1_examining_seal'
            }
        ]
    },

    'level1_finding_letter': {
        id: 'level1_finding_letter',
        level: 1,
        emoji: '💌',
        text: `{NAMN} stod nu precis bredvid det glittrande föremålet.

Det var ett brev! Men vilket brev! Det var gjort av något som såg ut som torkade rosenblad, och det lyste med ett mjukt, rosa sken.

På framsidan stod det:

"Till {NAMN}, den {{modiga}} läsaren"

Bokstäverna var skrivna i guld och de rörde sig lite, som om de levde.`,
        choices: [
            {
                id: 'pick_up_letter',
                emoji: '✉️',
                text: 'Plocka upp brevet',
                nextScene: 'level1_holding_letter'
            }
        ]
    },

    'level1_examining_seal': {
        id: 'level1_examining_seal',
        level: 1,
        emoji: '🔍',
        text: `{NAMN} böjde sig ner och tittade noga på sigillet.

Det föreställde en {{enhörning}} med en stjärna i pannan. Enhörningen verkade nästan... le?

Runt kanten av sigillet stod små ord: "Stjärnrikets Kungliga Post"

Vad var Stjärnriket? {NAMN} hade aldrig hört talas om det förut. Men namnet fick det att pirra i magen av spänning.

Brevet pulserade svagt, som om det hade en egen hjärtrytm.`,
        choices: [
            {
                id: 'pick_up_letter',
                emoji: '✉️',
                text: 'Plocka upp brevet försiktigt',
                nextScene: 'level1_holding_letter'
            }
        ]
    },

    'level1_holding_letter': {
        id: 'level1_holding_letter',
        level: 1,
        emoji: '✉️',
        text: `{NAMN} plockade upp brevet. Det var varmt mot fingrarna, som att hålla en liten sol.

I samma ögonblick flög rödhaken upp och landade på {NAMN}s axel.

"Du hittade det!" kvittrade fågeln.

{NAMN} hoppade till. Hade fågeln just... pratat?

"Ja, jag kan prata," sa rödhaken och blinkade. "Alla djur kan det egentligen, men det är bara speciella människor som kan höra oss. Du är speciell, {NAMN}."`,
        choices: [
            {
                id: 'talk_to_bird',
                emoji: '🐦',
                text: 'Prata med fågeln',
                nextScene: 'level1_bird_conversation'
            },
            {
                id: 'open_letter_now',
                emoji: '📜',
                text: 'Öppna brevet direkt',
                nextScene: 'level1_opening_letter'
            }
        ]
    },

    'level1_bird_conversation': {
        id: 'level1_bird_conversation',
        level: 1,
        emoji: '🐦',
        text: `"Vem är du?" frågade {NAMN} förvånat.

"Jag heter Kvitter," sa rödhaken och puffade upp sina fjädrar stolt. "Jag är en budbärare från Stjärnriket. Jag har väntat på dig i tre dagar!"

"Tre dagar? Varför sa du inget?"

Kvitter skrattade – ett litet pipigt skratt. "Du kunde inte höra mig förut! Men nu när brevet har hittat dig, har din magi {{vaknat}}."

"Min... magi?"

"Öppna brevet!" uppmanade Kvitter ivrigt. "Allt förklaras där!"`,
        choices: [
            {
                id: 'open_letter',
                emoji: '📜',
                text: 'Öppna brevet',
                nextScene: 'level1_opening_letter'
            }
        ]
    },

    'level1_opening_letter': {
        id: 'level1_opening_letter',
        level: 1,
        emoji: '📜',
        text: `{NAMN} bröt försiktigt sigillet. Det sprakade som en liten fyrverkeripjäs och förvandlades till guldstoft som virvlade runt i luften.

Brevet vecklade ut sig själv, som om det levde. Inuti stod det skrivet med vacker handstil:

"Kära {NAMN},

Jag skriver till dig för att jag behöver din hjälp. Mitt namn är Glitterhov, och jag är en enhörning från Stjärnriket.

Vårt kungarike är i stor fara. Den onda skuggan Mörkling har stulit sex av våra sju magiska stjärnor. Utan dem kommer all magi att försvinna – för alltid.

Den sjunde stjärnan gömde jag i mitt eget hjärta. Men jag kan inte rädda de andra ensam.

Läs vidare på nästa sida..."`,
        choices: [
            {
                id: 'turn_page',
                emoji: '📖',
                text: 'Vända på sidan',
                nextScene: 'level1_letter_page2'
            }
        ]
    },

    'level1_letter_page2': {
        id: 'level1_letter_page2',
        level: 1,
        emoji: '📖',
        text: `{NAMN} vände på det magiska pappret. Där stod det mer:

"Jag har letat länge efter någon som kan hjälpa mig. Någon med ett {{modigt}} hjärta och en god själ. Mina vänner i den magiska världen – hästar, katter, hundar och fler – har alla berättat om DIG.

De säger att du är snäll mot djur. Att du aldrig ger upp. Att du älskar äventyr och sagor.

Det är precis vad vi behöver!

Om du accepterar detta uppdrag, kommer du att resa genom sju magiska världar. I varje värld finns en stulen stjärna gömd. Du måste hitta dem alla och föra dem tillbaka till Stjärnpalatset.

Det kommer inte vara lätt. Men du kommer aldrig vara ensam. Jag och mina vänner kommer hjälpa dig hela vägen.

Vill du hjälpa oss, {NAMN}?"`,
        choices: [
            {
                id: 'say_yes_immediately',
                emoji: '✨',
                text: 'JA! Jag vill hjälpa!',
                nextScene: 'level1_accepting_quest'
            },
            {
                id: 'ask_questions',
                emoji: '❓',
                text: 'Ställa några frågor först',
                nextScene: 'level1_questions'
            },
            {
                id: 'feel_scared',
                emoji: '😰',
                text: 'Känna sig lite rädd...',
                nextScene: 'level1_feeling_scared'
            }
        ]
    },

    'level1_questions': {
        id: 'level1_questions',
        level: 1,
        emoji: '❓',
        text: `"Kvitter," sa {NAMN}, "jag har så många frågor!"

Rödhaken nickade förståeligt. "Fråga på!"

"Hur ska jag ta mig till Stjärnriket? Kommer det vara farligt? Och vem är den här Mörkling?"

Kvitter plirade på ögonen. "Glitterhov kommer hämta dig om du accepterar. Det KOMMER finnas faror, men du är starkare än du tror. Och Mörkling..."

Fågeln darrade till. "Mörkling var en gång en del av ljuset. Men han blev avundsjuk på stjärnornas skönhet och ville ha all magi för sig själv."

"Kommer jag kunna komma hem igen?"

"Självklart! Du kommer alltid kunna komma hem."`,
        choices: [
            {
                id: 'accept_after_questions',
                emoji: '💪',
                text: 'Okej, då är jag med!',
                nextScene: 'level1_accepting_quest'
            },
            {
                id: 'still_unsure',
                emoji: '🤔',
                text: 'Fortfarande lite osäker...',
                nextScene: 'level1_encouragement'
            }
        ]
    },

    'level1_feeling_scared': {
        id: 'level1_feeling_scared',
        level: 1,
        emoji: '😰',
        text: `{NAMN} kände hur hjärtat bultade. Resa till en annan värld? Möta faror? Det lät så... stort.

Kvitter märkte {NAMN}s oro och flög ner på hens hand.

"Det är okej att vara rädd," sa den lilla fågeln mjukt. "Alla hjältar är rädda ibland. Det är inte frånvaron av rädsla som gör en hjälte – det är att göra det rätta även när man ÄR rädd."

{NAMN} tittade på brevet igen. Glitterhovs ord verkade nästan glöda varmare.

"Du behöver inte vara perfekt," fortsatte Kvitter. "Du behöver bara vara DIG."`,
        choices: [
            {
                id: 'find_courage',
                emoji: '💖',
                text: 'Hitta modet',
                nextScene: 'level1_accepting_quest'
            }
        ]
    },

    'level1_encouragement': {
        id: 'level1_encouragement',
        level: 1,
        emoji: '🌟',
        text: `Precis då hände något magiskt.

Brevet började lysa starkare, och en röst – mjuk och varm som en sommardag – hördes som om den kom från överallt och ingenstans:

"Kära {NAMN}, jag känner din tvekan. Det är naturligt att vara försiktig. Men jag tror på dig. Mina vänner tror på dig. Och djupt inne i dig vet du att du KAN göra det här."

Det var Glitterhovs röst!

"Jag lovar att jag kommer vara vid din sida hela vägen. Vi gör det här tillsammans."`,
        choices: [
            {
                id: 'say_yes_now',
                emoji: '✨',
                text: 'Ja... ja, jag gör det!',
                nextScene: 'level1_accepting_quest'
            }
        ]
    },

    'level1_accepting_quest': {
        id: 'level1_accepting_quest',
        level: 1,
        emoji: '💫',
        text: `"JA!" ropade {NAMN}. "Jag accepterar uppdraget! Jag ska hjälpa er rädda Stjärnriket!"

I samma ögonblick exploderade brevet i tusen glittrande stjärnor! De virvlade runt {NAMN} som en magisk tornado.

Kvitter kvittrade glatt och flög i cirklar.

"Hen sa ja! Hen sa ja!" sjöng fågeln.

Plötsligt skakade marken. Himlen ovanför trädgården fick en konstig skimmer, som om den var gjord av såpbubblor.

Och där, mitt i skimmret, började något ta form...`,
        choices: [
            {
                id: 'watch_closely',
                emoji: '👀',
                text: 'Titta noga',
                nextScene: 'level1_glitterhov_arrives'
            }
        ]
    },

    'level1_glitterhov_arrives': {
        id: 'level1_glitterhov_arrives',
        level: 1,
        emoji: '🦄',
        text: `Ur skimmret klev den vackraste varelse {NAMN} någonsin sett.

Det var en {{enhörning}}!

Hennes päls var vit som nysnö, men den skimrade i alla regnbågens färger när ljuset träffade den. Hennes man var lång och flödande, gjord av vad som verkade vara ren stjärnstoft. Och i hennes panna satt ett horn som glittrade som en diamant.

"Äntligen får jag träffa dig, {NAMN}," sa enhörningen med samma varma röst som tidigare. "Jag är Glitterhov."

Hon bugade elegant med sitt vackra huvud.`,
        choices: [
            {
                id: 'bow_back',
                emoji: '🙇',
                text: 'Buga tillbaka',
                nextScene: 'level1_greeting_glitterhov'
            },
            {
                id: 'run_and_hug',
                emoji: '🤗',
                text: 'Springa fram och krama henne',
                nextScene: 'level1_hugging_glitterhov'
            }
        ]
    },

    'level1_greeting_glitterhov': {
        id: 'level1_greeting_glitterhov',
        level: 1,
        emoji: '🙇',
        text: `{NAMN} bugade artigt, precis som Glitterhov hade gjort.

Enhörningen log – ett varmt, vänligt leende.

"Så artig och fin!" sa hon. "Det gläder mitt hjärta att se att vi valde rätt person för detta uppdrag."

Hon klev närmare, och {NAMN} kunde känna en doft av blommor och sommarregn.

"Innan vi reser måste jag ge dig något viktigt," sa Glitterhov. "En gåva som kommer hjälpa dig på din färd."

Hennes horn började glöda...`,
        choices: [
            {
                id: 'receive_gift',
                emoji: '🎁',
                text: 'Ta emot gåvan',
                nextScene: 'level1_receiving_gift'
            }
        ]
    },

    'level1_hugging_glitterhov': {
        id: 'level1_hugging_glitterhov',
        level: 1,
        emoji: '🤗',
        text: `{NAMN} kunde inte låta bli – hen sprang fram och slog armarna om Glitterhovs hals!

Enhörningen skrattade, ett ljud som klockspel.

"Åh, vilken varm och kärleksfull själ du har!" sa hon och nuzzlade {NAMN}s hår. "Det var just därför vi valde dig."

Att krama Glitterhov kändes som att krama en varm sommardag. All oro försvann.

"Nu," sa Glitterhov och backade lite, "måste jag ge dig en viktig gåva innan vi börjar vårt {{äventyr}}."

Hennes magiska horn började glöda i varma färger.`,
        choices: [
            {
                id: 'receive_gift',
                emoji: '🎁',
                text: 'Ta emot gåvan',
                nextScene: 'level1_receiving_gift'
            }
        ]
    },

    'level1_receiving_gift': {
        id: 'level1_receiving_gift',
        level: 1,
        emoji: '🎁',
        text: `Glitterhovs horn lyste allt starkare. En gnista flög från hornets spets och landade i {NAMN}s utsträckta hand.

Gnistan förvandlades till ett halsband! Det var gjort av silver och hade en liten, tom stjärna som hänge.

"Detta är Stjärnsamlarhalsbandet," förklarade Glitterhov. "För varje magisk stjärna du hittar och räddar, kommer den att fylla halsbandets stjärna med ljus. När alla sju stjärnor är samlade, kommer halsbandet att hjälpa dig återställa Stjärnrikets magi."

{NAMN} tog på sig halsbandet. Det kändes varmt och tryggt mot bröstet.`,
        choices: [
            {
                id: 'admire_necklace',
                emoji: '✨',
                text: 'Beundra halsbandet',
                nextScene: 'level1_admiring_necklace'
            },
            {
                id: 'ready_to_go',
                emoji: '🚀',
                text: 'Jag är redo att börja!',
                nextScene: 'level1_ready_to_travel'
            }
        ]
    },

    'level1_admiring_necklace': {
        id: 'level1_admiring_necklace',
        level: 1,
        emoji: '✨',
        text: `{NAMN} höll upp halsbandet och tittade på det i solljuset.

Stjärnan i mitten var genomskinlig nu, men {NAMN} kunde se att den hade sju små fack – ett för varje stjärna som skulle samlas.

"Det är så vackert," viskade {NAMN}.

"Det är gammalt," sa Glitterhov. "Det tillhörde den första Stjärnriddaren för tusen år sedan. Nu är det ditt."

Kvitter fladdrade uppåt. "Och jag kommer följa med dig hela vägen! Som din guide och vän!"

{NAMN} log. Hen hade redan två nya vänner.`,
        choices: [
            {
                id: 'ready_now',
                emoji: '🌟',
                text: 'Nu är jag redo!',
                nextScene: 'level1_ready_to_travel'
            }
        ]
    },

    'level1_ready_to_travel': {
        id: 'level1_ready_to_travel',
        level: 1,
        emoji: '🌈',
        text: `"Då är det dags," sa Glitterhov och sänkte sig ner. "Klättra upp på min rygg, {NAMN}. Vi ska resa till Stjärnriket!"

{NAMN} klättrade försiktigt upp. Glitterhovs rygg var mjuk och varm.

"Håll i dig i min man," instruerade enhörningen. "Det kan bli lite... intensivt."

Kvitter satte sig på {NAMN}s axel.

Glitterhov stampade med hovarna, och under dem bildades en regnbåge – en faktisk, solid regnbåge!

"Till Regnbågsstallet!" ropade Glitterhov, och de sköt iväg uppåt mot himlen!`,
        choices: [
            {
                id: 'hold_on_tight',
                emoji: '🎢',
                text: 'Hålla i sig hårt!',
                nextScene: 'level1_rainbow_ride'
            }
        ]
    },

    'level1_rainbow_ride': {
        id: 'level1_rainbow_ride',
        level: 1,
        emoji: '🌈',
        text: `Vinden rusade förbi {NAMN}s öron. Under dem blev huset, trädgården och hela staden mindre och mindre.

De flög på regnbågen! Färgerna – röd, orange, gul, grön, blå, indigo och violett – glittrade och skimrade under Glitterhovs hovar.

"Titta!" ropade Kvitter och pekade med sin vinge.

Framför dem öppnade sig en helt ny värld. Himlen var rosa och lila. Moln formade som godis flöt förbi. Och i fjärran syntes något som fick {NAMN} att tappa andan.

Ett slott gjort av rena kristaller, med torn som nådde molnen!`,
        choices: [
            {
                id: 'ask_about_castle',
                emoji: '🏰',
                text: 'Fråga om slottet',
                nextScene: 'level1_about_castle'
            },
            {
                id: 'enjoy_ride',
                emoji: '😄',
                text: 'Bara njuta av färden',
                nextScene: 'level1_enjoying_ride'
            }
        ]
    },

    'level1_about_castle': {
        id: 'level1_about_castle',
        level: 1,
        emoji: '🏰',
        text: `"Vad är det för slott?" frågade {NAMN} och pekade.

"Det är Stjärnpalatset," svarade Glitterhov med stolthet i rösten. "Där bor Drottning Stella, härskare över hela Stjärnriket. Det är dit vi så småningom ska föra alla stjärnor."

"Men först," fortsatte hon, "måste vi besöka sju olika världar för att hitta de stulna stjärnorna. Vår första destination är Regnbågsstallet, där min vän Silvermåne bor."

Under dem svängde regnbågen nedåt mot ett stort, färgglatt stall.

"Gör dig redo för landning!"`,
        choices: [
            {
                id: 'prepare_landing',
                emoji: '🛬',
                text: 'Förbereda för landning',
                nextScene: 'level1_landing'
            }
        ]
    },

    'level1_enjoying_ride': {
        id: 'level1_enjoying_ride',
        level: 1,
        emoji: '😄',
        text: `{NAMN} sträckte ut armarna och lät vinden leka med håret. Det var den bästa känslan i hela världen!

"WOHOOO!" skrek {NAMN} av ren glädje.

Glitterhov skrattade. "Du är en naturlig! Många blir rädda första gången de flyger på regnbåge."

"Det är... FANTASTISKT!" gasade {NAMN}.

Kvitter gjorde loopar i luften bredvid dem och kvittrade glatt.

Men snart började regnbågen luta nedåt. De närmade sig marken.

"Dags att landa!" annonserade Glitterhov.`,
        choices: [
            {
                id: 'prepare_landing',
                emoji: '🛬',
                text: 'Förbereda för landning',
                nextScene: 'level1_landing'
            }
        ]
    },

    'level1_landing': {
        id: 'level1_landing',
        level: 1,
        emoji: '🛬',
        text: `Glitterhov saktade ner och landade mjukt på en äng full av blommor. Regnbågen bakom dem bleknade bort som en vacker dröm.

Framför dem stod det mest {{fantastiska}} stall {NAMN} någonsin sett. Det var målat i alla regnbågens färger, med ett tak som såg ut att vara gjort av guld.

Ovanför dörren hängde en skylt: "REGNBÅGSSTALLET - Hem för magiska hästar sedan urminnes tider"

"Vi är framme," sa Glitterhov. "Här börjar ditt första riktiga uppdrag, {NAMN}."

Halsbandet runt {NAMN}s hals började värmas. Äventyret hade verkligen börjat!`,
        isStar: true,
        starMessage: 'Du har accepterat uppdraget och rest till Stjärnriket! Din första magiska gnista har tänts i halsbandet!',
        nextScene: 'level2_start'
    }
};
