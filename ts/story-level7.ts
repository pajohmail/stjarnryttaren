/**
 * 📚 BANA 7: STJÄRNPALATSET
 * Den stora finalen!
 * ~35 scener - episk avslutning
 */

import { Scene } from './story-types.js';

export const level7Scenes: Record<string, Scene> = {
    // ==========================================
    // KAPITEL 7.1: FRAMME VID PALATSET
    // ==========================================

    'level7_start': {
        id: 'level7_start',
        level: 7,
        emoji: '🏰',
        text: `{NAMN} stod vid foten av kullen och tittade upp mot Stjärnpalatset.

Det var det mest {{fantastiska}} hen någonsin sett. Slottet var byggt av ren kristall som fångade solens strålar och spred regnbågar åt alla håll. Torn sträckte sig mot himlen, toppade med gnistrande stjärnor.

Trädgårdar fyllda med blommor i alla regnbågens färger omgav palatset. Fjärilar med vingar av rent ljus fladdrade överallt.

"Vi är framme," sa Glitterhov med darrande röst. "Mitt hem."

Kvitter snörvlade lite. "Det är så vackert..."`,
        choices: [
            {
                id: 'walk_to_palace',
                emoji: '🚶',
                text: 'Gå mot palatset',
                nextScene: 'level7_approaching_palace'
            },
            {
                id: 'take_it_in',
                emoji: '👀',
                text: 'Stanna och ta in synen',
                nextScene: 'level7_admiring_palace'
            }
        ]
    },

    'level7_admiring_palace': {
        id: 'level7_admiring_palace',
        level: 7,
        emoji: '✨',
        text: `{NAMN} stod stilla och lät skönheten tvätta över sig.

Varje detalj var perfekt. Fönstren glittrade som diamanter. Portarna var gjorda av guld och silver. Och ovanför allt svävar en gigantisk stjärna – den sjunde och sista stjärnan.

"Den där stjärnan," sa Glitterhov, "är Hjärtstjärnan. Den är den mäktigaste av alla sju. Den kan bara väckas av någon med ett rent hjärta."

{NAMN} kände hur halsbandet värmdes mot bröstet. De fem samlade stjärnorna glödde.

"Var är den sjätte stjärnan?" frågade {NAMN}.`,
        choices: [
            {
                id: 'ask_about_sixth',
                emoji: '❓',
                text: 'Fråga var sjätte stjärnan är',
                nextScene: 'level7_sixth_star_location'
            }
        ]
    },

    'level7_sixth_star_location': {
        id: 'level7_sixth_star_location',
        level: 7,
        emoji: '🔮',
        text: `Glitterhovs ansikte mörknade.

"Den sjätte stjärnan... Mörkling har den fortfarande. Han gömmer sig i Skuggkammaren under palatset."

Hon såg orolig ut.

"Vi måste besegra honom för att få tillbaka den. Och sedan... kan vi använda alla sju stjärnorna för att återställa magin."

Kvitter fladdrade nervöst. "Mörkling är farlig. Är vi redo för det?"

{NAMN} kände hur modet fyllde bröstet. "Jag har kommit så här långt. Jag tänker inte ge upp nu!"`,
        choices: [
            {
                id: 'head_to_palace',
                emoji: '🏰',
                text: 'Gå mot palatset',
                nextScene: 'level7_approaching_palace'
            }
        ]
    },

    'level7_approaching_palace': {
        id: 'level7_approaching_palace',
        level: 7,
        emoji: '🚶',
        text: `De gick uppför kullens slingrande stig.

Med varje steg kände {NAMN} hur magin i luften blev starkare. Det prickade på huden som champagnebubblor.

Vid palatsportarna väntade välbekanta ansikten!

"SILVERMÅNE!" ropade {NAMN} glatt.

Den silvriga hästen stod där med sin regnbågssko glittrande. Bredvid henne satt Mjau-rina på sin kudde. Frostnäva dansade lätta steg på marken. Och Klubben sprang i glada cirklar.

"Ni kom!" sa Silvermåne. "Vi kunde inte låta dig möta Mörkling ensam!"`,
        choices: [
            {
                id: 'hug_friends',
                emoji: '🤗',
                text: 'Springa och krama alla',
                nextScene: 'level7_reunion'
            }
        ]
    },

    'level7_reunion': {
        id: 'level7_reunion',
        level: 7,
        emoji: '🤗',
        text: `{NAMN} sprang fram och kramade varje vän.

Silvermåne nuzzlade {NAMN}s hår. Mjau-rina spann högt. Frostnäva gav en kylig men kärleksfull kram. Klubben slickade {NAMN}s ansikte tills hen skrattade.

"Vi hörde att du var på väg," sa Mjau-rina. "Så vi samlades för att hjälpa."

"Stjärnriket är vårt hem också," la Frostnäva till. "Vi kämpar för det tillsammans."

"TEAMWORK!" skällde Klubben glatt.

Nattugglan Visdom landade på en balkong ovanför. "Alla är redo. Det är dags."`,
        choices: [
            {
                id: 'enter_palace',
                emoji: '🚪',
                text: 'Gå in i palatset',
                nextScene: 'level7_inside_palace'
            }
        ]
    },

    'level7_inside_palace': {
        id: 'level7_inside_palace',
        level: 7,
        emoji: '🏛️',
        text: `Portarna öppnades med ett majestätiskt ljud.

Inuti var palatset ännu vackrare. Taket var som en natthimmel full av verkliga stjärnor. Väggar av kristall reflekterade ljus i tusen riktningar. Och en röd matta ledde fram till en magnifik tron.

På tronen satt en gestalt i en klänning av rent stjärnljus.

Drottning Stella.

Hon reste sig när hon såg {NAMN}.

"Välkommen, äntligen," sa hon med en röst mjuk som sammet men stark som stål. "Vi har väntat länge på dig, Stjärnriddare."`,
        choices: [
            {
                id: 'bow_to_queen',
                emoji: '🙇',
                text: 'Buga för Drottningen',
                nextScene: 'level7_meeting_queen'
            }
        ]
    },

    'level7_meeting_queen': {
        id: 'level7_meeting_queen',
        level: 7,
        emoji: '👑',
        text: `{NAMN} bugade djupt.

Drottning Stella gick fram – hon verkade nästan sväva. Hennes hår flöt som nordlyset och hennes ögon var djupa som galaxer.

"Du har rest långt," sa hon och la en mjuk hand på {NAMN}s axel. "Och du har visat mod, vänlighet, visdom och hopp."

Hon tittade på halsbandet.

"Fem stjärnor. Imponerande. Men nu väntar den svåraste uppgiften."

Plötsligt skakade palatset. Ett mörkt skratt ekade nedifrån.

"Han vet att du är här," sa Drottningen allvarligt. "Mörkling väntar."`,
        choices: [
            {
                id: 'ready_for_morkling',
                emoji: '💪',
                text: 'Jag är redo att möta honom',
                nextScene: 'level7_going_to_chamber'
            },
            {
                id: 'ask_about_morkling',
                emoji: '❓',
                text: 'Berätta mer om Mörkling',
                nextScene: 'level7_morkling_story'
            }
        ]
    },

    'level7_morkling_story': {
        id: 'level7_morkling_story',
        level: 7,
        emoji: '📖',
        text: `Drottning Stella suckade sorgset.

"Mörkling var en gång en av oss. Han hette Ljusstrimma och var den vackraste stjärnan på himlen."

Hennes ögon fylldes av minnen.

"Men han blev avundsjuk. Han ville vara den ENDA stjärnan. Så han försökte ta allas ljus för sig själv. Istället förlorade han sitt eget."

Hon tittade på {NAMN}.

"Nu är han bara mörker. Men djupt inne i honom finns fortfarande en gnista av ljus. Om någon kunde nå den gnistan..."`,
        choices: [
            {
                id: 'go_face_him',
                emoji: '⚡',
                text: 'Då ska jag försöka nå den!',
                nextScene: 'level7_going_to_chamber'
            }
        ]
    },

    'level7_going_to_chamber': {
        id: 'level7_going_to_chamber',
        level: 7,
        emoji: '🚪',
        text: `Drottning Stella ledde {NAMN} och vännerna till en trappa som spiralerade nedåt.

"Skuggkammaren ligger under palatset," förklarade hon. "Var försiktiga. Mörkling är mäktig här."

{NAMN} började gå ner. Glitterhov var tätt bakom, hennes horn lysande som en fackla.

"Vi går med dig hela vägen," viskade Silvermåne.

"Ingen lämnas bakom," muttrade Klubben allvarligt.

Trappan slutade vid en massiv svart dörr. Bakom den hördes ett lågt, hotfullt mummel.

{NAMN} tog ett djupt andetag.`,
        choices: [
            {
                id: 'open_door',
                emoji: '🚪',
                text: 'Öppna dörren',
                nextScene: 'level7_shadow_chamber'
            }
        ]
    },

    'level7_shadow_chamber': {
        id: 'level7_shadow_chamber',
        level: 7,
        emoji: '🌑',
        text: `Dörren öppnades med ett skrapande ljud.

Skuggkammaren var som ett hål av mörker. Det enda ljuset kom från Glitterhovs horn och {NAMN}s halsband.

Och där, i mitten av mörkret, svävade en gestalt.

Mörkling.

Han var som ett svart hål i form av en person – all ljus drogs mot honom och försvann. Två röda ögon glödde i tomheten.

"Så, det lilla barnet har kommit," väste han. "Tror du att du kan besegra MIG?"`,
        choices: [
            {
                id: 'speak_bravely',
                emoji: '🗣️',
                text: 'Svara modigt',
                nextScene: 'level7_confronting_morkling'
            }
        ]
    },

    'level7_confronting_morkling': {
        id: 'level7_confronting_morkling',
        level: 7,
        emoji: '⚔️',
        text: `"Jag är inte här för att besegra dig," sa {NAMN} fast. "Jag är här för att ta tillbaka stjärnan och hjälpa Stjärnriket."

Mörkling skrattade – ett kallt, tomt skratt.

"Hjälpa? HJÄLPA? Ingen hjälpte MIG när jag bad om det! Ingen brydde sig!"

Hans röst var full av gammal smärta.

"Så jag bestämde mig för att ta det som var mitt med VÅLD! Om ingen ville ge mig ljus, skulle jag STJÄLA det!"

Han pekade mot {NAMN}s halsband.

"Och nu ska jag ta DINA stjärnor också!"`,
        choices: [
            {
                id: 'protect_stars',
                emoji: '🛡️',
                text: 'Skydda stjärnorna!',
                nextScene: 'level7_morkling_attack'
            }
        ]
    },

    'level7_morkling_attack': {
        id: 'level7_morkling_attack',
        level: 7,
        emoji: '⚡',
        text: `Mörkling sköt ut en stråle av mörker mot {NAMN}!

Men vännerna var snabbare!

Silvermåne hoppade framför och reflekterade mörkret med sin regnbågssko!

Mjau-rina reciterade en skyddsformel!

Frostnäva skapade en isvägg!

Klubben ställde sig skyddande!

"Ni kan inte stoppa mig!" skrek Mörkling och attackerade igen.

{NAMN} insåg att de inte kunde vinna med våld. De behövde en annan lösning...`,
        isQuiz: true,
        quizHint: 'Minns vad Drottningen sa om Mörkling...',
        choices: [
            {
                id: 'try_kindness',
                emoji: '💖',
                text: 'Försöka nå honom med vänlighet!',
                nextScene: 'level7_reaching_morkling',
                isCorrect: true
            },
            {
                id: 'fight_harder',
                emoji: '⚔️',
                text: 'Kämpa hårdare!',
                nextScene: 'level7_fight_fails'
            }
        ]
    },

    'level7_fight_fails': {
        id: 'level7_fight_fails',
        level: 7,
        emoji: '💥',
        text: `De kämpade hårdare, men Mörkling bara växte sig starkare av deras ilska och rädsla!

"Mörker livnär sig på hat!" viskade Visdom som hade flugit ner. "Ni kan inte besegra honom så!"

Glitterhov kelade mot {NAMN}.

"Minns vad du lärt dig, {NAMN}. Vad är starkare än mörker? Vad besegrar rädsla och hat?"

{NAMN} tänkte... kärlek. Vänskap. Hopp.

"Kanske..." viskade {NAMN}. "Kanske behöver han inte besegras. Kanske behöver han... hjälp."`,
        choices: [
            {
                id: 'try_love',
                emoji: '💕',
                text: 'Försöka nå honom med kärlek',
                nextScene: 'level7_reaching_morkling'
            }
        ]
    },

    'level7_reaching_morkling': {
        id: 'level7_reaching_morkling',
        level: 7,
        emoji: '💖',
        text: `{NAMN} tog ett steg framåt, mot Mörkling.

"STANNA!" skrek mörkret. "Kom inte närmare!"

Men {NAMN} fortsatte.

"Du sa att ingen hjälpte dig," sa {NAMN} mjukt. "Du sa att ingen brydde sig. Det låter... ensamt."

Mörkling tvekade. De röda ögonen flackade.

"Jag vet hur det känns att vara rädd," fortsatte {NAMN}. "Och jag vet att göra onda saker inte tar bort smärtan. Den gör den bara värre."`,
        choices: [
            {
                id: 'continue_reaching',
                emoji: '🤝',
                text: 'Fortsätta försöka nå honom',
                nextScene: 'level7_morkling_wavering'
            }
        ]
    },

    'level7_morkling_wavering': {
        id: 'level7_morkling_wavering',
        level: 7,
        emoji: '💫',
        text: `Mörkling backade.

"Sluta! Sluta prata så!" Hans röst var inte lika säker längre. "Du... du försöker lura mig!"

"Jag lurar inte," sa {NAMN} och tog ännu ett steg. "Jag vill hjälpa dig. Precis som mina vänner hjälpte mig."

{NAMN} sträckte ut handen.

"Du behöver inte vara ensam längre. Du kan komma tillbaka till ljuset."

Mörklingen stirrade på {NAMN}s utsträckta hand. Djupt inne i mörkret syntes något – en liten, flämtande gnista.

"Jag... jag minns inte hur det känns att ha vänner," viskade han.`,
        choices: [
            {
                id: 'offer_friendship',
                emoji: '🤝',
                text: 'Erbjuda vänskap',
                nextScene: 'level7_final_choice'
            }
        ]
    },

    'level7_final_choice': {
        id: 'level7_final_choice',
        level: 7,
        emoji: '🌟',
        text: `"Då ska jag visa dig," sa {NAMN}.

Hen tog Mörklings hand – den var kall som is, men {NAMN} vägrade släppa.

"Mina vänner här – de kom hit för att hjälpa mig, inte för att de måste, utan för att de bryr sig. Och jag bryr mig om DIG, Ljusstrimma."

Vid det gamla namnet skälvde Mörkling.

"Det... det namnet. Jag hade glömt..."

Gnistan i hans inre växte. Glödde. Och plötsligt började mörkret runt honom smälta bort!

"Jag... jag MINNS!" utbrast han.

Ljus strömmade ut! Mörkling förvandlades!`,
        choices: [
            {
                id: 'watch_transformation',
                emoji: '✨',
                text: 'Titta på förvandlingen',
                nextScene: 'level7_transformation'
            }
        ]
    },

    'level7_transformation': {
        id: 'level7_transformation',
        level: 7,
        emoji: '✨',
        text: `Mörkret föll av som en trasig mantel!

Kvar stod en gestalt av rent ljus – Ljusstrimma, som han en gång varit. Han såg ung och osäker ut, som en vilsen pojke.

"Jag... vad har jag gjort?" Hans röst var full av sorg. "Alla dessa år... jag skadade så många..."

Tårar av ljus rann nerför hans kinder.

"Det är okej," sa {NAMN} mjukt. "Vi kan inte ändra det förflutna. Men vi kan välja vad vi gör NU."

Ljusstrimma tittade på {NAMN} med stora ögon.

"Du... förlåter mig?"`,
        isQuiz: true,
        quizHint: 'Vad har du lärt dig om kärlek och förlåtelse?',
        choices: [
            {
                id: 'forgive_him',
                emoji: '💖',
                text: 'Ja. Alla förtjänar en andra chans.',
                nextScene: 'level7_sixth_star_freed',
                isCorrect: true
            },
            {
                id: 'cant_forgive',
                emoji: '😤',
                text: 'Nej, det är för svårt...',
                nextScene: 'level7_learning_forgiveness'
            }
        ]
    },

    'level7_learning_forgiveness': {
        id: 'level7_learning_forgiveness',
        level: 7,
        emoji: '💭',
        text: `{NAMN} tvekade. Mörkling hade gjort så mycket ont...

Glitterhov steg fram.

"Förlåtelse är svårt," sa hon mjukt. "Men det är inte för den andra personens skull. Det är för DIN skull. Att hålla kvar ilska gör bara ont inuti oss."

Mjau-rina nickade. "Förlåtelse betyder inte att glömma. Det betyder att välja att gå vidare."

{NAMN} tänkte på alla gånger hen själv gjort fel och fått en ny chans.

"Du har rätt," viskade {NAMN}.`,
        choices: [
            {
                id: 'give_forgiveness',
                emoji: '💕',
                text: 'Ja, jag förlåter dig.',
                nextScene: 'level7_sixth_star_freed',
                isCorrect: true
            }
        ]
    },

    'level7_sixth_star_freed': {
        id: 'level7_sixth_star_freed',
        level: 7,
        emoji: '🌟',
        text: `"Ja," sa {NAMN}. "Jag förlåter dig, Ljusstrimma."

Ljusstrimma föll på knä och grät öppet.

"Tack... tack..."

Från hans hjärta steg den sjätte stjärnan – den som han gömt så länge. Den var bländande vit, som ett löfte om nya början.

Stjärnan svävade till {NAMN} och anslöt sig till de andra i halsbandet.

FLASH!

SEX av sju stjärnor!

Ljusstrimma reste sig, fortfarande osäker men med hopp i ögonen.

"Kan jag... kan jag hjälpa er avsluta det här?"`,
        choices: [
            {
                id: 'accept_his_help',
                emoji: '🤝',
                text: 'Välkomna hans hjälp',
                nextScene: 'level7_returning_upstairs'
            }
        ]
    },

    'level7_returning_upstairs': {
        id: 'level7_returning_upstairs',
        level: 7,
        emoji: '🚶',
        text: `Tillsammans gick de uppför trappan – {NAMN}, Glitterhov, alla vännerna, och nu även Ljusstrimma.

Drottning Stella väntade överst. Hennes ögon vidgades när hon såg Ljusstrimma.

"Kan det vara...?"

"Ja," sa {NAMN}. "Han har kommit tillbaka till ljuset."

Drottningen gick fram och lade sina händer på Ljusstrimmas axlar.

"Välkommen hem, gamle vän," viskade hon med tårar i ögonen. "Vi har saknat dig."

Ljusstrimma grät igen, men den här gången av glädje.`,
        choices: [
            {
                id: 'final_ceremony',
                emoji: '👑',
                text: 'Gå till ceremonin',
                nextScene: 'level7_ceremony_start'
            }
        ]
    },

    'level7_ceremony_start': {
        id: 'level7_ceremony_start',
        level: 7,
        emoji: '🏛️',
        text: `Drottning Stella ledde alla till tronrummet.

Ovanför dem svävade Hjärtstjärnan – den sjunde och sista stjärnan.

"Sex stjärnor har du samlat, {NAMN}," sa Drottningen. "Den sjunde kan bara vakna genom en speciell handling."

Hon pekade på fontänen av stjärnljus i rummets mitt.

"Ställ dig vid fontänen. Och säg högt vad du lärt dig på denna resa. Vad bär du med dig?"`,
        choices: [
            {
                id: 'approach_fountain',
                emoji: '⛲',
                text: 'Gå till fontänen',
                nextScene: 'level7_final_question'
            }
        ]
    },

    'level7_final_question': {
        id: 'level7_final_question',
        level: 7,
        emoji: '⛲',
        text: `{NAMN} ställde sig vid fontänen. Stjärnljuset badade över hen.

Alla vänner stod runt omkring – Glitterhov, Silvermåne, Mjau-rina, Frostnäva, Klubben, Visdom, Kvitter, Ljusstrimma, och Drottning Stella.

"Säg det, {NAMN}," uppmanade Drottningen. "Vad har du lärt dig? Vad är den viktigaste sanningen du bär med dig?"`,
        isQuiz: true,
        quizHint: 'Tänk på ALLT du upplevt...',
        choices: [
            {
                id: 'answer_love_friendship',
                emoji: '💖',
                text: 'Kärlek och vänskap är den starkaste magin av alla!',
                nextScene: 'level7_star_awakens',
                isCorrect: true
            },
            {
                id: 'answer_being_brave',
                emoji: '💪',
                text: 'Att vara modig är det viktigaste!',
                nextScene: 'level7_almost_correct'
            },
            {
                id: 'answer_never_give_up',
                emoji: '🔥',
                text: 'Att aldrig ge upp!',
                nextScene: 'level7_almost_correct'
            }
        ]
    },

    'level7_almost_correct': {
        id: 'level7_almost_correct',
        level: 7,
        emoji: '💭',
        text: `Fontänen glödde, men Hjärtstjärnan förblev stilla.

"Bra svar," sa Drottningen mjukt. "Men tänk djupare. Mod är viktigt. Uthållighet är viktigt. Men VAD gav dig modet? Vad gav dig styrkan att aldrig ge upp?"

{NAMN} tittade runt på alla vänner. Glitterhov som följt hen från början. Silvermåne som blivit glad igen. Mjau-rina med sina visa ögon. Frostnäva som dansat. Klubben som alltid var glad. Ljusstrimma som just fått en ny chans.

Svaret var så uppenbart.`,
        isQuiz: true,
        choices: [
            {
                id: 'realize_answer',
                emoji: '💕',
                text: 'Kärleken från mina vänner! Det är kärleken!',
                nextScene: 'level7_star_awakens',
                isCorrect: true
            }
        ]
    },

    'level7_star_awakens': {
        id: 'level7_star_awakens',
        level: 7,
        emoji: '🌟',
        text: `"KÄRLEK OCH VÄNSKAP ÄR DEN STARKASTE MAGIN AV ALLA!" ropade {NAMN}.

Fontänen EXPLODERADE i ljus!

Hjärtstjärnan högst upp började snurra – snabbare och snabbare! Den sköt ner mot {NAMN} i en stråle av rent, varmt ljus!

{NAMN} kände ingen rädsla. Bara kärlek. Bara glädje.

Stjärnan stannade framför {NAMN}s hjärta och... smälte in i halsbandet.

ALLA SJU STJÄRNORNA VAR SAMLADE!

En våg av magi exploderade ut från {NAMN} – ut genom palatset, ut över hela Stjärnriket!`,
        choices: [
            {
                id: 'see_magic_wave',
                emoji: '🌊',
                text: 'Se magin sprida sig!',
                nextScene: 'level7_magic_restoration'
            }
        ]
    },

    'level7_magic_restoration': {
        id: 'level7_magic_restoration',
        level: 7,
        emoji: '🌈',
        text: `Genom fönstren kunde de se hur magivågen färdades.

Överallt den passerade tändes ljus. Blommor blommade. Mörkret försvann. Himlen fylldes av regnbågar och stjärnor.

"Det fungerar!" jublade Kvitter.

"Stjärnriket är räddat!" grät Silvermåne av glädje.

"ALL magi kommer tillbaka!" sa Mjau-rina med stora ögon.

{NAMN} kände hur energin flödade genom sig. Det var det mest fantastiska hen någonsin upplevt.

Drottning Stella gick fram med tårar av glädje.`,
        choices: [
            {
                id: 'coronation',
                emoji: '👑',
                text: 'Lyssna på Drottningen',
                nextScene: 'level7_coronation'
            }
        ]
    },

    'level7_coronation': {
        id: 'level7_coronation',
        level: 7,
        emoji: '👑',
        text: `"Knäböj, {NAMN}," sa Drottning Stella högtidligt.

{NAMN} knäböjde.

Drottningen tog fram en krona – en liten, vacker krona gjord av de sju stjärnornas ljus, sammanlänkade med trådar av ren magi.

"Från och med denna dag," tillkännagav hon, "utnämns {NAMN} till Stjärnriddare av Stjärnriket – Hoppets Bärare, Vänskapens Champion, och Kärlekens Försvarare!"

Hon placerade kronan på {NAMN}s huvud.

Alla jublade! Konfetti regnade! Musik spelade!`,
        choices: [
            {
                id: 'celebrate_victory',
                emoji: '🎉',
                text: 'Fira segern!',
                nextScene: 'level7_celebration'
            }
        ]
    },

    'level7_celebration': {
        id: 'level7_celebration',
        level: 7,
        emoji: '🎉',
        text: `Det blev den bästa festen någonsin!

Alla dansade och sjöng. Ljusstrimma, nu helt återställd, lyste som den vackraste stjärnan igen. Klubben jagade sin svans av ren glädje. Frostnäva gjorde isprydnader som flög genom luften.

{NAMN} kramade varje vän.

"Jag kommer sakna er så mycket," sa {NAMN} med tårar i ögonen.

"Men vi kommer alltid finnas i ditt hjärta," sa Glitterhov mjukt. "Och när du behöver oss, behöver du bara titta på stjärnorna. Vi finns där."`,
        choices: [
            {
                id: 'say_goodbye',
                emoji: '👋',
                text: 'Säga farväl',
                nextScene: 'level7_farewell'
            }
        ]
    },

    'level7_farewell': {
        id: 'level7_farewell',
        level: 7,
        emoji: '👋',
        text: `"Det är dags för dig att åka hem, {NAMN}," sa Drottning Stella. "Din familj väntar."

{NAMN} nickade. Hen saknade redan hem.

"Men kom ihåg," sa Drottningen, "du är alltid välkommen tillbaka. Stjärnriket är nu också DITT hem."

Glitterhov sänkte sig för en sista kram.

"Tack för allt, {NAMN}. Du har förändrat allt. Du har förändrat MIG."

"Och du mig," viskade {NAMN} tillbaka.

En regnbåge bildades framför dem – vägen hem.`,
        choices: [
            {
                id: 'go_home',
                emoji: '🏠',
                text: 'Gå hem',
                nextScene: 'level7_ending'
            }
        ]
    },

    'level7_ending': {
        id: 'level7_ending',
        level: 7,
        emoji: '🌟',
        text: `{NAMN} gick över regnbågen.

I ett ögonblick av ljus och värme var hen tillbaka i sin trädgård. Solen sken. Fåglar sjöng. Allt var precis som förut – men ändå helt annorlunda.

{NAMN} tittade ner på halsbandet. De sju stjärnorna glödde fortfarande svagt.

"Det var inte en dröm," viskade hen.

Rödhaken – Kvitter i förklädnad – satt på fönsterkarmen och blinkade.

"Det var bara början," kvittrade han. "Fler äventyr väntar, Stjärnriddare!"

{NAMN} log och gick in för att äta frukost.

Men när hen tittade upp på himlen den natten, kunde hen svära att stjärnorna blinkade lite extra till henne.

✨ SLUT ✨

Eller kanske... bara början på nya äventyr?`,
        isStar: true,
        starMessage: 'DU KLARADE HELA SPELET! Du är en SANN STJÄRNRIDDARE! Alla SJU stjärnor lyser nu i ditt hjärta för alltid!',
        isEnding: true
    }
};
