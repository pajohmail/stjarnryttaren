/**
 * 📚 BANA 4: KRISTALLSJÖN
 * Konståkning och Frostnävas utmaning
 * ~30 scener
 */

import { Scene } from './story-types.js';

export const level4Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 4.1: TILL KRISTALLSJÖN
    // ==========================================

    'level4_start': {
        id: 'level4_start',
        level: 4,
        emoji: '❄️',
        text: `Luften blev kallare för varje steg Glitterhov tog. {NAMN} drog jackan tätare omkring sig.

"Vi närmar oss Kristallsjön," sa Glitterhov. "Kan du känna magin i luften?"

{NAMN} nickade. Det var något speciellt här. Snöflingor dansade i luften, men de smälte inte när de landade på {NAMN}s hand – istället glittrade de som små diamanter.

"Oj, vad vackra!" utbrast {NAMN}.

"Frostnävas snöflingor," förklarade Kvitter. "Varje en är unik, precis som alla levande varelser."

Framför dem öppnade sig en dal täckt av snö och is.`,
        choices: [
            {
                id: 'enter_valley',
                emoji: '⛰️',
                text: 'Gå in i dalen',
                nextScene: 'level4_ice_valley'
            },
            {
                id: 'catch_snowflake',
                emoji: '❄️',
                text: 'Fånga fler snöflingor',
                nextScene: 'level4_snowflake_game'
            }
        ]
    },

    'level4_snowflake_game': {
        id: 'level4_snowflake_game',
        level: 4,
        emoji: '❄️',
        text: `{NAMN} räckte ut händerna och försökte fånga de dansande snöflingorna.

De verkade ha ett eget liv! De virvlade runt {NAMN}, kittlade på näsan, och lekte tafatt.

"De gillar dig!" skrattade Glitterhov.

En extra stor snöflinga landade mitt på {NAMN}s näsa. Den var formad som... en liten stjärna!

"Det är ett gott tecken," sa Kvitter uppmuntrande. "Snöflingorna välsignar dig. Frostnäva kommer märka det."

Med snöflingorna virvlande runt sig som små vänner, fortsatte de in i dalen.`,
        choices: [
            {
                id: 'go_to_valley',
                emoji: '❄️',
                text: 'Fortsätta in i dalen',
                nextScene: 'level4_ice_valley'
            }
        ]
    },

    'level4_ice_valley': {
        id: 'level4_ice_valley',
        level: 4,
        emoji: '🏔️',
        text: `Dalen var {{fantastisk}}. Väggar av is reste sig på båda sidor, genomskinliga och skimrande i blått och vitt. Inifrån isen kunde {NAMN} se frusna blommor och fjärilar – perfekt bevarade i kristallen.

"De sover," förklarade Glitterhov. "När våren kommer till dalen vaknar de."

I mitten av dalen låg Kristallsjön. Dess yta var slät som en spegel och glittrade som tusen diamanter i solljuset.

Och på isen... dansade någon.

En flickgestalt i en klänning av snöflingor snurrade och hoppade på isen med otrolig {{elegans}}.`,
        choices: [
            {
                id: 'watch_dancer',
                emoji: '⛸️',
                text: 'Stanna och titta',
                nextScene: 'level4_watching_dance'
            },
            {
                id: 'call_out',
                emoji: '👋',
                text: 'Ropa på dansaren',
                nextScene: 'level4_calling_out'
            }
        ]
    },

    'level4_watching_dance': {
        id: 'level4_watching_dance',
        level: 4,
        emoji: '⛸️',
        text: `{NAMN} stod som {{förtrollad}} och tittade på dansen.

Flickan – för det var en flicka, fast gjord av is och frost – gjorde hopp som verkade trotsa gravitationen. Hon snurrade så fort att hon blev en suddig virvel av vitt och blått.

Musik spelade från någonstans – en vacker, sorgsen melodi som fick hjärtat att krympa.

"Det är Frostnävas Sorgdans," viskade Glitterhov. "Hon dansar den varje dag sedan stjärnan stals."

Dansen avslutades med att Frostnäva sjönk ner på knä på isen, huvudet böjt.

Sedan tittade hon upp – och såg {NAMN}.`,
        choices: [
            {
                id: 'wave_shyly',
                emoji: '👋',
                text: 'Vinka försiktigt',
                nextScene: 'level4_first_meeting'
            }
        ]
    },

    'level4_calling_out': {
        id: 'level4_calling_out',
        level: 4,
        emoji: '📢',
        text: `"Hallå!" ropade {NAMN}. "Du dansar jättevackert!"

Flickan på isen stannade mitt i en {{piruett}}. Hon tittade mot {NAMN} med ögon som var blå som den djupaste isen.

"Vem vågar störa min dans?" Hennes röst var kall men inte elak – mer som någon som hade vant sig vid ensamhet.

Glitterhov klev fram. "Frostnäva, min vän. Det här är {NAMN}, Stjärnriddaren. Hen har kommit för att hjälpa."

Frostnävas uttryck mjuknade en aning.

"Stjärnriddaren? Jag har hört rykten..."`,
        choices: [
            {
                id: 'introduce_self',
                emoji: '😊',
                text: 'Presentera sig ordentligt',
                nextScene: 'level4_first_meeting'
            }
        ]
    },

    'level4_first_meeting': {
        id: 'level4_first_meeting',
        level: 4,
        emoji: '🤝',
        text: `Frostnäva gled elegant över isen mot dem. På nära håll var hon ännu vackrare – hennes hud var blek som snö, hennes hår flöt som isrök, och hennes klänning var gjord av tusentals sammanlänkade snöflingor.

"Så du är den som ska rädda oss," sa hon och studerade {NAMN} noggrant. "Du ser inte ut som en hjälte."

"Hjältar kan se ut hur som helst," svarade {NAMN} modigt.

Frostnäva höjde ett ögonbryn. Sedan log hon – ett litet, överraskat leende.

"Modiga ord. Jag gillar det."

Hon vände sig och pekade mot sjön.

"Men ord räcker inte här. Isen lider."`,
        choices: [
            {
                id: 'ask_whats_wrong',
                emoji: '❓',
                text: 'Fråga vad som är fel',
                nextScene: 'level4_ice_problem'
            }
        ]
    },

    'level4_ice_problem': {
        id: 'level4_ice_problem',
        level: 4,
        emoji: '😰',
        text: `"Kristallsjön har börjat gråta," sa Frostnäva sorgset.

{NAMN} tittade närmare och såg det nu – små sprickor i isen, och under ytan: droppar som föll uppåt, som omvända tårar.

"När stjärnan stals, tappade isen sin glädje," fortsatte Frostnäva. "Och en is utan glädje smälter – inte av värme, utan av sorg."

Hon pekade mot horisonten där mörka moln samlades.

"Sorgens Dimma kommer från Mörkrets Dal. Den sprider sig hit. Om vi inte stoppar den, kommer hela sjön att försvinna."

"Hur kan vi hjälpa?" frågade {NAMN} oroligt.`,
        choices: [
            {
                id: 'learn_solution',
                emoji: '💡',
                text: 'Fråga vad som behövs',
                nextScene: 'level4_dance_explanation'
            }
        ]
    },

    'level4_dance_explanation': {
        id: 'level4_dance_explanation',
        level: 4,
        emoji: '💃',
        text: `Frostnäva vände sig mot {NAMN}.

"Det finns bara ett sätt att rädda isen: {{Glädjens}} Dans. Det är en urgammal dans som påminner isen om lyckliga minnen."

Hon såg ledsen ut.

"Men jag kan inte dansa den ensam. Glädjens Dans kräver två dansare – en av is och en av värme. En som känner glad och sprider den glädjen."

Glitterhov puffade försiktigt på {NAMN}.

"Frostnäva behöver en partner. Och du, {NAMN}, har ett hjärta fullt av värme och glädje."

Frostnäva tittade på {NAMN} med hopp i ögonen.`,
        choices: [
            {
                id: 'accept_dance',
                emoji: '💃',
                text: 'Jag dansar med dig!',
                nextScene: 'level4_accepting_dance'
            },
            {
                id: 'worried_about_skating',
                emoji: '😟',
                text: 'Men jag kan inte åka skridskor...',
                nextScene: 'level4_skating_worry'
            }
        ]
    },

    'level4_skating_worry': {
        id: 'level4_skating_worry',
        level: 4,
        emoji: '😟',
        text: `"Jag har aldrig åkt skridskor," sa {NAMN} nervöst. "Jag kommer bara ramla."

Frostnäva log varmt – det första riktigt varma leendet {NAMN} sett från henne.

"Oroa dig inte. Kristallsjöns is är magisk. Den bär upp dem med goda hjärtan."

Hon räckte ut handen.

"Ta min hand, så kommer du att glida lika lätt som jag. Magin kommer från isen, och från vårt samarbete."

Kvitter fladdrade uppåt. "Våga, {NAMN}! Du har gjort svårare saker!"

Glitterhov nickade uppmuntrande.`,
        choices: [
            {
                id: 'take_hand',
                emoji: '🤝',
                text: 'Ta Frostnävas hand',
                nextScene: 'level4_accepting_dance'
            }
        ]
    },

    'level4_accepting_dance': {
        id: 'level4_accepting_dance',
        level: 4,
        emoji: '🤝',
        text: `{NAMN} tog Frostnävas hand. Den var kall men inte obehaglig – som att hålla i en vacker isskulptur.

I samma ögonblick kände {NAMN} något fantastiskt. Under fötterna formades skridskor av ren is! De var perfekta, som om de alltid hade funnits där.

"Wow!" utbrast {NAMN} och tittade ner.

"Isens gåva," sa Frostnäva. "Nu, följ mig."

Hon ledde {NAMN} ut på sjön. Och till {NAMN}s förvåning gled hen felfritt! Det kändes som att flyga, fast på marken.

"Du är en naturtalang!" skrattade Frostnäva förvånat.`,
        choices: [
            {
                id: 'start_practice',
                emoji: '⛸️',
                text: 'Börja öva',
                nextScene: 'level4_practice_start'
            }
        ]
    },

    'level4_practice_start': {
        id: 'level4_practice_start',
        level: 4,
        emoji: '⛸️',
        text: `Frostnäva visade {NAMN} de grundläggande rörelserna.

"Glädjens Dans har tre delar," förklarade hon. "Först: Hoppets Snurr – vi snurrar tillsammans med armarna högt."

Hon demonstrerade och {NAMN} försökte härma. Det gick förvånansvärt bra!

"Sedan: Vänskaps Hopp – ett hopp där vi håller händer."

De övade hoppet. Isen under dem började glöda svagt.

"Och sist: Kärlekens Båge – vi glider isär och sedan tillbaka, som ett hjärta."

{NAMN} kände hur glädjen bubblade upp inifrån.`,
        choices: [
            {
                id: 'practice_more',
                emoji: '🔄',
                text: 'Öva varje del',
                nextScene: 'level4_practice_parts'
            },
            {
                id: 'ready_for_real',
                emoji: '✨',
                text: 'Jag tror jag är redo!',
                nextScene: 'level4_before_dance'
            }
        ]
    },

    'level4_practice_parts': {
        id: 'level4_practice_parts',
        level: 4,
        emoji: '🔄',
        text: `De övade varje del om och om igen.

Hoppets Snurr: {NAMN} och Frostnäva snurrade tillsammans, och varje gång de snurrade steg små ljusbubblor upp från isen.

Vänskaps Hopp: När de hoppade hand i hand, lämnade deras skridskor glittrande spår som såg ut som stjärnor.

Kärlekens Båge: De gled isär, sedan tillbaka, och när de möttes bildade deras rörelser formen av ett hjärta i isen.

"Du lär dig snabbt," sa Frostnäva imponerat. "Snabbare än någon jag mött."

{NAMN} log. Det här var... KUL!`,
        choices: [
            {
                id: 'feel_ready',
                emoji: '💪',
                text: 'Nu känner jag mig redo!',
                nextScene: 'level4_before_dance'
            }
        ]
    },

    'level4_before_dance': {
        id: 'level4_before_dance',
        level: 4,
        emoji: '🌟',
        text: `Frostnäva stannade mitt på sjön och tittade mot de mörka molnen vid horisonten.

"Sorgens Dimma kommer närmare. Vi måste dansa NU."

Hon tog {NAMN}s händer.

"Lyssna på musiken i ditt hjärta. Tänk på allt som gör dig glad. Dina vänner, din familj, dina äventyr. Låt glädjen flöda genom dig."

Glitterhov och Kvitter satte sig vid kanten av sjön och tittade på.

Musik började spela – den kom från själva isen, en vacker melodi full av hopp.

"Är du redo, {NAMN}?"`,
        choices: [
            {
                id: 'begin_dance',
                emoji: '💃',
                text: 'Jag är redo. Låt oss dansa!',
                nextScene: 'level4_dance_quiz1'
            }
        ]
    },

    'level4_dance_quiz1': {
        id: 'level4_dance_quiz1',
        level: 4,
        emoji: '🌀',
        text: `Musiken ökade i tempo. Frostnäva ledde {NAMN} genom de första stegen.

"Nu kommer Hoppets Snurr!" ropade hon. "Tänk på något som ger dig hopp!"

{NAMN} tänkte... vad ger hopp? Vad får en att tro att allt kommer bli bra?

Frostnäva tittade på {NAMN}.

"Välj rätt känsla för snurren! Vad symboliserar hopp bäst?"`,
        isQuiz: true,
        quizHint: 'Hopp handlar om att tro på framtiden...',
        choices: [
            {
                id: 'hope_friends',
                emoji: '👫',
                text: 'Tanken på mina vänner som väntar!',
                nextScene: 'level4_dance_success1',
                isCorrect: true
            },
            {
                id: 'hope_win',
                emoji: '🏆',
                text: 'Att jag vill vinna!',
                nextScene: 'level4_dance_retry1'
            },
            {
                id: 'hope_gifts',
                emoji: '🎁',
                text: 'Presenter jag vill ha!',
                nextScene: 'level4_dance_retry1'
            }
        ]
    },

    'level4_dance_retry1': {
        id: 'level4_dance_retry1',
        level: 4,
        emoji: '🤔',
        text: `Snurren blev lite vinglig. Isen under dem glödde svagt men släcktes.

"Nästan!" sa Frostnäva uppmuntrande. "Hopp handlar inte om saker eller att vinna. Det handlar om kärlek och samhörighet."

Hon tog {NAMN}s händer igen.

"Tänk på de som bryr sig om dig. De som väntar på att du ska komma hem säkert. DE är anledningen till hopp."

Musiken spelade fortfarande.`,
        isQuiz: true,
        choices: [
            {
                id: 'try_friends',
                emoji: '💕',
                text: 'Mina vänner och familj!',
                nextScene: 'level4_dance_success1',
                isCorrect: true
            }
        ]
    },

    'level4_dance_success1': {
        id: 'level4_dance_success1',
        level: 4,
        emoji: '✨',
        text: `{NAMN} tänkte på alla som bryr sig – familj, vänner, Glitterhov, Silvermåne, Mjau-rina, och nu Frostnäva.

En våg av värme fyllde {NAMN}s hjärta.

De snurrade – snabbare och snabbare! Och under dem EXPLODERADE isen i ljus! Gyllene strålar sköt uppåt som en fontän av hopp.

"JA!" ropade Frostnäva. "Hoppets Snurr är klar!"

Isen där de snurrat var nu klar och ren, inte grå och sorgsen.

"Nu kommer Vänskaps Hopp!"`,
        choices: [
            {
                id: 'prepare_jump',
                emoji: '🦘',
                text: 'Förbereda hoppet',
                nextScene: 'level4_dance_quiz2'
            }
        ]
    },

    'level4_dance_quiz2': {
        id: 'level4_dance_quiz2',
        level: 4,
        emoji: '🦘',
        text: `Frostnäva tog {NAMN}s händer.

"För Vänskaps Hoppet måste vi hoppa tillsammans. Tänk på vad som gör vänskap stark!"

De tog sats.

"När vi hoppar, tänk på det viktigaste i en vänskap. Vad håller vänner samman?"`,
        isQuiz: true,
        quizHint: 'Vad gör du för dina vänner?',
        choices: [
            {
                id: 'answer_trust',
                emoji: '🤝',
                text: 'Att lita på varandra!',
                nextScene: 'level4_dance_success2',
                isCorrect: true
            },
            {
                id: 'answer_same',
                emoji: '👯',
                text: 'Att alltid tycka likadant!',
                nextScene: 'level4_dance_retry2'
            },
            {
                id: 'answer_never_argue',
                emoji: '😶',
                text: 'Att aldrig bråka!',
                nextScene: 'level4_dance_retry2'
            }
        ]
    },

    'level4_dance_retry2': {
        id: 'level4_dance_retry2',
        level: 4,
        emoji: '🤔',
        text: `Hoppet blev lågt och lite snett. De landade men inget ljus kom från isen.

"Hmm," sa Frostnäva. "Vänner behöver inte tycka samma eller undvika bråk. Det viktiga är..."

Hon klämde {NAMN}s händer.

"Det viktiga är att man LITAR på varandra. Även när man tycker olika. Även när man är arga. För man vet att vänskapen är starkare."

Musiken fortsatte, väntande.`,
        isQuiz: true,
        choices: [
            {
                id: 'understand_trust',
                emoji: '🤝',
                text: 'Förtroende och tillit!',
                nextScene: 'level4_dance_success2',
                isCorrect: true
            }
        ]
    },

    'level4_dance_success2': {
        id: 'level4_dance_success2',
        level: 4,
        emoji: '💙',
        text: `Med tanken på tillit och förtroende tog de sats – och HOPPADE!

De flög genom luften, högre än {NAMN} trott möjligt! I luften såg hen Frostnävas ansikte, fullt av glädje.

THUMP!

De landade perfekt. Och under deras fötter formades ett mönster av sammanlänkade hjärtan i isen – symbolen för vänskap.

"Fantastiskt!" jublade Frostnäva. "Bara Kärlekens Båge kvar!"

Isen runt dem var nu nästan helt klar och skinande.`,
        choices: [
            {
                id: 'final_move',
                emoji: '❤️',
                text: 'Genomföra sista rörelsen',
                nextScene: 'level4_dance_quiz3'
            }
        ]
    },

    'level4_dance_quiz3': {
        id: 'level4_dance_quiz3',
        level: 4,
        emoji: '❤️',
        text: `"Kärlekens Båge," sa Frostnäva. "Vi glider isär, sedan tillbaka. Och när vi möts, måste vi tänka på det viktigaste av allt."

De ställde sig mitt emot varandra, fortfarande hållande händer.

"Kärlek är inte bara romantik. Det är så mycket mer. Vad tror du kärlek VERKLIGEN handlar om?"`,
        isQuiz: true,
        quizHint: 'Tänk på alla typer av kärlek...',
        choices: [
            {
                id: 'love_caring',
                emoji: '💕',
                text: 'Att bry sig om andra mer än sig själv!',
                nextScene: 'level4_dance_success3',
                isCorrect: true
            },
            {
                id: 'love_perfect',
                emoji: '✨',
                text: 'Att alltid vara perfekt!',
                nextScene: 'level4_dance_retry3'
            },
            {
                id: 'love_getting',
                emoji: '🎁',
                text: 'Att få saker man vill ha!',
                nextScene: 'level4_dance_retry3'
            }
        ]
    },

    'level4_dance_retry3': {
        id: 'level4_dance_retry3',
        level: 4,
        emoji: '💭',
        text: `De gled isär, sedan tillbaka. Men mötet kändes... tomt.

"Kärlek handlar inte om perfektion eller att få saker," sa Frostnäva mjukt. "Det handlar om att ge."

Hon pekade på sitt hjärta.

"Att bry sig om andra. Att vilja att DE ska vara glada. Att ge utan att förvänta sig något tillbaka."

Hon tog {NAMN}s händer igen.

"Tänk på gångerna du hjälpt någon bara för att du ville att DE skulle må bra."`,
        isQuiz: true,
        choices: [
            {
                id: 'understand_love',
                emoji: '💖',
                text: 'Att bry sig om andra!',
                nextScene: 'level4_dance_success3',
                isCorrect: true
            }
        ]
    },

    'level4_dance_success3': {
        id: 'level4_dance_success3',
        level: 4,
        emoji: '💖',
        text: `{NAMN} tänkte på Silvermåne, som hen hjälpt utan att förvänta sig något. På Glitterhov, som blivit en vän. På familjen hemma.

De gled isär... isen gnistrade under dem...

Sedan gled de tillbaka mot varandra, snabbare och snabbare!

När de möttes i mitten – BOOM!

En explosion av rosa och guld ljus! Hela Kristallsjön lyste upp som en jättestor diamant. Sorgens Dimma vid horisonten drog sig tillbaka, skriandes av frustration.

Isen under dem var nu helt {{kristallklar}} och fylld av glädje!`,
        choices: [
            {
                id: 'celebrate_dance',
                emoji: '🎉',
                text: 'Fira segern!',
                nextScene: 'level4_dance_victory'
            }
        ]
    },

    'level4_dance_victory': {
        id: 'level4_dance_victory',
        level: 4,
        emoji: '🎉',
        text: `Frostnäva kramade {NAMN} hårt.

"Du gjorde det! VI gjorde det!" Hon skrattade – ett ljust, glatt skratt som ekade över sjön.

Glitterhov och Kvitter rusade ut på isen (Kvitter flög, Glitterhov försökte åka med hovarna).

"Det var OTROLIGT!" ropade Kvitter.

"Jag har aldrig sett något så vackert," sa Glitterhov med tårar i ögonen.

Plötsligt började isen mitt på sjön glöda. Något steg upp ur djupet...`,
        choices: [
            {
                id: 'see_star',
                emoji: '⭐',
                text: 'Titta på vad som kommer upp',
                nextScene: 'level4_star_rising'
            }
        ]
    },

    'level4_star_rising': {
        id: 'level4_star_rising',
        level: 4,
        emoji: '⭐',
        text: `Ur isens djup steg en stjärna – den vackraste hittills. Den var isblå och glittrade som en frusen tår av glädje.

"Isens Stjärna," viskade Frostnäva med vördnad. "Den har varit fängslad i sjöns sorg sedan Mörkling kom. Men din glädje befriade den."

Stjärnan svävade mot {NAMN} och vibrerade svagt, som om den pulserade av liv.

Halsbandet runt {NAMN}s hals började glöda igen, redo att ta emot ännu en stjärna.`,
        choices: [
            {
                id: 'receive_ice_star',
                emoji: '🌟',
                text: 'Ta emot stjärnan',
                nextScene: 'level4_receiving_star'
            }
        ]
    },

    'level4_receiving_star': {
        id: 'level4_receiving_star',
        level: 4,
        emoji: '🌟',
        text: `{NAMN} räckte ut händerna och stjärnan landade i dem. Den var kall men inte obehagligt – den kändes som ett löfte om alla kommande glada stunder.

Halsbandet drog till sig stjärnan.

FLASH!

Nu lyste TRE av de sju stjärnorna i Stjärnsamlarhalsbandet!

"Tre ner, fyra kvar," sa Glitterhov stolt.

Frostnäva tog {NAMN}s händer.

"Tack. Du gav min sjö tillbaka dess glädje. Och du gav MIG tillbaka mitt hopp."`,
        choices: [
            {
                id: 'hug_frostnava',
                emoji: '🤗',
                text: 'Krama Frostnäva',
                nextScene: 'level4_farewell'
            }
        ]
    },

    'level4_farewell': {
        id: 'level4_farewell',
        level: 4,
        emoji: '🤗',
        text: `{NAMN} kramade Frostnäva. Trots att hon var gjord av is, kändes kramen varm.

"Kommer vi ses igen?" frågade {NAMN}.

"Absolut," log Frostnäva. "När du behöver mig, dans – och jag kommer känna det."

Hon gav {NAMN} en liten iskristall på ett snöre.

"En bit av Kristallsjön. Den kommer alltid hålla dig sval i hetta och påminna dig om vår dans."

Glitterhov sänkte sig för att {NAMN} skulle kunna klättra upp.

"Nästa stopp är Idrottsängen," sa hon. "Där väntar en mycket energisk hund!"`,
        isStar: true,
        starMessage: 'Du dansade Glädjens Dans och räddade Kristallsjön! TRE av SJU stjärnor lyser nu!',
        nextScene: 'level5_start'
    }
};
