/**
 * 📚 BANA 6: MÖRKRETS DAL
 * Möt Nattugglan Visdom och övervinn rädslan
 * ~30 scener - emotionellt djup
 */

import { Scene } from './story-types.js';

export const level6Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 6.1: IN I MÖRKRET
    // ==========================================

    'level6_start': {
        id: 'level6_start',
        level: 6,
        emoji: '🌑',
        text: `Landskapet förändrades långsamt. Färgerna bleknade. Det gröna blev grått, det blå blev svart.

{NAMN} kände hur luften blev tyngre med varje steg. Det var som att bära en osynlig väska på axlarna.

"Vi närmar oss Mörkrets Dal," sa Glitterhov tyst. Hennes vanliga glada glöd var svagare här.

Framför dem låg en dal täckt av tjock, grå dimma. Det såg ut som ett hav av sorg.

Kvitter flög närmare {NAMN}s axel. "Jag gillar inte det här stället..."`,
        choices: [
            {
                id: 'ask_about_valley',
                emoji: '❓',
                text: 'Fråga vad det är för plats',
                nextScene: 'level6_learning_about_valley'
            },
            {
                id: 'brave_forward',
                emoji: '💪',
                text: 'Gå framåt modigt',
                nextScene: 'level6_entering_valley'
            }
        ]
    },

    'level6_learning_about_valley': {
        id: 'level6_learning_about_valley',
        level: 6,
        emoji: '📖',
        text: `"Mörkrets Dal är platsen där allas glömda sorger samlas," förklarade Glitterhov sorgset.

"När någon i Stjärnriket – eller i din värld – känner sorg och försöker trycka undan den, så hamnar den här. Dimman är gjord av alla de tårarna som aldrig grätits."

{NAMN} kände hur det knöt sig i magen.

"Mörkling föddes här," fortsatte Glitterhov. "Han VAR en del av ljuset en gång, men han lät sorgen ta över och blev mörk."

Hon tittade på {NAMN}.

"Det är inte farligt att vara ledsen, {NAMN}. Det farliga är att låta mörkret ta över helt."`,
        choices: [
            {
                id: 'understand_and_go',
                emoji: '🚶',
                text: 'Förstå och gå vidare',
                nextScene: 'level6_entering_valley'
            }
        ]
    },

    'level6_entering_valley': {
        id: 'level6_entering_valley',
        level: 6,
        emoji: '🌫️',
        text: `{NAMN} tog sitt första steg in i dimman.

Det var som att kliva in i en kall, fuktig filt. Sikten var nästan noll – {NAMN} kunde knappt se Glitterhov bredvid sig.

Och sedan började känslorna komma.

{NAMN} kände plötsligt... {{sorg}}. Inte sin egen sorg, utan allas sorger. Tårar fyllde ögonen utan anledning.

"Håll i dig," viskade Glitterhov. "Dimman försöker påverka dig. Tänk på glada saker!"`,
        choices: [
            {
                id: 'think_happy',
                emoji: '😊',
                text: 'Tänka på något glatt',
                nextScene: 'level6_fighting_sadness'
            },
            {
                id: 'embrace_feeling',
                emoji: '💧',
                text: 'Låta tårarna komma',
                nextScene: 'level6_crying_in_fog'
            }
        ]
    },

    'level6_fighting_sadness': {
        id: 'level6_fighting_sadness',
        level: 6,
        emoji: '😊',
        text: `{NAMN} tänkte på alla vänner hen träffat. Silvermåne som kunde flyga igen. Mjau-rinas kloka ögon. Frostnävas dans. Klubbens glada skall.

Det hjälpte! Sorgen lättade lite.

Men dimman pressade tillbaka. Den visade {NAMN} bilder... ledsen saker. En ensam figur. En tom stol. Regn mot ett fönster.

"Du kan inte fly från sorgen," viskade dimman. "Du kan bara låta den ta dig."

"NEJ!" sa {NAMN} högt. "Sorg är okej att känna, men den kontrollerar inte MIG!"

Plötsligt syntes ett ljus längre in i dimman.`,
        choices: [
            {
                id: 'go_toward_light',
                emoji: '💡',
                text: 'Gå mot ljuset',
                nextScene: 'level6_finding_light'
            }
        ]
    },

    'level6_crying_in_fog': {
        id: 'level6_crying_in_fog',
        level: 6,
        emoji: '💧',
        text: `{NAMN} slutade kämpa emot och lät tårarna rinna.

Det var okej att gråta. Det var okej att vara ledsen ibland.

Och något konstigt hände – där {NAMN}s tårar föll, löstes dimman upp! Små droppar av ljus bildades.

"Titta!" viskade Kvitter förvånat. "Dina tårar... de renar dimman!"

Glitterhov nuzzlade {NAMN}s kind. "Du förstår redan hemligheten, {NAMN}. Att erkänna sina känslor gör oss STARKARE, inte svagare."

Framför dem öppnade sig en stig genom dimman, lyst av {NAMN}s tårar av ljus.`,
        choices: [
            {
                id: 'follow_path',
                emoji: '✨',
                text: 'Följa stigen',
                nextScene: 'level6_finding_light'
            }
        ]
    },

    'level6_finding_light': {
        id: 'level6_finding_light',
        level: 6,
        emoji: '💡',
        text: `{NAMN} gick mot ljuset. Med varje steg blev dimman tunnare.

Snart kom de till en liten glänta där dimman inte nådde. I mitten stod ett gammalt träd, och på en gren satt...

En enorm uggla.

Hon var silver och vit, med ögon som lyste gyllene. Trots mörkret utstrålade hon en känsla av lugn och trygghet.

"Välkommen, {NAMN}," sa ugglan med en djup, vänlig röst. "Jag har väntat på dig."`,
        choices: [
            {
                id: 'greet_owl',
                emoji: '🦉',
                text: 'Hälsa på ugglan',
                nextScene: 'level6_meeting_wisdom'
            }
        ]
    },

    'level6_meeting_wisdom': {
        id: 'level6_meeting_wisdom',
        level: 6,
        emoji: '🦉',
        text: `"Vem är du?" frågade {NAMN} och tittade upp på den majestätiska ugglan.

"Jag är Nattugglan Visdom," svarade hon. "Jag har bott i denna dal i tusen år. Jag vaktar minnen – både glada och sorgliga."

Hon flaxade ner och landade framför {NAMN}. Hon var ännu större på nära håll.

"Jag har sett dig komma, Stjärnriddare. Du har redan visat mod genom att inte fly från sorgen."

Hennes gyllene ögon såg djupt in i {NAMN}s.

"Men för att få den femte stjärnan måste du möta något svårare. Du måste möta din egen rädsla."`,
        choices: [
            {
                id: 'ask_about_fear',
                emoji: '😰',
                text: 'Fråga vad det betyder',
                nextScene: 'level6_fear_explanation'
            },
            {
                id: 'accept_brave',
                emoji: '💪',
                text: 'Acceptera utmaningen',
                nextScene: 'level6_facing_fear_start'
            }
        ]
    },

    'level6_fear_explanation': {
        id: 'level6_fear_explanation',
        level: 6,
        emoji: '😰',
        text: `"Varje levande varelse har rädslor," förklarade Visdom. "Rädsla för mörker. Rädsla för att misslyckas. Rädsla för att vara ensam."

Hon gick runt {NAMN} i en cirkel.

"Mörkling blev ond för att han lät sina rädslor styra honom. Han var rädd för att inte vara viktig, så han försökte ta all magi för sig själv."

Hon stannade.

"Men DU, {NAMN}, har visat att du är annorlunda. Du har mött varje utmaning med mod. Nu måste du möta det som skrämmer DIG mest."`,
        choices: [
            {
                id: 'ready_to_face',
                emoji: '💪',
                text: 'Jag är redo',
                nextScene: 'level6_facing_fear_start'
            }
        ]
    },

    'level6_facing_fear_start': {
        id: 'level6_facing_fear_start',
        level: 6,
        emoji: '🌀',
        text: `Visdom slog med sina mäktiga vingar och dimman runt gläntan började röra sig.

Den formade sig till bilder... skuggor...

{NAMN} såg något som fick hjärtat att slå snabbare. Dimman visade en bild av {NAMN} – helt ensam. Ingen Glitterhov. Ingen Kvitter. Inga vänner alls.

"Ensamhet," sa Visdom mjukt. "En vanlig rädsla. Rädslan att ingen bryr sig. Att vara bortglömd."

Skuggorna kom närmare.

"Hur svarar du på denna rädsla, {NAMN}?"`,
        isQuiz: true,
        quizHint: 'Tänk på vad du lärt dig om vänskap...',
        choices: [
            {
                id: 'remember_friends',
                emoji: '❤️',
                text: 'Jag är ALDRIG ensam – mina vänner finns alltid i mitt hjärta!',
                nextScene: 'level6_fear_overcome1',
                isCorrect: true
            },
            {
                id: 'run_away',
                emoji: '🏃',
                text: 'Försöka springa!',
                nextScene: 'level6_fear_retry'
            },
            {
                id: 'deny_fear',
                emoji: '😤',
                text: 'Jag är INTE rädd!',
                nextScene: 'level6_fear_retry'
            }
        ]
    },

    'level6_fear_retry': {
        id: 'level6_fear_retry',
        level: 6,
        emoji: '🤔',
        text: `Skuggorna kom ännu närmare.

"Att springa hjälper inte," sa Visdom lugnt. "Och att förneka rädslan gör den bara starkare."

Glitterhov steg fram och stod bredvid {NAMN}.

"Du är inte ensam just nu, {NAMN}," viskade hon. "Och du kommer aldrig vara det. Vänskap är inte bara när vi är tillsammans – den finns ALLTID i hjärtat."

Visdom nickade. "Precis. Tänk på det, {NAMN}. Vad bär du med dig, även när du är fysiskt ensam?"`,
        isQuiz: true,
        choices: [
            {
                id: 'understand_friendship',
                emoji: '💖',
                text: 'Kärleken från mina vänner!',
                nextScene: 'level6_fear_overcome1',
                isCorrect: true
            }
        ]
    },

    'level6_fear_overcome1': {
        id: 'level6_fear_overcome1',
        level: 6,
        emoji: '💖',
        text: `{NAMN} tänkte på alla vänner – Silvermåne, Mjau-rina, Frostnäva, Klubben, Glitterhov, Kvitter...

"Jag bär er alla med mig!" ropade {NAMN}. "I mitt hjärta! Jag är ALDRIG ensam!"

Skuggorna stannade. Och sedan... började de smälta! De förvandlades till små ljuspartiklar som flög uppåt.

Visdom nickade nöjt.

"Bra. Rädslan för ensamhet kan bara besegras med kärlek. Och du har massor av den."

Men dimman formade en ny bild...`,
        choices: [
            {
                id: 'face_next_fear',
                emoji: '👀',
                text: 'Möta nästa rädsla',
                nextScene: 'level6_second_fear'
            }
        ]
    },

    'level6_second_fear': {
        id: 'level6_second_fear',
        level: 6,
        emoji: '😔',
        text: `Den nya bilden visade {NAMN} som försökte hjälpa någon... men misslyckades. Om och om igen.

"Rädslan för att inte vara tillräckligt bra," sa Visdom. "Att misslyckas. Att göra fel."

{NAMN} kände hur tvivlet växte. Tänk om hen faktiskt INTE var tillräckligt bra för att rädda stjärnorna? Tänk om hen svek alla?

Visdom tittade på {NAMN}.

"Vad säger du till denna rädsla?"`,
        isQuiz: true,
        quizHint: 'Tänk på vad du lärt dig om att försöka...',
        choices: [
            {
                id: 'everyone_fails',
                emoji: '💪',
                text: 'Alla misslyckas ibland – det viktiga är att försöka igen!',
                nextScene: 'level6_fear_overcome2',
                isCorrect: true
            },
            {
                id: 'be_perfect',
                emoji: '🏆',
                text: 'Jag måste vara perfekt!',
                nextScene: 'level6_fear_retry2'
            }
        ]
    },

    'level6_fear_retry2': {
        id: 'level6_fear_retry2',
        level: 6,
        emoji: '🤔',
        text: `Skuggorna blev mörkare vid de orden.

"Perfektion är en fälla," sa Visdom mjukt. "Ingen är perfekt. Inte ens jag."

Kvitter fladdrade framåt. "Jag har flugit in i fönster minst hundra gånger! Men jag fortsätter flyga!"

Glitterhov nickade. "Och jag har snubblat på mina egna hovar mer gånger än jag kan räkna."

Visdom log. "Misslyckanden är inte motsatsen till framgång, {NAMN}. De är en DEL av framgång. Vad är det viktiga när man misslyckas?"`,
        isQuiz: true,
        choices: [
            {
                id: 'try_again',
                emoji: '🔄',
                text: 'Att resa sig och försöka igen!',
                nextScene: 'level6_fear_overcome2',
                isCorrect: true
            }
        ]
    },

    'level6_fear_overcome2': {
        id: 'level6_fear_overcome2',
        level: 6,
        emoji: '✨',
        text: `"Att FÖRSÖKA är det som räknas!" ropade {NAMN}. "Att misslyckas är okej så länge jag reser mig igen!"

De mörka bilderna splittrades som glas och förvandlades till konfetti av ljus!

"Fantastiskt!" sa Visdom med värme i rösten. "Du förstår sanningen. Mod är inte att vara utan rädsla – det är att göra det rätta TROTS rädslan."

Dimman runt dem hade nästan helt skingrats nu. Stjärnor började synas på himlen ovanför.

"En sista sak, {NAMN}..."`,
        choices: [
            {
                id: 'listen_final',
                emoji: '👂',
                text: 'Lyssna på Visdoms sista ord',
                nextScene: 'level6_final_lesson'
            }
        ]
    },

    'level6_final_lesson': {
        id: 'level6_final_lesson',
        level: 6,
        emoji: '🦉',
        text: `Visdom sänkte sitt huvud så att hennes gyllene ögon var i nivå med {NAMN}s.

"Du har visat mod, vänlighet, och visdom under din resa. Men det finns en sak som är viktigare än allt annat."

Hon väntade.

"Vad tror DU är det viktigaste, {NAMN}? Vad har hjälpt dig genom varje utmaning?"`,
        isQuiz: true,
        quizHint: 'Tänk på vad som alltid varit med dig...',
        choices: [
            {
                id: 'answer_friends_love',
                emoji: '💕',
                text: 'Kärlek och vänskap – att ha folk som bryr sig!',
                nextScene: 'level6_wisdom_star',
                isCorrect: true
            },
            {
                id: 'answer_being_smart',
                emoji: '🧠',
                text: 'Att vara smart!',
                nextScene: 'level6_almost_right'
            },
            {
                id: 'answer_being_strong',
                emoji: '💪',
                text: 'Att vara stark!',
                nextScene: 'level6_almost_right'
            }
        ]
    },

    'level6_almost_right': {
        id: 'level6_almost_right',
        level: 6,
        emoji: '🤔',
        text: `Visdom nickade långsamt.

"Intelligens och styrka är bra. Men de är inte tillräckligt ensamma."

Hon pekade på Glitterhov och Kvitter.

"Varför är de här med dig? Varför hjälpte Silvermåne dig? Varför dansade Frostnäva med dig? Varför lärde Klubben dig?"

Hon väntade medan {NAMN} tänkte.

"Det var inte för att du var smart eller stark. Det var för att..."`,
        isQuiz: true,
        choices: [
            {
                id: 'realize_love',
                emoji: '💖',
                text: '...för att vi bryr oss om varandra. Kärlek och vänskap!',
                nextScene: 'level6_wisdom_star',
                isCorrect: true
            }
        ]
    },

    'level6_wisdom_star': {
        id: 'level6_wisdom_star',
        level: 6,
        emoji: '🌟',
        text: `"PRECIS!" Visdoms ögon strålade av glädje.

"Kärlek och vänskap är den starkaste magin av alla. Starkare än vilken trollformel som helst. Det är därför Mörkling kunde aldrig vinna – för han hade ingen som brydde sig om honom."

Visdom öppnade sina stora vingar och från hennes hjärta steg en stjärna.

Den var djupblå som natthimlen men med en varm, gyllene kärna – som hopp mitt i mörkret.

"Denna stjärna representerar hopp," sa Visdom. "Bär den väl, Stjärnriddare."`,
        choices: [
            {
                id: 'receive_hope_star',
                emoji: '⭐',
                text: 'Ta emot Hoppets Stjärna',
                nextScene: 'level6_receiving_star'
            }
        ]
    },

    'level6_receiving_star': {
        id: 'level6_receiving_star',
        level: 6,
        emoji: '⭐',
        text: `{NAMN} tog emot stjärnan. Den var varm och tröstande, som en kram från en gammal vän.

Halsbandet glödde och drog till sig den femte stjärnan.

FLASH!

FEM av sju stjärnor lyste nu!

"Bara två kvar," sa Visdom. "En i Mörklings gömställe, och en i själva Stjärnpalatset."

Hon såg allvarlig ut.

"Det svåraste ligger framför dig, {NAMN}. Men jag tror på dig. Vi ALLA tror på dig."`,
        choices: [
            {
                id: 'thank_wisdom',
                emoji: '🙏',
                text: 'Tacka Visdom',
                nextScene: 'level6_farewell'
            }
        ]
    },

    'level6_farewell': {
        id: 'level6_farewell',
        level: 6,
        emoji: '👋',
        text: `{NAMN} bugade djupt för den visa ugglan.

"Tack, Visdom. Jag kommer aldrig glömma vad du lärt mig."

Visdom nuzzlade {NAMN}s kind med sin mjuka fjäderpanna.

"Och jag kommer aldrig glömma dig, modiga {NAMN}. Nu, gå. Stjärnpalatset väntar!"

Hon flaxade med sina vingar och dimman delade sig helt, avslöjande en väg som ledde uppåt mot en kulle.

Och på toppen av kullen, badande i ljus... syntes Stjärnpalatset.

"Vi är nästan framme," viskade Glitterhov med tårar i ögonen.`,
        isStar: true,
        starMessage: 'Du övervann dina rädslor och vann Hoppets Stjärna! FEM av SJU stjärnor lyser nu!',
        nextScene: 'level7_start'
    }
};
