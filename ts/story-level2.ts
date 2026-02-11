/**
 * 📚 BANA 2: REGNBÅGSSTALLET
 * Möt Silvermåne och rädda den första stjärnan
 * ~30 scener med flera vägar
 */

import { Scene } from './story-types.js';

export const level2Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 2.1: ANKOMST TILL STALLET
    // ==========================================

    'level2_start': {
        id: 'level2_start',
        level: 2,
        emoji: '🐴',
        text: `{NAMN} klev av Glitterhovs rygg och tittade sig omkring med stora ögon.

Regnbågsstallet var ännu vackrare på nära håll. Väggarna skimrade som de var gjorda av {{kristaller}}, och från insidan hördes mjuka gnäggningar och hovtramp.

"Det här är mitt hem," sa Glitterhov stolt. "Och hem för många andra magiska hästar."

En liten fjäril med vingar i regnbågens alla färger fladdrade fram och satte sig på {NAMN}s näsa.

"Välkommen, Stjärnsamlare!" pep fjärilen med en pipig röst.`,
        choices: [
            {
                id: 'greet_butterfly',
                emoji: '🦋',
                text: 'Hälsa på fjärilen',
                nextScene: 'level2_butterfly_chat'
            },
            {
                id: 'enter_stable',
                emoji: '🚪',
                text: 'Gå in i stallet',
                nextScene: 'level2_entering_stable'
            },
            {
                id: 'look_around_outside',
                emoji: '👀',
                text: 'Titta runt utanför först',
                nextScene: 'level2_outside_stable'
            }
        ]
    },

    'level2_butterfly_chat': {
        id: 'level2_butterfly_chat',
        level: 2,
        emoji: '🦋',
        text: `"Hej lilla fjäril!" sa {NAMN} och log.

"Jag heter Flimmer!" sa fjärilen och gjorde en piruett i luften. "Jag är stallets officiella välkomnare. Det är mitt jobb att ta emot alla gäster!"

Flimmer fladdrade runt {NAMN}s huvud.

"Du måste vara här för att hjälpa Silvermåne, eller hur? Hon har varit SÅ ledsen på sistone. Ingen av oss vet hur vi ska muntra upp henne."

Kvitter nickade. "Vad har hänt med henne?"

Flimmer sänkte rösten. "Hon har tappat sin magiska sko. Utan den kan hon inte längre... men det är bäst att hon berättar själv."`,
        choices: [
            {
                id: 'ask_about_shoe',
                emoji: '👟',
                text: 'Fråga mer om skon',
                nextScene: 'level2_about_shoe'
            },
            {
                id: 'go_meet_silvermane',
                emoji: '🐴',
                text: 'Gå och träffa Silvermåne',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    'level2_about_shoe': {
        id: 'level2_about_shoe',
        level: 2,
        emoji: '✨',
        text: `"Silvermånes magiska sko är inte vilken sko som helst," förklarade Flimmer medan hen fladdrade.

"Den är gjord av ren {{regnbåge}}! Med den kan hon springa över himlen, dansa bland stjärnorna, och till och med resa genom drömmar!"

Glitterhov suckade. "Silvermåne var den snabbaste hästen i hela Stjärnriket. Hon brukade leverera viktiga meddelanden till alla världar."

"Men nu," sa Flimmer sorgset, "kan hon knappt gå. Hon känner sig så... ofullständig."

{NAMN} kände en stark vilja att hjälpa.`,
        choices: [
            {
                id: 'lets_help',
                emoji: '💪',
                text: 'Då ska vi hjälpa henne!',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    'level2_outside_stable': {
        id: 'level2_outside_stable',
        level: 2,
        emoji: '🌳',
        text: `{NAMN} tittade sig omkring utanför stallet.

Till vänster fanns en hage där flera hästar betade. De var alla i olika fantastiska färger – en var rosa, en var ljusblå, och en verkade vara gjord av rent solsken!

Till höger fanns en liten bäck som porlade förbi. Vattnet var kristallklart och glittrade som diamanter.

Bakom stallet reste sig ett berg med toppen täckt av moln som lyste i guld.

"Det är Drömberget," sa Glitterhov. "Dit går hästarna för att vila och drömma vackra drömmar."`,
        choices: [
            {
                id: 'visit_horses',
                emoji: '🐎',
                text: 'Besöka hästarna i hagen',
                nextScene: 'level2_visiting_horses'
            },
            {
                id: 'check_stream',
                emoji: '💧',
                text: 'Titta på bäcken',
                nextScene: 'level2_stream'
            },
            {
                id: 'enter_stable_now',
                emoji: '🚪',
                text: 'Gå in i stallet',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    'level2_visiting_horses': {
        id: 'level2_visiting_horses',
        level: 2,
        emoji: '🐎',
        text: `{NAMN} gick fram till hagen. De magiska hästarna tittade nyfiket på hen.

Den rosa hästen kom fram först. "Hej! Jag heter Rosendoft. Är du den nya hjälten alla pratar om?"

"Alla pratar om mig?" frågade {NAMN} förvånat.

"Självklart!" sa den blå hästen, som hette Himmelsglans. "Vi hörde att en modig människa skulle komma och rädda våra stjärnor!"

Solskenshästen, som hette Gyllengalopp, stampade ivrigt. "Hjälp Silvermåne! Hon är vår vän och hon lider så!"`,
        choices: [
            {
                id: 'promise_help',
                emoji: '🤝',
                text: 'Lova att hjälpa',
                nextScene: 'level2_promise'
            },
            {
                id: 'ask_about_silvermane',
                emoji: '❓',
                text: 'Fråga mer om Silvermåne',
                nextScene: 'level2_silvermane_story'
            }
        ]
    },

    'level2_promise': {
        id: 'level2_promise',
        level: 2,
        emoji: '🤝',
        text: `"Jag lovar att göra allt jag kan för att hjälpa Silvermåne!" sa {NAMN} med fast röst.

Hästarna gnäggade glatt och stampade med hovarna.

"Vi tror på dig!" sa Rosendoft.

"Du har ett gott hjärta, det känner vi," la Himmelsglans till.

Gyllengalopp nuzzlade {NAMN}s hand. "Gå nu och hitta henne. Hon behöver en vän mer än något annat."

Glitterhov log stolt mot {NAMN}. "Kom, så går vi in."`,
        choices: [
            {
                id: 'go_inside',
                emoji: '🚪',
                text: 'Gå in i stallet',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    'level2_silvermane_story': {
        id: 'level2_silvermane_story',
        level: 2,
        emoji: '📖',
        text: `Rosendoft suckade djupt. "Silvermåne var stallets ljus. Hon var alltid glad, alltid hjälpsam."

"Hon brukade flyga över hela Stjärnriket," fortsatte Himmelsglans. "Alla älskade att se henne dansa bland molnen."

"Men sedan..." Gyllengalopp tystnade.

"Sedan kom Mörkling," viskade Rosendoft. "Han stal stjärnan som var gömd här i stallet. Och på något sätt... försvann Silvermånes magiska sko samtidigt."

"Vi tror att stjärnan och skon är sammanlänkade," sa Glitterhov allvarligt. "Hitta skon, och du kanske hittar en ledtråd till stjärnan."`,
        choices: [
            {
                id: 'determined_to_help',
                emoji: '💪',
                text: 'Nu måste vi verkligen hjälpa!',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    'level2_stream': {
        id: 'level2_stream',
        level: 2,
        emoji: '💧',
        text: `{NAMN} gick ner till bäcken och böjde sig ner för att titta närmare.

Vattnet var så klart att hen kunde se ända till botten. Där låg stenar i alla regnbågens färger, och små fiskar i silver och guld simmade förbi.

"Hej där, människa!"

{NAMN} hoppade till. En fisk med guldfjäll stack upp huvudet ur vattnet.

"Letar du efter något?" frågade fisken.

"En magisk sko, kanske?" la en annan fisk till och blinkade.

{NAMN} böjde sig närmare. Kunde fiskarna veta något?`,
        choices: [
            {
                id: 'ask_fish',
                emoji: '🐟',
                text: 'Fråga fiskarna',
                nextScene: 'level2_fish_hint'
            },
            {
                id: 'go_stable',
                emoji: '🏠',
                text: 'Tacka och gå till stallet',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    'level2_fish_hint': {
        id: 'level2_fish_hint',
        level: 2,
        emoji: '🐟',
        text: `"Vet ni var Silvermånes sko är?" frågade {NAMN} ivrigt.

Guldfisken tittade på silverfisken. Silverfisken tittade tillbaka.

"Vi såg något {{glittra}} natten då stjärnan stals," sa guldfisken.

"Något föll från himlen och landade i stallet," fortsatte silverfisken.

"I höhögen!" sa de tillsammans. "Titta i höhögen i tredje båset!"

{NAMN} tackade fiskarna ivrigt. Det här var en viktig ledtråd!

"Säg till Silvermåne att Glansen och Skimret hälsar!" ropade fiskarna när {NAMN} sprang mot stallet.`,
        choices: [
            {
                id: 'hurry_to_stable',
                emoji: '🏃',
                text: 'Skynda till stallet!',
                nextScene: 'level2_entering_stable'
            }
        ]
    },

    // ==========================================
    // KAPITEL 2.2: INNE I STALLET
    // ==========================================

    'level2_entering_stable': {
        id: 'level2_entering_stable',
        level: 2,
        emoji: '🚪',
        text: `{NAMN} steg in i Regnbågsstallet och stannade förhäxad.

Insidan var {{magisk}}. Taket var högt som en katedral och målat som en natthimmel full av stjärnor. Ljuset kom från lyktor som svävade i luften, fyllda med eldflugor.

På båda sidor om mittgången fanns bås, vart och ett med en dörr i olika regnbågsfärger.

I slutet av stallet, i det sista båset, syntes ett svagt, {{silvrig}}t sken.

"Silvermåne är där borta," viskade Glitterhov. "Gå fram till henne, {NAMN}. Hon behöver prata med en ny vän."`,
        choices: [
            {
                id: 'walk_slowly',
                emoji: '🚶',
                text: 'Gå långsamt och försiktigt',
                nextScene: 'level2_approaching_silvermane'
            },
            {
                id: 'explore_stable',
                emoji: '🔍',
                text: 'Utforska stallet lite först',
                nextScene: 'level2_exploring_stable'
            }
        ]
    },

    'level2_exploring_stable': {
        id: 'level2_exploring_stable',
        level: 2,
        emoji: '🔍',
        text: `{NAMN} bestämde sig för att titta runt i stallet först.

Första båset hade en skylt: "Åsktransen - Åskhäst". Det mullrade svagt inifrån.

Andra båset: "Dimslöjan - Dimmhäst". Det var svårt att se in, som om dimma fyllde rummet.

Tredje båset: "Tomt - Tidigare Silvermånes huvudbås".

{NAMN} stannade. Tredje båset! Fiskarna hade sagt att titta i höhögen i tredje båset!

I hörnet av det tomma båset låg faktiskt en stor hög med hö.`,
        choices: [
            {
                id: 'search_hay',
                emoji: '🔦',
                text: 'Leta i höhögen direkt!',
                nextScene: 'level2_searching_hay'
            },
            {
                id: 'meet_silvermane_first',
                emoji: '🐴',
                text: 'Träffa Silvermåne först',
                nextScene: 'level2_approaching_silvermane'
            }
        ]
    },

    'level2_searching_hay': {
        id: 'level2_searching_hay',
        level: 2,
        emoji: '🌾',
        text: `{NAMN} kröp in i det tomma båset och började gräva i höhögen.

Hö och halm flög åt alla håll. Kvitter hjälpte till genom att flytta små halmstrån med näbben.

"Hittar du något?" frågade Glitterhov spänt från dörren.

{NAMN} grävde djupare... djupare... och plötsligt kände hen något hårt!

Fingrarna slöt sig om något kallt och {{slät}}t. {NAMN} drog upp det.

Det var en hästsko! Men inte vilken hästsko som helst – den var gjord av ren regnbåge och lyste i alla färger!`,
        choices: [
            {
                id: 'shout_excitedly',
                emoji: '😃',
                text: 'JAG HITTADE DEN!',
                nextScene: 'level2_found_shoe'
            }
        ]
    },

    'level2_found_shoe': {
        id: 'level2_found_shoe',
        level: 2,
        emoji: '👟',
        text: `"JAG HITTADE DEN!" skrek {NAMN} och höll upp den glittrande skon.

Glitterhov galopperade fram, ögonen stora av förvåning.

"Otroligt! Men hur visste du var du skulle leta?"

"Fiskarna i bäcken berättade!" sa {NAMN} stolt.

Flimmer fjärilen fladdrade in. "Är det sant? Är det Silvermånes sko? Åh, vi måste visa henne genast!"

Plötsligt hördes ett svagt gnäggande från det bortre båset. Silvermåne hade hört dem.

"Är det... är det min sko?" hördes en svag, hoppfull röst.`,
        choices: [
            {
                id: 'bring_shoe_to_silvermane',
                emoji: '🐴',
                text: 'Springa till Silvermåne med skon',
                nextScene: 'level2_returning_shoe'
            }
        ]
    },

    'level2_approaching_silvermane': {
        id: 'level2_approaching_silvermane',
        level: 2,
        emoji: '🐴',
        text: `{NAMN} gick försiktigt mot det sista båset.

Där inne, i ett hörn, låg den vackraste hästen {NAMN} någonsin sett. Hennes päls var som flytande silver, och hennes man glänste som månsken.

Men hennes ögon var fyllda av sorg. Stora tårar rullade nerför hennes kind.

"Vem... vem är du?" frågade Silvermåne med en darrande röst.

{NAMN} satte sig försiktigt ner bredvid henne.

"Jag heter {NAMN}. Jag är här för att hjälpa dig."

Silvermåne snörvlade. "Ingen kan hjälpa mig. Min magiska sko är borta. Utan den är jag... ingenting."`,
        choices: [
            {
                id: 'comfort_her',
                emoji: '💕',
                text: 'Trösta henne',
                nextScene: 'level2_comforting'
            },
            {
                id: 'tell_about_fish',
                emoji: '🐟',
                text: 'Berätta vad fiskarna sa',
                nextScene: 'level2_fish_clue_tell'
            }
        ]
    },

    'level2_comforting': {
        id: 'level2_comforting',
        level: 2,
        emoji: '💕',
        text: `{NAMN} strök försiktigt Silvermånes silkeslena man.

"Du är inte ingenting," sa {NAMN} mjukt. "Du är vacker och viktig oavsett om du har skon eller inte."

Silvermåne tittade upp, förvånad.

"Menar du det?"

"Absolut! Alla dina vänner här i stallet pratar om hur underbar du är. Rosendoft, Himmelsglans, Gyllengalopp – de saknar dig."

Nya tårar rann nerför Silvermånes kind, men den här gången var de inte bara av sorg.

"Tack," viskade hon. "Det var länge sedan någon sa något snällt till mig."`,
        choices: [
            {
                id: 'promise_to_help_silver',
                emoji: '🌟',
                text: 'Lova att hitta skon',
                nextScene: 'level2_promise_silvermane'
            }
        ]
    },

    'level2_promise_silvermane': {
        id: 'level2_promise_silvermane',
        level: 2,
        emoji: '🌟',
        text: `"Jag ska hjälpa dig hitta din sko," sa {NAMN} bestämt. "Jag lovar!"

Silvermånes ögon lyste upp lite. "Skulle du verkligen göra det? Men den kan vara var som helst..."

"Någon berättade för mig att leta i höhögen i tredje båset," sa {NAMN} och reste sig. "Jag ska kolla där!"

Silvermåne försökte resa sig men hennes ben darrade. "Jag... jag kan inte gå så långt utan min sko."

"Stanna här," sa {NAMN}. "Jag kommer tillbaka!"`,
        choices: [
            {
                id: 'go_search',
                emoji: '🔍',
                text: 'Springa till tredje båset',
                nextScene: 'level2_searching_hay'
            }
        ]
    },

    'level2_fish_clue_tell': {
        id: 'level2_fish_clue_tell',
        level: 2,
        emoji: '🐟',
        text: `"Vänta!" sa {NAMN} upphetsat. "Jag träffade två fiskar i bäcken – Glansen och Skimret. De sa att de såg något falla i höhögen i tredje båset!"

Silvermånes ögon vidgades. "Tredje båset? Det var mitt gamla bås... innan jag blev för ledsen för att bo där."

"De hälsade till dig också!" la {NAMN} till.

"Glansen och Skimret..." Silvermåne log svagt. "De var mina vänner när jag var liten. Jag brukade dricka ur bäcken varje dag."

"Då ska jag leta där!" sa {NAMN} och reste sig bestämt.`,
        choices: [
            {
                id: 'search_third_stall',
                emoji: '🏃',
                text: 'Springa till tredje båset',
                nextScene: 'level2_searching_hay'
            }
        ]
    },

    'level2_returning_shoe': {
        id: 'level2_returning_shoe',
        level: 2,
        emoji: '✨',
        text: `{NAMN} sprang till Silvermånes bås med regnbågsskon högt lyft i luften.

"SILVERMÅNE! TITTA VAD JAG HITTADE!"

Silvermåne tittade upp och hennes ansikte förvandlades. Sorgen försvann och ersattes av ren, strålande glädje.

"Min sko! MIN SKO!" Hon försökte resa sig men snubblade.

{NAMN} sprang fram och höll fram skon. "Här! Ta den!"

Silvermåne böjde sitt vackra huvud och rörde vid skon med sin nos. I samma ögonblick sköt en stråle av regnbågsljus genom stallet!`,
        choices: [
            {
                id: 'watch_magic',
                emoji: '🌈',
                text: 'Titta på magin!',
                nextScene: 'level2_shoe_magic'
            }
        ]
    },

    'level2_shoe_magic': {
        id: 'level2_shoe_magic',
        level: 2,
        emoji: '🌈',
        text: `Skon svävade upp i luften och började snurra. Den flög i en elegant båge ner mot Silvermånes högra framhov och... KLICK!

Den fäste sig perfekt.

Silvermåne reste sig på alla fyra ben. Hennes päls började lysa starkare och starkare. Hennes man fladdrade som om den fångades av en osynlig vind.

"Jag... jag känner mig som mig själv igen!" Silvermåne stampade med hoven och regnbågsgnistor flög åt alla håll.

Hon travade runt, sedan galopperade, och plötsligt – lyfte hon från marken och flög!`,
        choices: [
            {
                id: 'watch_her_fly',
                emoji: '😮',
                text: 'Häpet titta på när hon flyger!',
                nextScene: 'level2_silvermane_flying'
            }
        ]
    },

    'level2_silvermane_flying': {
        id: 'level2_silvermane_flying',
        level: 2,
        emoji: '🐴',
        text: `Silvermåne flög runt under stallets höga tak. Hon gjorde loopar och piruetter i luften, och varje gång hennes hovar rörde vid luften lämnade de ett spår av regnbågsfärger.

"WOOHOO!" skrek hon av ren lycka.

Alla hästar i stallet stack ut sina huvuden och gnäggade glatt.

"Silvermåne kan flyga igen!" jublade Rosendoft.

"Våran vän är tillbaka!" ropade Himmelsglans.

Glitterhov torkade en tår ur ögonvrån. "Tack, {NAMN}. Du har gett henne livet tillbaka."

Silvermåne landade mjukt framför {NAMN}.`,
        choices: [
            {
                id: 'smile_at_her',
                emoji: '😊',
                text: 'Le mot henne',
                nextScene: 'level2_silvermane_thanks'
            }
        ]
    },

    'level2_silvermane_thanks': {
        id: 'level2_silvermane_thanks',
        level: 2,
        emoji: '💖',
        text: `Silvermåne böjde sig ner och nuzzlade {NAMN}s kind.

"Tack, kära {NAMN}," viskade hon. "Du har inte bara hittat min sko. Du hittade MIG igen. Jag hade glömt vem jag var."

Hon rätade på sig och såg stolt ut.

"Men nu måste jag berätta något viktigt. När Mörkling stal min sko, gömde han något i den. Något han ville att ingen skulle hitta."

Silvermåne stampade med regnbågshoven och en gyllene gnista flög ut.

"Den första magiska stjärnan!"`,
        choices: [
            {
                id: 'catch_star',
                emoji: '⭐',
                text: 'Fånga stjärnan!',
                nextScene: 'level2_catching_star'
            }
        ]
    },

    'level2_catching_star': {
        id: 'level2_catching_star',
        level: 2,
        emoji: '⭐',
        text: `Stjärnan svävade långsamt mot {NAMN}. Den var liten, inte större än en valnöt, men den lyste som en liten sol.

{NAMN} höll fram händerna och stjärnan landade mjukt i hens handflator.

Den var varm och pulserade sakta, som ett litet hjärta.

Halsbandet runt {NAMN}s hals började glöda. Den tomma stjärnformen i hänget drog åt sig den magiska stjärnan.

FLASH!

Den första stjärnan hade funnit sin plats i Stjärnsamlarhalsbandet!`,
        choices: [
            {
                id: 'celebrate',
                emoji: '🎉',
                text: 'Fira!',
                nextScene: 'level2_celebration'
            }
        ]
    },

    'level2_celebration': {
        id: 'level2_celebration',
        level: 2,
        emoji: '🎉',
        text: `"DU GJORDE DET!" Alla i stallet jublade samtidigt.

Hästarna stampade med hovarna i golvet. Flimmer fjärilen gjorde loopar i luften. Kvitter sjöng en glad sång. Och Glitterhov strålande som en sol.

"Den första stjärnan är räddad!" sa Glitterhov stolt. "Sex till att hitta!"

Silvermåne bugade djupt inför {NAMN}.

"Från och med nu är du min vän för alltid, {NAMN}. Och om du någonsin behöver hjälp – kalla på mig, och jag kommer galoppera över regnbågar för att nå dig."`,
        choices: [
            {
                id: 'thank_silvermane',
                emoji: '🤗',
                text: 'Krama Silvermåne',
                nextScene: 'level2_hugging_silvermane'
            }
        ]
    },

    'level2_hugging_silvermane': {
        id: 'level2_hugging_silvermane',
        level: 2,
        emoji: '🤗',
        text: `{NAMN} slog armarna om Silvermånes hals. Hennes päls var mjuk som silke och varm som solsken.

"Tack, Silvermåne," viskade {NAMN}. "Jag är så glad att du mår bra nu."

"Och jag är glad att JAG fick träffa dig," svarade Silvermåne. "Du har ett hjärta av guld, {NAMN}."

Glitterhov klev fram.

"Det är dags att fortsätta vår resa. Nästa stopp är den {{Förtrollade}} Skogen, där den visa katten Mjau-rina bor."

Silvermåne gnäggade. "Åh, jag älskar Mjau-rina! Hon är så klok."`,
        choices: [
            {
                id: 'say_goodbye',
                emoji: '👋',
                text: 'Säga adjö till alla',
                nextScene: 'level2_farewell'
            }
        ]
    },

    'level2_farewell': {
        id: 'level2_farewell',
        level: 2,
        emoji: '👋',
        text: `{NAMN} vinkade till alla hästarna i stallet.

"Adjö Rosendoft! Adjö Himmelsglans! Adjö Gyllengalopp!"

"Lycka till, Stjärnriddare!" ropade de tillbaka.

Flimmer fjärilen landade på {NAMN}s näsa en sista gång. "Kom tillbaka snart! Vi kommer sakna dig!"

Silvermåne stampade med regnbågshoven. "Jag flyger med er en bit på vägen!"

{NAMN} klättrade upp på Glitterhovs rygg, och tillsammans med Silvermåne som flög bredvid dem, gav de sig iväg mot den Förtrollade Skogen.`,
        isStar: true,
        starMessage: 'Du räddade Silvermånes magiska sko OCH hittade den första stjärnan! EN av SJU stjärnor lyser nu i ditt halsband!',
        nextScene: 'level3_start'
    }
};
