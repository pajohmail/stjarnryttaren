/**
 * 📚 BANA 5: IDROTTSÄNGEN
 * Innebandymatch med Klubben
 * ~30 scener
 */

import { Scene } from './story-types.js';

export const level5Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 5.1: ANKOMST TILL IDROTTSÄNGEN
    // ==========================================

    'level5_start': {
        id: 'level5_start',
        level: 5,
        emoji: '🏑',
        text: `Landskapet förändrades dramatiskt. Isen och snön smälte bort och ersattes av en vidsträckt grön äng badande i solljus.

"Välkommen till Idrottsängen!" sa Glitterhov glatt. "Här tränar alla Stjärnrikets djur sina favoritsporter."

{NAMN} tittade sig omkring. Överallt pågick aktiviteter! Kaniner spelade fotboll. Ekorrar klättrade i tävlingsfart. Och längst bort syntes en stor inhägnad plan med målburar.

Plötsligt hördes ett högt, glatt skall: "WOOOF! ÄR DET DEM? ÄR DET DEM?!"

En lurvig, brun-vit hund kom rusande mot dem som en mjuk kanon.`,
        choices: [
            {
                id: 'brace_yourself',
                emoji: '😅',
                text: 'Förbereda sig för kollision!',
                nextScene: 'level5_klubben_arrival'
            },
            {
                id: 'wave_hello',
                emoji: '👋',
                text: 'Vinka glatt',
                nextScene: 'level5_klubben_arrival'
            }
        ]
    },

    'level5_klubben_arrival': {
        id: 'level5_klubben_arrival',
        level: 5,
        emoji: '🐕',
        text: `Hunden bromsade i sista sekunden och satte sig framför {NAMN}. Hans svans viftade så fort att hela bakdelen skakade.

"Hej hej hej! Jag är Klubben! Jag har väntat och väntat och VÄNTAT på dig! Är du Stjärnriddaren? Du är Stjärnriddaren va? Åh vad spännande!"

Han sprang tre varv runt {NAMN} innan han stannade igen.

"Vet du vad? Jag ÄLSKAR innebandy! Det är den bästa sporten! Vill du spela? Säg att du vill spela! Snälla snälla snälla!"

Kvitter skrattade. "Han är alltid så här."`,
        choices: [
            {
                id: 'laugh_with_klubben',
                emoji: '😂',
                text: 'Skratta med Klubben',
                nextScene: 'level5_meeting_klubben'
            },
            {
                id: 'pet_klubben',
                emoji: '🐕',
                text: 'Klappa honom',
                nextScene: 'level5_petting_klubben'
            }
        ]
    },

    'level5_petting_klubben': {
        id: 'level5_petting_klubben',
        level: 5,
        emoji: '🐕',
        text: `{NAMN} böjde sig ner och klappade Klubben bakom örat.

Klubbens ögon rullade av lycka och hans bakben sparkade reflexmässigt.

"Åååååh det är GOOOOOTT!" suckade han lyckligt.

"Du har hittat hans svaga punkt," skrattade Glitterhov.

Klubben rullade över på rygg.

"Mer klappningar! Mer! Men också INNEBANDY! Kan vi göra båda? Klappningar OCH innebandy?"

Han spratt upp igen, full av energi.

"Okej okej okej, låt mig visa dig planen!"`,
        choices: [
            {
                id: 'follow_to_field',
                emoji: '🏃',
                text: 'Följa Klubben till planen',
                nextScene: 'level5_meeting_klubben'
            }
        ]
    },

    'level5_meeting_klubben': {
        id: 'level5_meeting_klubben',
        level: 5,
        emoji: '🏟️',
        text: `Klubben ledde dem till innebandyplanen. Det var en riktig plan med sarg, mål och allt!

"Det här är MIN plan!" sa Klubben stolt. "Alltså, den tillhör alla, men jag är här MEST!"

Han nappade en innebandyklubba från en hög vid sidan.

"Så, här är grejen," sa han och blev lite mer seriös. "Jag har en stjärna. Mörkling försökte ta den, men jag SPRANG ifrån honom! Ingen kan springa ikapp mig!"

Han skuttade runt.

"Men jag kan bara ge bort stjärnan till någon som visar sig vara en riktig lagspelare. Det är reglerna!"`,
        choices: [
            {
                id: 'ask_about_rules',
                emoji: '❓',
                text: 'Fråga vad reglerna är',
                nextScene: 'level5_explaining_rules'
            },
            {
                id: 'accept_challenge',
                emoji: '💪',
                text: 'Acceptera utmaningen!',
                nextScene: 'level5_accepting_challenge'
            }
        ]
    },

    'level5_explaining_rules': {
        id: 'level5_explaining_rules',
        level: 5,
        emoji: '📋',
        text: `Klubben satte sig ner och försökte se allvarlig ut (det var svårt med en svans som fortfarande viftade).

"Okej så REGLERNA! Vi spelar en match till tre mål. Du och jag, en mot en!"

Han funderade.

"Fast det är inte riktigt rättvist för jag har fyra ben och du har bara två..."

Han hoppade upp. "JO! Du får ha Glitterhov i ditt lag! Då blir det rättvist! Två ben plus fyra ben mot mina fyra ben!"

Glitterhov skrattade. "Jag har aldrig spelat innebandy."

"Det är LÄTT!" försäkrade Klubben. "Du bara springer och slår på bollen!"`,
        choices: [
            {
                id: 'form_team',
                emoji: '🤝',
                text: 'Bilda lag med Glitterhov',
                nextScene: 'level5_accepting_challenge'
            }
        ]
    },

    'level5_accepting_challenge': {
        id: 'level5_accepting_challenge',
        level: 5,
        emoji: '🏑',
        text: `"Vi accepterar utmaningen!" sa {NAMN} och Glitterhov samtidigt.

Klubben hoppade av glädje så högt att hans öron fladdrade.

"JAAA! Åh detta blir så KUL! Vänta vänta, ni behöver klubbor!"

Han sprang och hämtade två klubbor – en vanlig storlek till {NAMN} och en specialgjord för enhörningar med en extra lång skaft till Glitterhov.

"Den är anpassad för hovar," förklarade Klubben. "Jag gjorde den själv! Med mina tassar! Det tog FEM försök!"

{NAMN} tog sin klubba. Den kändes bra i händerna.`,
        choices: [
            {
                id: 'practice_first',
                emoji: '🎯',
                text: 'Be om lite övningstid',
                nextScene: 'level5_practice'
            },
            {
                id: 'start_game',
                emoji: '⚡',
                text: 'Börja matchen direkt!',
                nextScene: 'level5_match_start'
            }
        ]
    },

    'level5_practice': {
        id: 'level5_practice',
        level: 5,
        emoji: '🎯',
        text: `"Kan vi öva lite först?" frågade {NAMN}.

"SJÄLVKLART!" Klubben tappade bollen och började dribbla. "Titta här! Man för bollen framåt så här... och så skjuter man!"

Han sköt bollen i mål med ett perfekt skott.

{NAMN} försökte härma. Först gick det lite snett, men efter några försök...

SWOOSH! Bollen gick in!

"BRA JOBBAT!" skällde Klubben uppmuntrande.

Glitterhov övade på att stoppa bollen med svansen och sedan passa den vidare. Det såg konstigt ut men fungerade förvånansvärt bra.

"Okej lag!" sa Klubben. "Nu är det MATCH-DAGS!"`,
        choices: [
            {
                id: 'begin_match',
                emoji: '⚽',
                text: 'Börja matchen!',
                nextScene: 'level5_match_start'
            }
        ]
    },

    'level5_match_start': {
        id: 'level5_match_start',
        level: 5,
        emoji: '⚽',
        text: `De ställde upp sig på planen. Klubben på ena sidan, {NAMN} och Glitterhov på den andra.

Kvitter fladdrade upp och satte sig på målramen som domare.

"KVITT! Matchen börjar NU!" kvittrade han.

Klubben satte igång som en raket! Hans fyra ben rörde sig så snabbt att de nästan var osynliga. Han dribblade mot målet...

...men Glitterhov var där! Hon svingade svansen och – POFF – stoppade bollen!

"Åh! Bra blockning!" sa Klubben imponerat och rusade efter bollen igen.`,
        choices: [
            {
                id: 'get_ball',
                emoji: '🏃',
                text: 'Springa efter bollen!',
                nextScene: 'level5_chase_ball'
            }
        ]
    },

    'level5_chase_ball': {
        id: 'level5_chase_ball',
        level: 5,
        emoji: '🏃',
        text: `{NAMN} sprang mot bollen. Klubben var snabb, men {NAMN} var {{smart}}!

Istället för att springa rakt mot bollen, sprang {NAMN} dit bollen skulle vara – och kom dit först!

"Woah!" sa Klubben förvånat.

{NAMN} hade bollen! Nu gällde det att göra mål...

Men Klubben var snabb tillbaka i försvar. Han stod framför målet, redo att stoppa allt.

Vad skulle {NAMN} göra?`,
        isQuiz: true,
        quizHint: 'Tänk på vad som fungerar bäst i lagsporter...',
        choices: [
            {
                id: 'pass_to_glitterhov',
                emoji: '🦄',
                text: 'Passa till Glitterhov!',
                nextScene: 'level5_teamwork_goal',
                isCorrect: true
            },
            {
                id: 'shoot_alone',
                emoji: '🎯',
                text: 'Skjuta själv!',
                nextScene: 'level5_blocked_shot'
            },
            {
                id: 'dribble_around',
                emoji: '🏃',
                text: 'Försöka dribbla förbi!',
                nextScene: 'level5_blocked_shot'
            }
        ]
    },

    'level5_blocked_shot': {
        id: 'level5_blocked_shot',
        level: 5,
        emoji: '🛑',
        text: `{NAMN} försökte göra det ensam, men Klubben var för snabb! Han stoppade skottet med tassarna.

"Nästan!" sa Klubben uppmuntrande. "Men kom ihåg – det kallas LAGsport av en anledning!"

Han pekade mot Glitterhov som stod fri vid andra stolpen.

"Din kompis var helt öppen! Försök använda henne nästa gång!"

Bollen var tillbaka i spel. Klubben hade den nu och rusade mot {NAMN}s mål.

Glitterhov nickade åt {NAMN}. De måste jobba ihop!`,
        choices: [
            {
                id: 'defend_together',
                emoji: '🛡️',
                text: 'Försvara tillsammans!',
                nextScene: 'level5_defend'
            }
        ]
    },

    'level5_teamwork_goal': {
        id: 'level5_teamwork_goal',
        level: 5,
        emoji: '⚽',
        text: `{NAMN} såg att Glitterhov stod fri och passade bollen till henne!

Klubben snurrade runt – "VA?!" – men det var för sent!

Glitterhov fångade bollen med svansen, snurrade runt, och SPARKADE den med bakhovarna rakt i mål!

GOOOOOL!

"JAAA!" ropade {NAMN}.

Klubben satte sig ner och kliade sig bakom örat. "Okej WOW det var faktiskt riktigt bra {{teamwork}}! 1-0 till er!"

Ställningen: Lag {NAMN} 1 - Klubben 0`,
        choices: [
            {
                id: 'continue_match',
                emoji: '▶️',
                text: 'Fortsätta matchen!',
                nextScene: 'level5_second_play'
            }
        ]
    },

    'level5_defend': {
        id: 'level5_defend',
        level: 5,
        emoji: '🛡️',
        text: `Klubben kom rusande! Men {NAMN} och Glitterhov stod redo.

{NAMN} blockerade första dribblingen. Klubben försökte gå runt, men Glitterhov var där!

De jobbade som ett team – när Klubben gick åt vänster, var {NAMN} där. När han gick åt höger, stoppade Glitterhov.

"Ni är som en VÄGG!" flämtade Klubben.

Han försökte skjuta ändå, men {NAMN} sträckte sig och... blockade skottet!

"MIN TUR!" sa {NAMN} och sprang mot Klubbens mål.`,
        choices: [
            {
                id: 'attack_together',
                emoji: '⚔️',
                text: 'Anfalla tillsammans!',
                nextScene: 'level5_teamwork_goal'
            }
        ]
    },

    'level5_second_play': {
        id: 'level5_second_play',
        level: 5,
        emoji: '🏑',
        text: `Klubben tog bollen och såg mer fokuserad ut nu.

"Okej okej, ni är BÄTTRE än jag trodde! Men nu kommer jag på RIKTIGT!"

Han rusade framåt – snabbare än förut! Han dansade förbi {NAMN}, lurade Glitterhov med en fint, och...

GOOOOL!

"WOOOF! 1-1!" jublade Klubben och sprang ett glädjevarv.

"Oj," sa Glitterhov. "Han är verkligen bra."

{NAMN} nickade. De behövde en {{strategi}}.`,
        choices: [
            {
                id: 'discuss_strategy',
                emoji: '🤔',
                text: 'Prata ihop sig om en plan',
                nextScene: 'level5_strategy_talk'
            }
        ]
    },

    'level5_strategy_talk': {
        id: 'level5_strategy_talk',
        level: 5,
        emoji: '📋',
        text: `{NAMN} och Glitterhov huddle:ade vid sidan.

"Han är för snabb för oss en mot en," viskade {NAMN}.

"Men han fokuserar bara på den som har bollen," sa Glitterhov. "Vi måste passa MYCKET. Hålla honom gissande."

"Och när vi försvarar, täck hela målet tillsammans," la {NAMN} till.

De nickade åt varandra. De hade en plan!

Klubben viftade otåligt på svansen. "Kommer ni? Matchen väntar inte!"

De ställde sig på sina platser. Ställning: 1-1.`,
        choices: [
            {
                id: 'execute_plan',
                emoji: '⚡',
                text: 'Köra planen!',
                nextScene: 'level5_final_play'
            }
        ]
    },

    'level5_final_play': {
        id: 'level5_final_play',
        level: 5,
        emoji: '⚡',
        text: `{NAMN} hade bollen och satte igång!

Klubben rusade mot {NAMN}, men – PASS till Glitterhov!
Klubben vände – PASS tillbaka till {NAMN}!
Klubben snurrade förvirrat – PASS till Glitterhov igen!

"Vänta va vart är... vem har...?!" Klubben visste inte var han skulle springa!

Glitterhov passade en sista gång till {NAMN}, som stod helt ensam framför målet!

{NAMN} tog sikte och...`,
        isQuiz: true,
        quizHint: 'Kom ihåg vad som fungerade!',
        choices: [
            {
                id: 'pass_for_sure_goal',
                emoji: '🦄',
                text: 'Passa till Glitterhov för säkert mål!',
                nextScene: 'level5_winning_goal',
                isCorrect: true
            },
            {
                id: 'shoot_now',
                emoji: '🎯',
                text: 'Skjuta nu!',
                nextScene: 'level5_good_goal',
                isCorrect: true
            }
        ]
    },

    'level5_good_goal': {
        id: 'level5_good_goal',
        level: 5,
        emoji: '⚽',
        text: `{NAMN} sköt! Bollen susade mot målet...

Klubben kastade sig... men bollen gick förbi honom!

GOOOOOL!

"2-1!" skrek Kvitter från sin plats.

Klubben landade på magen och tittade på bollen i nätet.

"Wow... det var ett BRA skott!" sa han och reste sig med svansen fortfarande viftande.

"Ett mål till och ni vinner!"`,
        choices: [
            {
                id: 'go_for_final',
                emoji: '🏆',
                text: 'Satsa på sista målet!',
                nextScene: 'level5_championship_moment'
            }
        ]
    },

    'level5_winning_goal': {
        id: 'level5_winning_goal',
        level: 5,
        emoji: '⚽',
        text: `{NAMN} passade! Glitterhov var redo!

Men Klubben hade lärt sig – han rusade mot Glitterhov istället!

"HA!" skällde han triumferande...

...men Glitterhov passade TILLBAKA till {NAMN}!

Dubbelfint! Målet var öppet!

{NAMN} sköt och... GOOOOOL!

"2-1!" jublade Kvitter.

Klubben skakade på huvudet men log brett. "Det där var GENIALT teamwork!"`,
        choices: [
            {
                id: 'keep_playing',
                emoji: '🏆',
                text: 'Fortsätta till sista målet!',
                nextScene: 'level5_championship_moment'
            }
        ]
    },

    'level5_championship_moment': {
        id: 'level5_championship_moment',
        level: 5,
        emoji: '🏆',
        text: `Sista spelet! Klubben hade bollen och såg beslutsam ut.

"Okej, nu ger jag ALLT!" Han rusade framåt, snabbare än någonsin!

Men {NAMN} och Glitterhov var redo. De hade lärt sig hans rörelser.

När Klubben gick vänster – {NAMN} täckte.
När han försökte finta – Glitterhov läste honom.

Klubben försökte skjuta, men {NAMN} blockade!

Bollen studade loss och Glitterhov fångade den!

Hon passade till {NAMN} som sprang mot öppet mål...`,
        choices: [
            {
                id: 'score_final',
                emoji: '⚽',
                text: 'Gör mål!',
                nextScene: 'level5_victory'
            }
        ]
    },

    'level5_victory': {
        id: 'level5_victory',
        level: 5,
        emoji: '🎉',
        text: `GOOOOOOL!

3-1! SLUT!

{NAMN} och Glitterhov hade VUNNIT!

Klubben rusade mot dem och... började slicka {NAMN}s ansikte av ren glädje!

"NI VANN! NI VANN! Det var den BÄSTA matchen någonsin!" Han hoppade runt. "Jag FÖRLORADE och ändå är jag SÅ GLAD!"

Kvitter fladdrade ner och landade på {NAMN}s axel. "Bra jobbat, Stjärnriddare!"

Glitterhov gnäggade glatt. "Vi gjorde det TILLSAMMANS!"`,
        choices: [
            {
                id: 'celebrate_win',
                emoji: '🎊',
                text: 'Fira segern!',
                nextScene: 'level5_star_ceremony'
            }
        ]
    },

    'level5_star_ceremony': {
        id: 'level5_star_ceremony',
        level: 5,
        emoji: '🌟',
        text: `Klubben satte sig ner och blev ovanligt lugn.

"Du vet, {NAMN}, jag har mött många som försökt vinna mot mig. Men ingen har visat så bra TEAMWORK som du och Glitterhov."

Han skakade på sin lurvig päls och något magiskt hände – en gyllene stjärna flög ut och svävade i luften!

"Du vann inte genom att vara bäst ensam. Du vann genom att lita på din kompis. Och DET är vad en riktig hjälte gör."

Stjärnan var varm och orange, som en sommardag på fotbollsplanen.`,
        choices: [
            {
                id: 'accept_star',
                emoji: '⭐',
                text: 'Ta emot stjärnan',
                nextScene: 'level5_receiving_star'
            }
        ]
    },

    'level5_receiving_star': {
        id: 'level5_receiving_star',
        level: 5,
        emoji: '⭐',
        text: `{NAMN} tog emot stjärnan. Den kändes som ren energi och glädje.

Halsbandet glödde och drog till sig den fjärde stjärnan.

FLASH!

Nu lyste FYRA av de sju stjärnorna i Stjärnsamlarhalsbandet!

"Mer än halvvägs!" sa Glitterhov stolt.

Klubben sprang runt dem i cirklar. "Nu är vi VÄNNER för ALLTID! Och vänner spelar innebandy tillsammans! Lovar du att komma tillbaka och spela, {NAMN}?"`,
        choices: [
            {
                id: 'promise_klubben',
                emoji: '🤝',
                text: 'Lova att komma tillbaka',
                nextScene: 'level5_farewell'
            }
        ]
    },

    'level5_farewell': {
        id: 'level5_farewell',
        level: 5,
        emoji: '👋',
        text: `"Jag lovar!" sa {NAMN} och kramar Klubbens lurvig hals.

"YAY! Jag kommer träna EXTRA mycket så jag blir ÄNNU bättre till nästa gång!"

Klubben gav {NAMN} en liten innebandyboll med hans tankmärke på.

"En souvenir! Så du kommer ihåg mig!"

{NAMN} stoppade bollen i fickan.

Glitterhov sänkte sig. "Det är dags att gå vidare. Nästa destination är..." Hon tvekade.

"Mörkrets Dal," viskade Kvitter allvarligt.

Klubben slutade vifta på svansen. "Var försiktiga där inne..."`,
        isStar: true,
        starMessage: 'Du vann innebandymatchen med TEAMWORK! FYRA av SJU stjärnor lyser nu!',
        nextScene: 'level6_start'
    }
};
