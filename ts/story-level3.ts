/**
 * 📚 BANA 3: DEN FÖRTROLLADE SKOGEN
 * Möt Mjau-rina och lös gåtor
 * ~30 scener med flera vägar
 */

import { Scene } from './story-types.js';

export const level3Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 3.1: IN I SKOGEN
    // ==========================================

    'level3_start': {
        id: 'level3_start',
        level: 3,
        emoji: '🌲',
        text: `Silvermåne vinkade med svansen och flög tillbaka mot Regnbågsstallet. "Vi ses snart, {NAMN}!"

{NAMN} och Glitterhov stod nu vid kanten av en fantastisk skog. Träden var högre än några {NAMN} någonsin sett, och deras löv skimrade i lila, rosa och turkos.

"Det här är den Förtrollade Skogen," sa Glitterhov. "Här bor många magiska varelser. Älvor, talande djur, och trollsländor stora som fåglar."

Från djupt inne i skogen hördes en mjuk, lockande melodi.

"Det är skogens sång," viskade Kvitter. "Den välkomnar oss."`,
        choices: [
            {
                id: 'follow_melody',
                emoji: '🎵',
                text: 'Följa melodin',
                nextScene: 'level3_following_melody'
            },
            {
                id: 'look_around_forest',
                emoji: '👀',
                text: 'Titta runt vid skogskanten',
                nextScene: 'level3_forest_edge'
            }
        ]
    },

    'level3_forest_edge': {
        id: 'level3_forest_edge',
        level: 3,
        emoji: '🌳',
        text: `{NAMN} stannade vid skogskanten och tittade sig omkring.

Små svampar med lysande hattar växte i klungor vid trädrötterna. De blinkade svagt, som små lampor.

En fjäril stor som en tallrik fladdrade förbi. Dess vingar var genomskinliga och fulla av glitter.

"Oj!" sa {NAMN}.

"Det är en Drömfjäril," förklarade Glitterhov. "De bär sovande barns drömmar till Drömberget varje natt."

En liten röst hördes från en svamp: "Hallå! Är du den nya Stjärnriddaren?"`,
        choices: [
            {
                id: 'answer_mushroom',
                emoji: '🍄',
                text: 'Svara på svampen',
                nextScene: 'level3_mushroom_talk'
            },
            {
                id: 'continue_into_forest',
                emoji: '🌲',
                text: 'Fortsätta in i skogen',
                nextScene: 'level3_entering_forest'
            }
        ]
    },

    'level3_mushroom_talk': {
        id: 'level3_mushroom_talk',
        level: 3,
        emoji: '🍄',
        text: `{NAMN} böjde sig ner mot svampen. En liten, liten varelse tittade fram – en svampälva med en hatt gjord av ett lönnblad.

"Jag är Sporgull!" sa älvan stolt. "Jag är vaktare av skogens yttre gräns."

"Hej Sporgull! Ja, jag är... jag antar att jag är Stjärnriddaren. Jag letar efter magiska stjärnor."

Sporgull nickade ivrigt. "Katten vet! Katten vet allt! Du måste hitta Mjau-rina i Visdomsgläntan."

Älvan pekade längs stigen. "Följ de lysande svamparna. De visar vägen!"`,
        choices: [
            {
                id: 'thank_fairy',
                emoji: '🙏',
                text: 'Tacka älvan',
                nextScene: 'level3_following_mushrooms'
            }
        ]
    },

    'level3_following_melody': {
        id: 'level3_following_melody',
        level: 3,
        emoji: '🎵',
        text: `{NAMN} lät sig ledas av den vackra melodin djupare in i skogen.

Stigen slingrade sig mellan de höga träden. Solljus silade ner genom lövverket och skapade fläckar av guld på marken.

Små älvor dansade runt dem, kastade {{glitter}} i luften som landade i {NAMN}s hår.

"Du glittrar!" skrattade Kvitter.

Melodin blev starkare. Den verkade komma från en glänta längre fram.

Plötsligt delade sig stigen i två riktningar.`,
        choices: [
            {
                id: 'go_left',
                emoji: '⬅️',
                text: 'Ta vänster stig',
                nextScene: 'level3_left_path'
            },
            {
                id: 'go_right',
                emoji: '➡️',
                text: 'Ta höger stig',
                nextScene: 'level3_right_path'
            },
            {
                id: 'ask_glitterhov',
                emoji: '🦄',
                text: 'Fråga Glitterhov',
                nextScene: 'level3_ask_direction'
            }
        ]
    },

    'level3_ask_direction': {
        id: 'level3_ask_direction',
        level: 3,
        emoji: '🦄',
        text: `"Glitterhov, vilken väg ska vi ta?" frågade {NAMN}.

Enhörningen lyssnade noggrant.

"Melodin verkar komma från höger, men..." hon sniffade i luften. "Jag känner lukten av Mjau-rinas örtte från vänster."

Kvitter fladdrade mellan stigarna. "Och jag ser lysande svampar åt båda håll!"

Glitterhov log. "Det är ditt val, {NAMN}. I den Förtrollade Skogen finns det inga fel vägar – bara olika äventyr."`,
        choices: [
            {
                id: 'choose_left',
                emoji: '⬅️',
                text: 'Ta vänster (örtte-doften)',
                nextScene: 'level3_left_path'
            },
            {
                id: 'choose_right',
                emoji: '➡️',
                text: 'Ta höger (melodin)',
                nextScene: 'level3_right_path'
            }
        ]
    },

    'level3_left_path': {
        id: 'level3_left_path',
        level: 3,
        emoji: '🍵',
        text: `{NAMN} tog vänster stig, lockad av den underbara doften av örtte.

Stigen ledde genom ett område där träden var täckta av mossa som lyste i mjukt grönt. Droppar av dagg hängde på varje blad som små juveler.

Doften blev starkare. Kamomillte, lavendel, och något annat – något magiskt.

Snart kom de till en liten stuga gjord av sammanflätade grenar. Utanför stugan satt en stor, lurvig katt och putsade sin tass.

"Ah," sa katten utan att titta upp. "Du är här äntligen."`,
        choices: [
            {
                id: 'greet_cat',
                emoji: '🐱',
                text: 'Hälsa på katten',
                nextScene: 'level3_meeting_mjaurina'
            }
        ]
    },

    'level3_right_path': {
        id: 'level3_right_path',
        level: 3,
        emoji: '🎵',
        text: `{NAMN} följde melodin åt höger.

Stigen öppnade sig till en liten glänta där något fantastiskt pågick. Hundratals eldflugor dansade i luften och skapade mönster av ljus!

De bildade bilder – en stjärna, ett hjärta, en enhörning!

"Wow!" andades {NAMN}.

En röst hördes bakom dem: "Vackert, inte sant?"

{NAMN} snurrade runt. Där satt en stor, svart katt på en stubbe. Hennes ögon var {{smaragdgröna}} och fulla av visdom.

"Jag är Mjau-rina. Och du, lilla Stjärnriddare, tog den vackra vägen hit."`,
        choices: [
            {
                id: 'greet_mjaurina',
                emoji: '🐱',
                text: 'Hälsa på Mjau-rina',
                nextScene: 'level3_meeting_mjaurina'
            }
        ]
    },

    'level3_following_mushrooms': {
        id: 'level3_following_mushrooms',
        level: 3,
        emoji: '🍄',
        text: `{NAMN} tackade Sporgull och följde de lysande svamparna in i skogen.

Det var som att följa en väg av små stjärnor på marken. Svamparna lyste starkare när {NAMN} närmade sig, som om de ville visa att hen var på rätt väg.

Underliga ljud hördes från träden. Prassel, viskning, och ibland ett litet fniss.

"Älvorna tittar på oss," sa Glitterhov. "De är nyfikna på dig, {NAMN}."

Efter en stunds vandring såg de en stuga täckt av blommor och mossa.`,
        choices: [
            {
                id: 'approach_cottage',
                emoji: '🏠',
                text: 'Närma sig stugan',
                nextScene: 'level3_at_cottage'
            }
        ]
    },

    'level3_at_cottage': {
        id: 'level3_at_cottage',
        level: 3,
        emoji: '🏠',
        text: `Stugan var som hämtad ur en saga. Väggar av flätade grenar, tak av mossa, och ett litet fönster med gardiner av spindelväv som glittrade i solljuset.

Utanför dörren satt en stor, {{majestätisk}} svart katt. Hon hade den tjockaste, mjukaste pälsen {NAMN} någonsin sett, och hennes ögon var djupt gröna som skogen omkring henne.

Katten slickade sig om tassen och tittade upp.

"Du dröjde," sa hon med en djup, lugnande röst. "Jag har väntat på dig, {NAMN}."

"Du vet mitt namn?" frågade {NAMN} förvånat.

Katten log ett kattsleende. "Jag vet mycket."`,
        choices: [
            {
                id: 'introduce_self',
                emoji: '👋',
                text: 'Presentera sig artigt',
                nextScene: 'level3_meeting_mjaurina'
            }
        ]
    },

    'level3_entering_forest': {
        id: 'level3_entering_forest',
        level: 3,
        emoji: '🌲',
        text: `{NAMN} tog ett djupt andetag och klev in i den Förtrollade Skogen.

Så fort hen passerade de första träden förändrades allt. Luften var svalare och doftade av blommor och jord. Ljudet av fågelsång omslöt dem.

Små varelser kikade fram bakom träd och stenar. En ekorre med två svansar vinkade. En familj igelkottar med gnistrande taggar passerade förbi.

"Hallå, Stjärnriddare!" ropade de när de gick förbi.

{NAMN} log och vinkade tillbaka.

Stigen ledde djupare in, mot ett svagt ljussken långt bort.`,
        choices: [
            {
                id: 'follow_light',
                emoji: '💡',
                text: 'Följa ljuset',
                nextScene: 'level3_at_cottage'
            }
        ]
    },

    // ==========================================
    // KAPITEL 3.2: MÖT MJAU-RINA
    // ==========================================

    'level3_meeting_mjaurina': {
        id: 'level3_meeting_mjaurina',
        level: 3,
        emoji: '🐱',
        text: `"Hej, jag heter {NAMN}," sa hen och bugade lite.

Mjau-rina steg elegant ner från sin plats och gick runt {NAMN} i en cirkel, noggrant studerande.

"Hmm... ett gott hjärta, ett nyfiket sinne, och mod som ännu inte har nått sin fulla potential."

Hon stannade framför {NAMN}.

"Ja, du kommer att klara det. Men först måste du bevisa din {{visdom}}."

"Bevisa min visdom?" frågade {NAMN}.

"Tre gåtor," sa Mjau-rina och satte sig ned. "Lös dem alla, och jag ger dig stjärnan som jag vaktar. Misslyckas du..."`,
        choices: [
            {
                id: 'accept_challenge',
                emoji: '🧩',
                text: 'Acceptera utmaningen!',
                nextScene: 'level3_riddle_challenge'
            },
            {
                id: 'ask_about_failure',
                emoji: '😰',
                text: 'Vad händer om jag misslyckas?',
                nextScene: 'level3_about_failure'
            }
        ]
    },

    'level3_about_failure': {
        id: 'level3_about_failure',
        level: 3,
        emoji: '😰',
        text: `Mjau-rina skrattade – ett mjukt, gott skratt.

"Oroa dig inte, lilla vän. Om du inte klarar en gåta får du försöka igen. Jag är ingen elak katt!"

Hon blinkade. "Men för varje gång du gissar fel, måste du hjälpa mig med något i stugan. Det är bara rättvist, eller hur?"

Kvitter kvittrade lättat. "Åh, jag var lite orolig där!"

Glitterhov nuzzlade {NAMN}s hand. "Du klarar det. Och om du behöver hjälp, tänk högt. Vi finns här."

Mjau-rina sträckte på sig. "Så, är du redo för den första gåtan?"`,
        choices: [
            {
                id: 'ready_for_riddles',
                emoji: '💪',
                text: 'Ja, jag är redo!',
                nextScene: 'level3_riddle_challenge'
            }
        ]
    },

    'level3_riddle_challenge': {
        id: 'level3_riddle_challenge',
        level: 3,
        emoji: '🧩',
        text: `Mjau-rina slog sig ner på sin mjuka kudde och slog ihop tassarna.

"Utmärkt! Lyssna noga, för gåtorna är urgamla."

Hon rensade strupen.

"Gåta nummer ett:

🐱 Jag har fyra ben men går aldrig.
Jag har en rygg men ingen mage.
Människor sitter på mig varje dag.
Vad är jag? 🐱"

Mjau-rina tittade på {NAMN} med sina djupa, gröna ögon.

"Ta din tid. Tänk noga."`,
        isQuiz: true,
        quizHint: 'Tänk på möbler i ditt hem som du sitter på...',
        choices: [
            {
                id: 'answer_chair',
                emoji: '🪑',
                text: 'En stol!',
                nextScene: 'level3_riddle1_correct',
                isCorrect: true
            },
            {
                id: 'answer_table',
                emoji: '🪵',
                text: 'Ett bord!',
                nextScene: 'level3_riddle1_wrong'
            },
            {
                id: 'answer_horse',
                emoji: '🐴',
                text: 'En häst!',
                nextScene: 'level3_riddle1_wrong'
            }
        ]
    },

    'level3_riddle1_wrong': {
        id: 'level3_riddle1_wrong',
        level: 3,
        emoji: '🤔',
        text: `Mjau-rina skakade sakta på huvudet.

"Nej, det är inte rätt. Men ge inte upp!"

Hon reste sig och gick mot stugan.

"Medan du tänker, kan du hjälpa mig att hämta ved till brasan? Det börjar bli kyligt."

{NAMN} gick till vedhögen och bar in ett par vedträn. Det var skönt att röra på sig lite.

"Tänk nu igen," sa Mjau-rina. "Fyra ben, en rygg, man SITTER på den. Vad har allt det i ditt hem?"`,
        isQuiz: true,
        choices: [
            {
                id: 'try_chair',
                emoji: '🪑',
                text: 'En stol!',
                nextScene: 'level3_riddle1_correct',
                isCorrect: true
            }
        ]
    },

    'level3_riddle1_correct': {
        id: 'level3_riddle1_correct',
        level: 3,
        emoji: '✨',
        text: `"EN STOL! Perfekt!" Mjau-rina klappade i tassarna.

Hennes ögon gnistrade av belåtenhet.

"Du tänker snabbt! En stol har fyra ben men kan inte gå. Den har en rygg att luta sig mot men ingen mage. Och folk sitter på stolar varje dag!"

En liten gnistra av ljus flög från Mjau-rinas tass och dansade i luften.

"En gåta klar, två kvar. Är du redo för nästa?"

{NAMN} kände sig peppad. Det här var kul!`,
        choices: [
            {
                id: 'next_riddle',
                emoji: '➡️',
                text: 'Ja, ge mig nästa gåta!',
                nextScene: 'level3_riddle2'
            }
        ]
    },

    'level3_riddle2': {
        id: 'level3_riddle2',
        level: 3,
        emoji: '🧩',
        text: `Mjau-rina slöt ögonen ett ögonblick, som om hon letade efter rätt ord.

"Gåta nummer två:

🌙 Jag kommer på natten utan att bli kallad.
Jag försvinner på dagen utan att bli stulen.
Jag lyser men brinner inte.
Vad är jag? 🌙"

Hon öppnade ögonen igen och väntade tålmodigt.

Glitterhov viskade: "Den här handlar om något du ser när du tittar upp på natten..."`,
        isQuiz: true,
        quizHint: 'Titta på emojin för en ledtråd...',
        choices: [
            {
                id: 'answer_moon',
                emoji: '🌕',
                text: 'Månen!',
                nextScene: 'level3_riddle2_correct',
                isCorrect: true
            },
            {
                id: 'answer_stars_wrong',
                emoji: '⭐',
                text: 'Stjärnor!',
                nextScene: 'level3_riddle2_almost'
            },
            {
                id: 'answer_sun',
                emoji: '☀️',
                text: 'Solen!',
                nextScene: 'level3_riddle2_wrong'
            }
        ]
    },

    'level3_riddle2_wrong': {
        id: 'level3_riddle2_wrong',
        level: 3,
        emoji: '☀️',
        text: `Mjau-rina rynkade pannan.

"Solen? Men solen kommer på DAGEN, inte natten. Och den brinner verkligen – den är en stor eldkula!"

Hon slog med svansen.

"Tänk efter. Vad är det som lyser på natten men inte är eld? Något stort och runt som dyker upp när det är mörkt..."

Kvitter fladdrade uppåt och tittade mot himlen, som för att ge {NAMN} en ledtråd.`,
        isQuiz: true,
        choices: [
            {
                id: 'try_moon',
                emoji: '🌕',
                text: 'Månen!',
                nextScene: 'level3_riddle2_correct',
                isCorrect: true
            }
        ]
    },

    'level3_riddle2_almost': {
        id: 'level3_riddle2_almost',
        level: 3,
        emoji: '⭐',
        text: `Mjau-rina vippade på huvudet.

"Stjärnor är ett bra svar! De lyser på natten och brinner inte som vanlig eld. Men..."

Hon log sitt kattsleende.

"Jag sa 'JAG' – alltså NÅGOT, inte NÅGRA. Det finns många stjärnor, men gåtan handlar om EN sak. Något som är stort och runt och lyser hela natten."

Hon pekade uppåt med sin tass.

"Tänk på det största ljuset på natthimlen."`,
        isQuiz: true,
        choices: [
            {
                id: 'answer_moon_now',
                emoji: '🌕',
                text: 'Månen!',
                nextScene: 'level3_riddle2_correct',
                isCorrect: true
            }
        ]
    },

    'level3_riddle2_correct': {
        id: 'level3_riddle2_correct',
        level: 3,
        emoji: '🌕',
        text: `"MÅNEN! Precis rätt!" utbrast Mjau-rina.

"Månen kommer varje natt utan att någon behöver kalla på den. Den försvinner när dagen kommer, men ingen har stulit den. Och den lyser med reflekterat ljus – den brinner inte alls!"

Ytterligare en gnistra av ljus flög från hennes tass och anslöt sig till den första.

"Två gåtor lösta! En kvar."

Mjau-rina såg imponerad ut. "Du är skarpare än de flesta som kommer hit, {NAMN}. Men den sista gåtan är den svåraste..."`,
        choices: [
            {
                id: 'bring_it_on',
                emoji: '💪',
                text: 'Jag är redo!',
                nextScene: 'level3_riddle3'
            },
            {
                id: 'nervous_but_ready',
                emoji: '😅',
                text: 'Jag är lite nervös men kör!',
                nextScene: 'level3_riddle3'
            }
        ]
    },

    'level3_riddle3': {
        id: 'level3_riddle3',
        level: 3,
        emoji: '🧩',
        text: `Mjau-rina reste sig och gick runt {NAMN} igen, hennes gröna ögon djupa som skogens mörker.

"Den sista gåtan handlar om något viktigare än månen och stolarna. Den handlar om dig, om mig, om alla vi mött på resan."

Hon stannade och såg {NAMN} djupt in i ögonen.

"❤️ Jag kan delas men aldrig ta slut.
Ju mer du ger mig bort, desto mer har du kvar.
Du kan inte ta på mig, men du kan känna mig.
Vad är jag? ❤️"

Glitterhov log varmt, som om hon redan visste svaret.`,
        isQuiz: true,
        quizHint: 'Tänk på vad du känt för dina nya vänner...',
        choices: [
            {
                id: 'answer_love',
                emoji: '💖',
                text: 'Kärlek!',
                nextScene: 'level3_riddle3_correct',
                isCorrect: true
            },
            {
                id: 'answer_friendship',
                emoji: '🤝',
                text: 'Vänskap!',
                nextScene: 'level3_riddle3_also_correct',
                isCorrect: true
            },
            {
                id: 'answer_money',
                emoji: '💰',
                text: 'Pengar?',
                nextScene: 'level3_riddle3_wrong'
            }
        ]
    },

    'level3_riddle3_wrong': {
        id: 'level3_riddle3_wrong',
        level: 3,
        emoji: '🤔',
        text: `Mjau-rina skakade på huvudet.

"Pengar? Nej, nej, nej. Pengar tar definitivt slut om du ger bort dem! Och man kan visst ta på pengar."

Hon satte sig framför {NAMN}.

"Tänk på hur du kände när du hjälpte Silvermåne. Eller när du träffade Glitterhov. Eller när vi just nu pratar."

Katten lade tassen på sitt hjärta.

"Vad är det du har gett till dina nya vänner, som bara har växt ju mer du gett?"`,
        isQuiz: true,
        choices: [
            {
                id: 'try_love',
                emoji: '💖',
                text: 'Kärlek!',
                nextScene: 'level3_riddle3_correct',
                isCorrect: true
            }
        ]
    },

    'level3_riddle3_correct': {
        id: 'level3_riddle3_correct',
        level: 3,
        emoji: '💖',
        text: `"KÄRLEK!" {NAMN}s röst var full av insikt.

Mjau-rina brast ut i ett högt, glatt spinn.

"Ja, ja, JA! Kärlek är det enda som växer ju mer man ger bort. Du kan inte ta på den, men du kan känna den i hela kroppen. Och den tar aldrig, någonsin slut!"

Hon reste sig och nuzzlade {NAMN}s hand.

"Du har inte bara löst mina gåtor, {NAMN}. Du har visat att du FÖRSTÅR dem. Och det är mycket mer värdefullt."

De tre ljusgnistorna i luften började snurra runt varandra.`,
        choices: [
            {
                id: 'watch_magic',
                emoji: '✨',
                text: 'Titta på magin',
                nextScene: 'level3_star_reveal'
            }
        ]
    },

    'level3_riddle3_also_correct': {
        id: 'level3_riddle3_also_correct',
        level: 3,
        emoji: '🤝',
        text: `"VÄNSKAP!" utbrast {NAMN}.

Mjau-rina nickade långsamt, imponerad.

"Vänskap är också ett perfekt svar! För vänskap och kärlek är systrar. Båda växer när man delar dem. Båda kan inte ta slut. Och båda känns djupt inne i hjärtat."

Hon spann högt.

"Du förstår verkligen de viktiga sakerna i livet, {NAMN}. Det gör mig så glad!"

De tre ljusgnistorna i luften började dansa och snurra.`,
        choices: [
            {
                id: 'see_magic',
                emoji: '✨',
                text: 'Se magin hända',
                nextScene: 'level3_star_reveal'
            }
        ]
    },

    'level3_star_reveal': {
        id: 'level3_star_reveal',
        level: 3,
        emoji: '⭐',
        text: `De tre ljusgnistorna smälte samman till en enda, strålande ljuspunkt. Den svälla och växte tills den blev...

En stjärna!

Den andra magiska stjärnan svävade ner och landade i Mjau-rinas utsträckta tassar.

"Denna stjärna har väntat på rätt person i hundratals år," sa katten mjukt. "Mörkling försökte stjäla den, men jag gömde den i gåtorna. Bara någon med visdom och hjärta kunde frigöra den."

Hon räckte stjärnan till {NAMN}.

"Den är din nu. Du har förtjänat den."`,
        choices: [
            {
                id: 'take_star',
                emoji: '🌟',
                text: 'Ta emot stjärnan',
                nextScene: 'level3_receiving_star'
            }
        ]
    },

    'level3_receiving_star': {
        id: 'level3_receiving_star',
        level: 3,
        emoji: '🌟',
        text: `{NAMN} tog försiktigt emot stjärnan. Den kändes som att hålla i en varm vindpust.

Halsbandet runt hens hals började glöda. Den andra stjärnformen i hänget drog till sig den nya stjärnan.

FLASH!

Nu lyste TVÅ av de sju stjärnorna i Stjärnsamlarhalsbandet!

"Du är på god väg," sa Mjau-rina stolt. "Fem stjärnor kvar."

Glitterhov stampade glatt. Kvitter sjöng en triumfsång. Och Mjau-rina spann så högt att hela skogen verkade vibrera.`,
        choices: [
            {
                id: 'celebrate_with_friends',
                emoji: '🎉',
                text: 'Fira med vännerna',
                nextScene: 'level3_celebration'
            }
        ]
    },

    'level3_celebration': {
        id: 'level3_celebration',
        level: 3,
        emoji: '🎉',
        text: `Mjau-rina ledde dem in i sin mysiga stuga. Där väntade en bricka med varmt te och små kakor formade som stjärnor.

"Sitt, sitt!" sa katten och pekade mot mjuka kuddar. "Vi måste fira ordentligt!"

{NAMN} slog sig ner och tog en kaka. Den smakade honung och sol.

"Du är en speciell människa, {NAMN}," sa Mjau-rina medan hon hällde upp te. "Jag har mött många som försökt lösa gåtorna. De flesta ger upp."

"Men inte jag!" sa {NAMN} stolt.

"Nej," log Mjau-rina. "Inte du."`,
        choices: [
            {
                id: 'ask_about_next',
                emoji: '❓',
                text: 'Fråga vad som händer nu',
                nextScene: 'level3_whats_next'
            },
            {
                id: 'enjoy_moment',
                emoji: '☕',
                text: 'Njuta av stunden först',
                nextScene: 'level3_tea_time'
            }
        ]
    },

    'level3_tea_time': {
        id: 'level3_tea_time',
        level: 3,
        emoji: '☕',
        text: `{NAMN} drack sitt te och tittade runt i stugan.

Väggarna var täckta av bokhyllor fyllda med gamla böcker. Glasburkar med lysande saker stod på hyllorna. Ett öppet fönster släppte in doften av skogen.

"Det är så mysigt här," sa {NAMN}.

"Jag har bott här i 400 år," sa Mjau-rina. "Men det blir aldrig tråkigt. Skogen ändras med årstiderna, och det kommer alltid nya besökare."

Hon blinkade. "Fast ingen har varit så trevlig som du på länge, {NAMN}."

Kvitter kvittrade förtjust från sin plats på en bokhylla.`,
        choices: [
            {
                id: 'ask_next_adventure',
                emoji: '🗺️',
                text: 'Fråga om nästa äventyr',
                nextScene: 'level3_whats_next'
            }
        ]
    },

    'level3_whats_next': {
        id: 'level3_whats_next',
        level: 3,
        emoji: '🗺️',
        text: `"Var finns nästa stjärna?" frågade {NAMN}.

Mjau-rina och Glitterhov utbytte en blick.

"Nästa stjärna vaktas av Frostnäva vid Kristallsjön," sa Glitterhov. "Det är en magisk plats där is och eld dansar tillsammans."

"Frostnäva?" {NAMN} hade aldrig hört det namnet.

"Hon är en isdansare," förklarade Mjau-rina. "Den vackraste konståkaren i hela Stjärnriket. Men hon kan vara... lite reserverad mot främlingar."

"Du måste vinna hennes {{förtroende}}," sa Glitterhov. "Och det kan kräva mer än bara ord."`,
        choices: [
            {
                id: 'ready_for_journey',
                emoji: '❄️',
                text: 'Jag är redo att åka dit!',
                nextScene: 'level3_farewell'
            }
        ]
    },

    'level3_farewell': {
        id: 'level3_farewell',
        level: 3,
        emoji: '👋',
        text: `{NAMN} reste sig och bugade för Mjau-rina.

"Tack för allting. Gåtorna, teet, allt."

Mjau-rina nuzzlade {NAMN}s hand.

"Det var mitt nöje, lilla Stjärnriddare. Och glöm inte – om du någonsin behöver visdom, behöver du bara tänka på mig så hör jag dig."

Hon gav {NAMN} en liten påse.

"Lite extra stjärnkakor för resan. Kristallsjön är kall, och dessa värmer inifrån."

Glitterhov sänkte sig så att {NAMN} kunde klättra upp.

"Farväl, visa Mjau-rina!"

"Farväl, modiga {NAMN}. Vi ses igen!"`,
        isStar: true,
        starMessage: 'Du löste alla tre gåtorna och vann den visa kattens stjärna! TVÅ av SJU stjärnor lyser nu!',
        nextScene: 'level4_start'
    }
};
