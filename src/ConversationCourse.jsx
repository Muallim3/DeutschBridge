import React, { useEffect, useMemo, useRef, useState } from 'react';
/*
  DeutschBridge Conversation Course
  140 conversations across CEFR A1-C2.
  Each conversation includes:
  - German dialogue
  - English translation
  - Vocabulary and pronunciation
  - Listening comprehension
  - Speaking practice
*/

const makeConversation = (
  id,
  level,
  title,
  situation,
  lines,
  vocabulary,
  question,
  options,
  answer,
  speaking
) => ({
  id,
  level,
  title,
  situation,
  subtitle: situation,
  lines: lines.map((line, index) => ({
    speaker: line[0],
    german: line[1],
    english: line[2],
    id: `${id}-${index + 1}`,
  })),
  vocabulary: vocabulary.map((word) => ({
    german: word[0],
    english: word[1],
    pronunciation: word[2],
  })),
  question,
  options,
  answer,
  speaking,
});

const conversationData = [

  // =====================================================
  // A1 — BEGINNER (20 CONVERSATIONS)
  // =====================================================

  makeConversation(
    'a1-01', 'A1', 'Greetings and Introductions',
    'Meeting someone for the first time.',
    [
      ['Anna', 'Hallo! Guten Morgen.', 'Hello! Good morning.'],
      ['David', 'Guten Morgen! Wie heißt du?', 'Good morning! What is your name?'],
      ['Anna', 'Ich heiße Anna. Und du?', 'My name is Anna. And you?'],
      ['David', 'Ich heiße David. Freut mich.', 'My name is David. Nice to meet you.'],
      ['Anna', 'Freut mich auch. Wie geht es dir?', 'Nice to meet you too. How are you?'],
      ['David', 'Danke, gut. Und dir?', 'Thank you, fine. And you?'],
      ['Anna', 'Mir geht es auch gut.', 'I am fine too.'],
    ],
    [
      ['Hallo', 'Hello', 'HAH-loh'],
      ['Guten Morgen', 'Good morning', 'GOO-ten MOR-gen'],
      ['heißen', 'to be called', 'HIGH-sen'],
      ['Freut mich', 'Nice to meet you', 'FROYT mish'],
      ['Wie geht es dir?', 'How are you?', 'vee gayt es deer'],
    ],
    'Wie heißt der Mann?',
    ['Anna', 'David', 'Michael', 'Peter'],
    1,
    'Introduce yourself in German. Say your name and ask another person how they are.'
  ),

  makeConversation(
    'a1-02', 'A1', 'Meeting New People',
    'Introducing yourself at a social gathering.',
    [
      ['Lisa', 'Hallo! Bist du neu hier?', 'Hello! Are you new here?'],
      ['Tom', 'Ja, ich bin heute zum ersten Mal hier.', 'Yes, I am here for the first time today.'],
      ['Lisa', 'Ich bin Lisa. Woher kommst du?', 'I am Lisa. Where are you from?'],
      ['Tom', 'Ich komme aus Ghana. Und du?', 'I come from Ghana. And you?'],
      ['Lisa', 'Ich komme aus Deutschland.', 'I come from Germany.'],
      ['Tom', 'Wohnst du hier in der Stadt?', 'Do you live here in the city?'],
      ['Lisa', 'Ja, ich wohne ganz in der Nähe.', 'Yes, I live quite nearby.'],
    ],
    [
      ['neu', 'new', 'noy'],
      ['zum ersten Mal', 'for the first time', 'tsum AIR-sten mahl'],
      ['woher', 'from where', 'voh-HAIR'],
      ['kommen aus', 'to come from', 'KOM-en ows'],
      ['in der Nähe', 'nearby', 'in dair NAY-heh'],
    ],
    'Woher kommt Tom?',
    ['Deutschland', 'Ghana', 'Österreich', 'Malta'],
    1,
    'Imagine meeting someone at an event. Introduce yourself and ask where the other person comes from.'
  ),

  makeConversation(
    'a1-03', 'A1', 'Family and Relationships',
    'Talking about your family.',
    [
      ['Mark', 'Hast du Geschwister?', 'Do you have siblings?'],
      ['Sara', 'Ja, ich habe einen Bruder und eine Schwester.', 'Yes, I have one brother and one sister.'],
      ['Mark', 'Wie alt sind sie?', 'How old are they?'],
      ['Sara', 'Mein Bruder ist zwanzig und meine Schwester ist sechzehn.', 'My brother is twenty and my sister is sixteen.'],
      ['Mark', 'Wohnst du mit deiner Familie?', 'Do you live with your family?'],
      ['Sara', 'Nein, ich wohne allein. Meine Familie lebt in Ghana.', 'No, I live alone. My family lives in Ghana.'],
      ['Mark', 'Besuchst du sie oft?', 'Do you visit them often?'],
      ['Sara', 'Ja, wenn ich Urlaub habe.', 'Yes, when I have holidays.'],
    ],
    [
      ['die Familie', 'family', 'dee fah-MEE-lee-eh'],
      ['der Bruder', 'brother', 'dair BROO-dair'],
      ['die Schwester', 'sister', 'dee SHVES-tair'],
      ['die Geschwister', 'siblings', 'dee geh-SHVIS-tair'],
      ['allein', 'alone', 'ah-LINE'],
    ],
    'Wie viele Geschwister hat Sara?',
    ['Ein Geschwister', 'Zwei Geschwister', 'Drei Geschwister', 'Keine Geschwister'],
    1,
    'Talk about your family. Mention your parents, siblings and where they live.'
  ),

  makeConversation(
    'a1-04', 'A1', 'Daily Routines',
    'Describing a normal working day.',
    [
      ['Paul', 'Wann stehst du normalerweise auf?', 'When do you normally get up?'],
      ['Maria', 'Ich stehe um sechs Uhr auf.', 'I get up at six o’clock.'],
      ['Paul', 'Was machst du am Morgen?', 'What do you do in the morning?'],
      ['Maria', 'Ich dusche, frühstücke und fahre zur Arbeit.', 'I shower, have breakfast and go to work.'],
      ['Paul', 'Wann beginnt deine Arbeit?', 'When does your work begin?'],
      ['Maria', 'Um acht Uhr. Ich arbeite bis fünf Uhr.', 'At eight o’clock. I work until five.'],
      ['Paul', 'Und was machst du am Abend?', 'And what do you do in the evening?'],
      ['Maria', 'Ich koche und sehe manchmal fern.', 'I cook and sometimes watch television.'],
    ],
    [
      ['aufstehen', 'to get up', 'OWF-shtay-en'],
      ['frühstücken', 'to have breakfast', 'FROO-shtook-en'],
      ['die Arbeit', 'work', 'dee AR-bite'],
      ['beginnen', 'to begin', 'beh-GIN-en'],
      ['fernsehen', 'to watch television', 'FAIRN-zay-en'],
    ],
    'Wann steht Maria auf?',
    ['Um fünf Uhr', 'Um sechs Uhr', 'Um sieben Uhr', 'Um acht Uhr'],
    1,
    'Describe your daily routine. Include when you wake up, eat, work or study, and go to bed.'
  ),

  makeConversation(
    'a1-05', 'A1', 'Food, Drinks and Restaurants',
    'Ordering food in a restaurant.',
    [
      ['Kellner', 'Guten Abend! Was möchten Sie bestellen?', 'Good evening! What would you like to order?'],
      ['Mia', 'Ich möchte eine Suppe und einen Salat.', 'I would like a soup and a salad.'],
      ['Kellner', 'Möchten Sie auch etwas trinken?', 'Would you also like something to drink?'],
      ['Mia', 'Ja, bitte. Ein Glas Wasser.', 'Yes, please. A glass of water.'],
      ['Kellner', 'Möchten Sie noch etwas?', 'Would you like anything else?'],
      ['Mia', 'Nein, danke. Das ist alles.', 'No, thank you. That is everything.'],
      ['Kellner', 'Sehr gern. Das Essen kommt gleich.', 'Certainly. The food will arrive shortly.'],
    ],
    [
      ['bestellen', 'to order', 'beh-SHTEL-en'],
      ['die Suppe', 'soup', 'dee ZOOP-eh'],
      ['der Salat', 'salad', 'dair zah-LAHT'],
      ['das Glas', 'glass', 'dahs glahs'],
      ['das Wasser', 'water', 'dahs VAH-sair'],
    ],
    'Was bestellt Mia zu trinken?',
    ['Kaffee', 'Tee', 'Wasser', 'Saft'],
    2,
    'Role-play ordering a meal. Ask for food, choose a drink and politely thank the waiter.'
  ),

  makeConversation(
    'a1-06', 'A1', 'Shopping and Supermarkets',
    'Buying groceries at a supermarket.',
    [
      ['Kunde', 'Entschuldigung, wo finde ich die Milch?', 'Excuse me, where can I find the milk?'],
      ['Mitarbeiterin', 'Die Milch ist im Kühlschrank dort hinten.', 'The milk is in the refrigerator at the back.'],
      ['Kunde', 'Danke. Wie viel kostet sie?', 'Thank you. How much does it cost?'],
      ['Mitarbeiterin', 'Ein Liter kostet einen Euro zwanzig.', 'One litre costs one euro twenty.'],
      ['Kunde', 'Gut. Ich nehme zwei Liter.', 'Good. I will take two litres.'],
      ['Mitarbeiterin', 'Brauchen Sie noch etwas?', 'Do you need anything else?'],
      ['Kunde', 'Ja, bitte. Wo sind die Äpfel?', 'Yes, please. Where are the apples?'],
      ['Mitarbeiterin', 'Neben den Bananen.', 'Next to the bananas.'],
    ],
    [
      ['die Milch', 'milk', 'dee milkh'],
      ['der Kühlschrank', 'refrigerator', 'dair KOOL-shrank'],
      ['kosten', 'to cost', 'KOS-ten'],
      ['nehmen', 'to take', 'NAY-men'],
      ['neben', 'next to', 'NAY-ben'],
    ],
    'Wo findet der Kunde die Milch?',
    ['Bei den Äpfeln', 'Im Kühlschrank', 'Neben der Kasse', 'Bei den Bananen'],
    1,
    'Practise asking where products are in a supermarket and asking how much they cost.'
  ),

  makeConversation(
    'a1-07', 'A1', 'Directions and Transportation',
    'Asking how to get to the train station.',
    [
      ['Tourist', 'Entschuldigung, wo ist der Bahnhof?', 'Excuse me, where is the train station?'],
      ['Passant', 'Gehen Sie geradeaus und dann nach links.', 'Go straight ahead and then turn left.'],
      ['Tourist', 'Ist der Bahnhof weit weg?', 'Is the train station far away?'],
      ['Passant', 'Nein, er ist nur fünf Minuten zu Fuß.', 'No, it is only five minutes on foot.'],
      ['Tourist', 'Kann ich auch den Bus nehmen?', 'Can I also take the bus?'],
      ['Passant', 'Ja, die Linie drei fährt zum Bahnhof.', 'Yes, line three goes to the train station.'],
      ['Tourist', 'Vielen Dank für Ihre Hilfe.', 'Thank you very much for your help.'],
      ['Passant', 'Gern geschehen!', 'You are welcome!'],
    ],
    [
      ['der Bahnhof', 'train station', 'dair BAHN-hohf'],
      ['geradeaus', 'straight ahead', 'geh-RAH-deh-ows'],
      ['nach links', 'to the left', 'nahkh links'],
      ['zu Fuß', 'on foot', 'tsoo foos'],
      ['die Linie', 'the line', 'dee LEE-nee-eh'],
    ],
    'Wie lange dauert der Weg zum Bahnhof zu Fuß?',
    ['Zwei Minuten', 'Fünf Minuten', 'Zehn Minuten', 'Zwanzig Minuten'],
    1,
    'Ask someone for directions to a station, supermarket or bus stop.'
  ),

  makeConversation(
    'a1-08', 'A1', 'Work and Occupations',
    'Talking about jobs and workplaces.',
    [
      ['Nina', 'Was bist du von Beruf?', 'What do you do for a living?'],
      ['Alex', 'Ich bin Krankenpfleger. Und du?', 'I am a nurse. And you?'],
      ['Nina', 'Ich bin Lehrerin.', 'I am a teacher.'],
      ['Alex', 'Wo arbeitest du?', 'Where do you work?'],
      ['Nina', 'Ich arbeite in einer Schule.', 'I work in a school.'],
      ['Alex', 'Gefällt dir deine Arbeit?', 'Do you like your job?'],
      ['Nina', 'Ja, sehr. Ich arbeite gern mit Kindern.', 'Yes, very much. I enjoy working with children.'],
    ],
    [
      ['der Beruf', 'occupation', 'dair beh-ROOF'],
      ['der Krankenpfleger', 'male nurse', 'dair KRANK-en-pfleg-air'],
      ['die Lehrerin', 'female teacher', 'dee LAY-reh-rin'],
      ['die Schule', 'school', 'dee SHOO-leh'],
      ['gefallen', 'to please / to like', 'geh-FAL-en'],
    ],
    'Wo arbeitet Nina?',
    ['In einem Krankenhaus', 'In einer Schule', 'In einem Büro', 'In einem Geschäft'],
    1,
    'Explain your occupation or the job you would like to do in the future.'
  ),

  makeConversation(
    'a1-09', 'A1', 'Home and Accommodation',
    'Describing your home and rooms.',
    [
      ['Ben', 'Wohnst du in einer Wohnung oder in einem Haus?', 'Do you live in an apartment or a house?'],
      ['Eva', 'Ich wohne in einer kleinen Wohnung.', 'I live in a small apartment.'],
      ['Ben', 'Wie viele Zimmer hat sie?', 'How many rooms does it have?'],
      ['Eva', 'Sie hat zwei Schlafzimmer, ein Wohnzimmer und eine Küche.', 'It has two bedrooms, a living room and a kitchen.'],
      ['Ben', 'Hast du einen Balkon?', 'Do you have a balcony?'],
      ['Eva', 'Ja, und ich habe auch einen kleinen Garten.', 'Yes, and I also have a small garden.'],
      ['Ben', 'Das klingt sehr schön!', 'That sounds very nice!'],
    ],
    [
      ['die Wohnung', 'apartment', 'dee VOH-noong'],
      ['das Haus', 'house', 'dahs hows'],
      ['das Schlafzimmer', 'bedroom', 'dahs SHLAHF-tsim-air'],
      ['das Wohnzimmer', 'living room', 'dahs VOHN-tsim-air'],
      ['der Balkon', 'balcony', 'dair bal-KOHN'],
    ],
    'Was hat Eva neben den Zimmern?',
    ['Eine Garage', 'Einen Balkon und einen Garten', 'Einen Swimmingpool', 'Eine Terrasse'],
    1,
    'Describe your home. Talk about the rooms, furniture and what you like about it.'
  ),

  makeConversation(
    'a1-10', 'A1', 'Making Appointments',
    'Arranging an appointment with a colleague.',
    [
      ['Jonas', 'Hast du morgen Zeit?', 'Do you have time tomorrow?'],
      ['Lea', 'Ja, am Nachmittag. Warum?', 'Yes, in the afternoon. Why?'],
      ['Jonas', 'Möchtest du mit mir Kaffee trinken?', 'Would you like to have coffee with me?'],
      ['Lea', 'Gerne! Um wie viel Uhr?', 'Gladly! At what time?'],
      ['Jonas', 'Um drei Uhr?', 'At three o’clock?'],
      ['Lea', 'Das passt mir gut.', 'That works well for me.'],
      ['Jonas', 'Dann treffen wir uns im Café am Bahnhof.', 'Then we will meet at the café near the station.'],
      ['Lea', 'Abgemacht! Bis morgen.', 'Agreed! See you tomorrow.'],
    ],
    [
      ['morgen', 'tomorrow', 'MOR-gen'],
      ['Zeit haben', 'to have time', 'tsite HAH-ben'],
      ['gerne', 'gladly', 'GAIR-neh'],
      ['passen', 'to suit / to work', 'PAS-en'],
      ['sich treffen', 'to meet', 'zikh TREF-en'],
    ],
    'Um wie viel Uhr wollen sie sich treffen?',
    ['Um zwei Uhr', 'Um drei Uhr', 'Um vier Uhr', 'Um fünf Uhr'],
    1,
    'Arrange a meeting with a friend. Suggest a time and place and confirm the appointment.'
  ),

  makeConversation(
    'a1-11', 'A1', 'Health and Visiting a Doctor',
    'Describing simple symptoms at a medical appointment.',
    [
      ['Arzt', 'Guten Tag. Was fehlt Ihnen?', 'Good day. What is wrong with you?'],
      ['Patient', 'Ich habe Kopfschmerzen und Husten.', 'I have a headache and a cough.'],
      ['Arzt', 'Haben Sie auch Fieber?', 'Do you also have a fever?'],
      ['Patient', 'Ja, ein bisschen.', 'Yes, a little.'],
      ['Arzt', 'Seit wann haben Sie diese Beschwerden?', 'Since when have you had these symptoms?'],
      ['Patient', 'Seit gestern Abend.', 'Since yesterday evening.'],
      ['Arzt', 'Sie sollten sich ausruhen und viel Wasser trinken.', 'You should rest and drink plenty of water.'],
    ],
    [
      ['der Arzt', 'doctor', 'dair artst'],
      ['Kopfschmerzen', 'headache', 'KOPF-shmair-tsen'],
      ['der Husten', 'cough', 'dair HOOS-ten'],
      ['das Fieber', 'fever', 'dahs FEE-ber'],
      ['sich ausruhen', 'to rest', 'zikh OWS-roo-en'],
    ],
    'Seit wann ist der Patient krank?',
    ['Seit einer Woche', 'Seit gestern Abend', 'Seit heute Morgen', 'Seit zwei Tagen'],
    1,
    'Practise telling a doctor how you feel and describing two or three simple symptoms.'
  ),

  makeConversation(
    'a1-12', 'A1', 'Weather and Seasons',
    'Talking about the weather and seasons.',
    [
      ['Lena', 'Wie ist das Wetter heute?', 'What is the weather like today?'],
      ['Max', 'Es ist sonnig, aber ziemlich kalt.', 'It is sunny, but quite cold.'],
      ['Lena', 'Regnet es später?', 'Will it rain later?'],
      ['Max', 'Nein, laut Wetterbericht bleibt es trocken.', 'No, according to the weather report it will stay dry.'],
      ['Lena', 'Welche Jahreszeit magst du am liebsten?', 'Which season do you like best?'],
      ['Max', 'Ich mag den Sommer. Es ist warm und die Tage sind lang.', 'I like summer. It is warm and the days are long.'],
      ['Lena', 'Ich mag den Frühling.', 'I like spring.'],
    ],
    [
      ['das Wetter', 'weather', 'dahs VET-er'],
      ['sonnig', 'sunny', 'ZON-ikh'],
      ['kalt', 'cold', 'kalt'],
      ['trocken', 'dry', 'TROK-en'],
      ['die Jahreszeit', 'season', 'YAH-res-tsite'],
    ],
    'Welche Jahreszeit mag Max?',
    ['Den Winter', 'Den Herbst', 'Den Sommer', 'Den Frühling'],
    2,
    'Describe today’s weather and say which season you like most.'
  ),

  makeConversation(
    'a1-13', 'A1', 'Hobbies and Free Time',
    'Talking about activities in your free time.',
    [
      ['Tim', 'Was machst du gern in deiner Freizeit?', 'What do you like doing in your free time?'],
      ['Julia', 'Ich lese gern Bücher und höre Musik.', 'I like reading books and listening to music.'],
      ['Tim', 'Treibst du auch Sport?', 'Do you also play sports?'],
      ['Julia', 'Ja, ich gehe zweimal pro Woche schwimmen.', 'Yes, I go swimming twice a week.'],
      ['Tim', 'Spielst du ein Instrument?', 'Do you play an instrument?'],
      ['Julia', 'Ja, ich spiele ein bisschen Klavier.', 'Yes, I play a little piano.'],
      ['Tim', 'Das ist interessant!', 'That is interesting!'],
    ],
    [
      ['die Freizeit', 'free time', 'dee FRY-tsite'],
      ['lesen', 'to read', 'LAY-zen'],
      ['Musik hören', 'to listen to music', 'moo-ZEEK HUR-en'],
      ['schwimmen', 'to swim', 'SHVIM-en'],
      ['das Klavier', 'piano', 'dahs klah-VEE-er'],
    ],
    'Wie oft geht Julia schwimmen?',
    ['Jeden Tag', 'Einmal pro Woche', 'Zweimal pro Woche', 'Dreimal pro Woche'],
    2,
    'Talk about your hobbies and explain what you enjoy doing at weekends.'
  ),

  makeConversation(
    'a1-14', 'A1', 'Telephone Conversations',
    'Making a simple telephone call.',
    [
      ['Mutter', 'Hallo, hier spricht Maria. Ist Peter da?', 'Hello, this is Maria speaking. Is Peter there?'],
      ['Peter', 'Hallo Maria! Ja, ich bin am Telefon.', 'Hello Maria! Yes, I am on the phone.'],
      ['Mutter', 'Wie geht es dir?', 'How are you?'],
      ['Peter', 'Gut, danke. Ich bin gerade zu Hause.', 'Fine, thank you. I am at home right now.'],
      ['Mutter', 'Kannst du mich heute Abend besuchen?', 'Can you visit me this evening?'],
      ['Peter', 'Ja, natürlich. Um sieben Uhr?', 'Yes, of course. At seven o’clock?'],
      ['Mutter', 'Das ist wunderbar. Bis später!', 'That is wonderful. See you later!'],
      ['Peter', 'Bis später!', 'See you later!'],
    ],
    [
      ['sprechen', 'to speak', 'SHPREKH-en'],
      ['am Telefon', 'on the phone', 'ahm teh-leh-FOHN'],
      ['gerade', 'right now', 'geh-RAH-deh'],
      ['besuchen', 'to visit', 'beh-ZOO-khen'],
      ['natürlich', 'of course', 'nah-TOOR-likh'],
    ],
    'Wann möchte Maria besucht werden?',
    ['Am Morgen', 'Am Nachmittag', 'Am Abend', 'In der Nacht'],
    2,
    'Practise answering a phone call, introducing yourself and arranging a visit.'
  ),

  makeConversation(
    'a1-15', 'A1', 'Travel and Holidays',
    'Discussing holiday plans.',
    [
      ['Sophie', 'Wohin fährst du im Urlaub?', 'Where are you going on holiday?'],
      ['Daniel', 'Ich fahre nächste Woche nach Italien.', 'I am going to Italy next week.'],
      ['Sophie', 'Wie lange bleibst du dort?', 'How long are you staying there?'],
      ['Daniel', 'Eine Woche.', 'One week.'],
      ['Sophie', 'Fährst du mit dem Zug?', 'Are you travelling by train?'],
      ['Daniel', 'Nein, ich fliege mit dem Flugzeug.', 'No, I am flying by plane.'],
      ['Sophie', 'Viel Spaß! Ich wünsche dir einen schönen Urlaub.', 'Have fun! I wish you a lovely holiday.'],
    ],
    [
      ['der Urlaub', 'holiday', 'dair OOR-lowp'],
      ['nächste Woche', 'next week', 'NEKH-steh VOKH-eh'],
      ['bleiben', 'to stay', 'BLY-ben'],
      ['der Zug', 'train', 'dair tsook'],
      ['das Flugzeug', 'airplane', 'dahs FLOOG-tsoyk'],
    ],
    'Wie reist Daniel nach Italien?',
    ['Mit dem Zug', 'Mit dem Bus', 'Mit dem Flugzeug', 'Mit dem Auto'],
    2,
    'Describe your next holiday. Say where you are going, how you will travel and how long you will stay.'
  ),

  makeConversation(
    'a1-16', 'A1', 'Asking for Help',
    'Asking someone for assistance in a public place.',
    [
      ['Mann', 'Entschuldigung, können Sie mir helfen?', 'Excuse me, can you help me?'],
      ['Frau', 'Ja, natürlich. Was brauchen Sie?', 'Yes, of course. What do you need?'],
      ['Mann', 'Ich suche die Post.', 'I am looking for the post office.'],
      ['Frau', 'Die Post ist neben der Bank.', 'The post office is next to the bank.'],
      ['Mann', 'Ist es weit von hier?', 'Is it far from here?'],
      ['Frau', 'Nein, nur zwei Straßen weiter.', 'No, just two streets further.'],
      ['Mann', 'Vielen Dank für Ihre Hilfe.', 'Thank you very much for your help.'],
      ['Frau', 'Gern geschehen.', 'You are welcome.'],
    ],
    [
      ['helfen', 'to help', 'HEL-fen'],
      ['brauchen', 'to need', 'BROW-khen'],
      ['suchen', 'to look for', 'ZOO-khen'],
      ['die Post', 'post office', 'dee pohst'],
      ['die Bank', 'bank', 'dee bahnk'],
    ],
    'Wo ist die Post?',
    ['Neben dem Bahnhof', 'Neben der Bank', 'Neben dem Hotel', 'Neben dem Supermarkt'],
    1,
    'Ask someone for help finding a place. Thank them politely.'
  ),

  makeConversation(
    'a1-17', 'A1', 'At School and in the Classroom',
    'Talking to a teacher during a lesson.',
    [
      ['Schüler', 'Entschuldigung, ich habe eine Frage.', 'Excuse me, I have a question.'],
      ['Lehrerin', 'Ja, bitte. Was möchtest du wissen?', 'Yes, please. What would you like to know?'],
      ['Schüler', 'Wie sagt man „book“ auf Deutsch?', 'How do you say “book” in German?'],
      ['Lehrerin', 'Man sagt „das Buch“.', 'You say “das Buch”.'],
      ['Schüler', 'Wie schreibt man das?', 'How do you spell that?'],
      ['Lehrerin', 'B-U-C-H.', 'B-U-C-H.'],
      ['Schüler', 'Vielen Dank!', 'Thank you very much!'],
      ['Lehrerin', 'Gern geschehen.', 'You are welcome.'],
    ],
    [
      ['der Schüler', 'student / pupil', 'dair SHOO-ler'],
      ['die Lehrerin', 'female teacher', 'dee LAY-reh-rin'],
      ['die Frage', 'question', 'dee FRAH-geh'],
      ['das Buch', 'book', 'dahs bookh'],
      ['schreiben', 'to write / spell', 'SHRY-ben'],
    ],
    'Wie sagt man „book“ auf Deutsch?',
    ['Der Stift', 'Das Buch', 'Die Schule', 'Das Heft'],
    1,
    'Ask a teacher how to say and spell a word in German.'
  ),

  makeConversation(
    'a1-18', 'A1', 'Likes and Dislikes',
    'Talking about personal preferences.',
    [
      ['Emma', 'Magst du Kaffee?', 'Do you like coffee?'],
      ['Lukas', 'Ja, ich trinke jeden Morgen Kaffee.', 'Yes, I drink coffee every morning.'],
      ['Emma', 'Magst du auch Tee?', 'Do you also like tea?'],
      ['Lukas', 'Nein, Tee mag ich nicht so gern.', 'No, I do not like tea very much.'],
      ['Emma', 'Was isst du gern?', 'What do you like eating?'],
      ['Lukas', 'Ich esse gern Reis und Fisch.', 'I like eating rice and fish.'],
      ['Emma', 'Ich esse lieber Gemüse.', 'I prefer eating vegetables.'],
    ],
    [
      ['mögen', 'to like', 'MUR-gen'],
      ['trinken', 'to drink', 'TRINK-en'],
      ['essen', 'to eat', 'ES-en'],
      ['lieber', 'preferably / rather', 'LEE-ber'],
      ['das Gemüse', 'vegetables', 'dahs geh-MOO-zeh'],
    ],
    'Was trinkt Lukas jeden Morgen?',
    ['Tee', 'Wasser', 'Kaffee', 'Saft'],
    2,
    'Talk about food and drinks you like and dislike. Use „Ich mag“ and „Ich mag nicht“.'
  ),

  makeConversation(
    'a1-19', 'A1', 'Making Plans with Friends',
    'Planning an activity for the weekend.',
    [
      ['Chris', 'Was machst du am Samstag?', 'What are you doing on Saturday?'],
      ['Nora', 'Ich habe noch keine Pläne.', 'I do not have any plans yet.'],
      ['Chris', 'Möchtest du ins Kino gehen?', 'Would you like to go to the cinema?'],
      ['Nora', 'Ja, gerne! Welchen Film sehen wir?', 'Yes, gladly! Which film shall we watch?'],
      ['Chris', 'Es gibt einen neuen Komödienfilm.', 'There is a new comedy film.'],
      ['Nora', 'Das klingt gut. Wann beginnt der Film?', 'That sounds good. When does the film start?'],
      ['Chris', 'Um sechs Uhr.', 'At six o’clock.'],
      ['Nora', 'Super! Bis Samstag.', 'Great! See you on Saturday.'],
    ],
    [
      ['der Samstag', 'Saturday', 'dair ZAHMS-tahk'],
      ['der Plan', 'plan', 'dair plahn'],
      ['ins Kino gehen', 'to go to the cinema', 'ins KEE-noh GAY-en'],
      ['der Film', 'film', 'dair film'],
      ['beginnen', 'to begin', 'beh-GIN-en'],
    ],
    'Wann beginnt der Film?',
    ['Um vier Uhr', 'Um fünf Uhr', 'Um sechs Uhr', 'Um sieben Uhr'],
    2,
    'Invite a friend to an activity. Suggest a place and time and ask if they are available.'
  ),

  makeConversation(
    'a1-20', 'A1', 'Everyday Problem-Solving',
    'Reporting a problem with a hotel room.',
    [
      ['Gast', 'Guten Abend. Ich habe ein Problem mit meinem Zimmer.', 'Good evening. I have a problem with my room.'],
      ['Rezeptionist', 'Was ist passiert?', 'What happened?'],
      ['Gast', 'Die Heizung funktioniert nicht.', 'The heating is not working.'],
      ['Rezeptionist', 'Das tut mir leid. Seit wann funktioniert sie nicht?', 'I am sorry. Since when has it not been working?'],
      ['Gast', 'Seit heute Nachmittag.', 'Since this afternoon.'],
      ['Rezeptionist', 'Ich schicke sofort jemanden zu Ihrem Zimmer.', 'I will send someone to your room immediately.'],
      ['Gast', 'Vielen Dank für Ihre Hilfe.', 'Thank you very much for your help.'],
      ['Rezeptionist', 'Sehr gern. Entschuldigen Sie bitte die Unannehmlichkeiten.', 'You are welcome. Please accept my apologies for the inconvenience.'],
    ],
    [
      ['das Problem', 'problem', 'dahs proh-BLAYM'],
      ['das Zimmer', 'room', 'dahs TSIM-air'],
      ['die Heizung', 'heating', 'dee HIGH-tsoong'],
      ['funktionieren', 'to function / work', 'foongk-tsee-oh-NEER-en'],
      ['sofort', 'immediately', 'zoh-FORT'],
    ],
    'Was funktioniert im Zimmer nicht?',
    ['Das Licht', 'Die Heizung', 'Der Fernseher', 'Die Dusche'],
    1,
    'Explain a simple problem in a hotel, shop or home and ask someone to help you.'
  ),

  // =====================================================
  // A2 — ELEMENTARY (20 CONVERSATIONS)
  // A2 conversations will continue in Part 2.
  // =====================================================
];
// =====================================================
// A2 — ELEMENTARY (20 CONVERSATIONS)
// =====================================================

const a2Conversations = [

  makeConversation(
    'a2-01', 'A2', 'Describing Your Weekend',
    'Talking about what you did last weekend.',
    [
      ['Laura', 'Was hast du am Wochenende gemacht?', 'What did you do at the weekend?'],
      ['Simon', 'Ich habe meine Freunde besucht und wir sind zusammen essen gegangen.', 'I visited my friends and we went out to eat together.'],
      ['Laura', 'Wo habt ihr gegessen?', 'Where did you eat?'],
      ['Simon', 'In einem italienischen Restaurant in der Innenstadt.', 'In an Italian restaurant in the city centre.'],
      ['Laura', 'Was hast du bestellt?', 'What did you order?'],
      ['Simon', 'Ich habe Pizza gegessen und ein Glas Saft getrunken.', 'I ate pizza and drank a glass of juice.'],
      ['Laura', 'Das klingt schön. Was habt ihr danach gemacht?', 'That sounds nice. What did you do afterwards?'],
      ['Simon', 'Wir sind noch eine Stunde durch die Stadt spaziert.', 'We walked around the city for another hour.'],
    ],
    [
      ['das Wochenende', 'weekend', 'dahs VO-khen-en-deh'],
      ['besuchen', 'to visit', 'beh-ZOO-khen'],
      ['zusammen', 'together', 'tsoo-ZAH-men'],
      ['die Innenstadt', 'city centre', 'dee IN-en-shtaht'],
      ['spazieren gehen', 'to go for a walk', 'shpah-TSEE-ren GAY-en'],
    ],
    'Was hat Simon im Restaurant gegessen?',
    ['Fisch', 'Pizza', 'Salat', 'Nudeln'],
    1,
    'Describe your last weekend using the German perfect tense. Mention where you went and what you did.'
  ),

  makeConversation(
    'a2-02', 'A2', 'At the Train Station',
    'Buying a ticket and asking about a train.',
    [
      ['Reisender', 'Guten Tag. Ich möchte eine Fahrkarte nach München kaufen.', 'Good day. I would like to buy a ticket to Munich.'],
      ['Mitarbeiter', 'Einfach oder hin und zurück?', 'One-way or return?'],
      ['Reisender', 'Hin und zurück, bitte.', 'Return, please.'],
      ['Mitarbeiter', 'Wann möchten Sie zurückfahren?', 'When would you like to return?'],
      ['Reisender', 'Am Sonntagabend.', 'On Sunday evening.'],
      ['Mitarbeiter', 'Der nächste Zug fährt um zehn Uhr fünfzehn.', 'The next train leaves at 10:15.'],
      ['Reisender', 'Muss ich umsteigen?', 'Do I have to change trains?'],
      ['Mitarbeiter', 'Nein, Sie können direkt nach München fahren.', 'No, you can travel directly to Munich.'],
      ['Reisender', 'Prima. Was kostet die Fahrkarte?', 'Great. How much is the ticket?'],
    ],
    [
      ['die Fahrkarte', 'ticket', 'dee FAHR-kar-teh'],
      ['hin und zurück', 'return trip', 'hin oont tsoo-ROOK'],
      ['zurückfahren', 'to travel back', 'tsoo-ROOK-fah-ren'],
      ['umsteigen', 'to change trains', 'OOM-shty-gen'],
      ['direkt', 'directly', 'dee-REKT'],
    ],
    'Muss der Reisende umsteigen?',
    ['Ja, zweimal', 'Ja, einmal', 'Nein, er fährt direkt', 'Das Gespräch sagt es nicht'],
    2,
    'Practise buying a return ticket. Ask about departure times, changes and prices.'
  ),

  makeConversation(
    'a2-03', 'A2', 'Looking for an Apartment',
    'Speaking to a landlord about a rental property.',
    [
      ['Mieter', 'Guten Tag. Ich rufe wegen Ihrer Wohnungsanzeige an.', 'Good day. I am calling about your apartment advertisement.'],
      ['Vermieterin', 'Guten Tag. Welche Informationen möchten Sie haben?', 'Good day. What information would you like?'],
      ['Mieter', 'Wie groß ist die Wohnung?', 'How large is the apartment?'],
      ['Vermieterin', 'Sie ist fünfundsechzig Quadratmeter groß und hat zwei Zimmer.', 'It is sixty-five square metres and has two rooms.'],
      ['Mieter', 'Wie hoch ist die monatliche Miete?', 'How much is the monthly rent?'],
      ['Vermieterin', 'Die Kaltmiete beträgt siebenhundert Euro.', 'The basic rent is seven hundred euros.'],
      ['Mieter', 'Sind die Nebenkosten schon dabei?', 'Are the additional costs already included?'],
      ['Vermieterin', 'Nein, sie kommen noch dazu.', 'No, they are added separately.'],
      ['Mieter', 'Kann ich die Wohnung am Freitag besichtigen?', 'Can I view the apartment on Friday?'],
      ['Vermieterin', 'Ja, um sechzehn Uhr wäre es möglich.', 'Yes, four o’clock would be possible.'],
    ],
    [
      ['die Wohnungsanzeige', 'apartment advertisement', 'VOH-noongs-an-TSY-geh'],
      ['der Vermieter', 'landlord', 'fair-MEE-ter'],
      ['die Miete', 'rent', 'dee MEE-teh'],
      ['die Nebenkosten', 'additional costs', 'NAY-ben-kos-ten'],
      ['besichtigen', 'to view / inspect', 'beh-ZIKH-tig-en'],
    ],
    'Wie hoch ist die Kaltmiete?',
    ['500 Euro', '650 Euro', '700 Euro', '750 Euro'],
    2,
    'Ask about an apartment. Find out its size, rent, additional costs and arrange a viewing.'
  ),

  makeConversation(
    'a2-04', 'A2', 'Talking About Past Holidays',
    'Sharing holiday experiences.',
    [
      ['Mira', 'Wo warst du letztes Jahr im Urlaub?', 'Where were you on holiday last year?'],
      ['Felix', 'Ich war zwei Wochen in Spanien.', 'I was in Spain for two weeks.'],
      ['Mira', 'Hat dir die Reise gefallen?', 'Did you enjoy the trip?'],
      ['Felix', 'Ja, sehr. Das Wetter war wunderbar und die Strände waren sauber.', 'Yes, very much. The weather was wonderful and the beaches were clean.'],
      ['Mira', 'Hast du viele Sehenswürdigkeiten besucht?', 'Did you visit many tourist attractions?'],
      ['Felix', 'Ja, ich habe Museen besucht und viele Fotos gemacht.', 'Yes, I visited museums and took many photos.'],
      ['Mira', 'Was hat dir am besten gefallen?', 'What did you like most?'],
      ['Felix', 'Das Essen und die freundlichen Menschen.', 'The food and the friendly people.'],
    ],
    [
      ['letztes Jahr', 'last year', 'LETST-es YAHR'],
      ['die Reise', 'journey / trip', 'dee RY-zeh'],
      ['der Strand', 'beach', 'dair shtrahnt'],
      ['die Sehenswürdigkeit', 'tourist attraction', 'ZAY-ens-voor-dikh-kite'],
      ['am besten', 'the best / most', 'ahm BES-ten'],
    ],
    'Wie lange war Felix in Spanien?',
    ['Eine Woche', 'Zwei Wochen', 'Drei Wochen', 'Einen Monat'],
    1,
    'Talk about a holiday you have taken. Explain where you went, what you saw and what you enjoyed.'
  ),

  makeConversation(
    'a2-05', 'A2', 'At the Pharmacy',
    'Asking for medicine for a common illness.',
    [
      ['Kunde', 'Guten Tag. Ich brauche etwas gegen Kopfschmerzen.', 'Good day. I need something for a headache.'],
      ['Apothekerin', 'Seit wann haben Sie die Kopfschmerzen?', 'Since when have you had the headache?'],
      ['Kunde', 'Seit heute Morgen. Ich habe auch schlecht geschlafen.', 'Since this morning. I also slept badly.'],
      ['Apothekerin', 'Haben Sie Allergien gegen Medikamente?', 'Do you have allergies to medicines?'],
      ['Kunde', 'Nein, soweit ich weiß, nicht.', 'No, not as far as I know.'],
      ['Apothekerin', 'Ich kann Ihnen ein geeignetes Schmerzmittel empfehlen. Bitte lesen Sie die Packungsbeilage.', 'I can recommend a suitable painkiller. Please read the package leaflet.'],
      ['Kunde', 'Wie oft soll ich es nehmen?', 'How often should I take it?'],
      ['Apothekerin', 'Bitte beachten Sie die Dosierungsanweisung auf der Packung oder fragen Sie Ihren Arzt.', 'Please follow the dosage instructions on the package or ask your doctor.'],
      ['Kunde', 'Vielen Dank für die Information.', 'Thank you very much for the information.'],
    ],
    [
      ['die Apotheke', 'pharmacy', 'dee ah-poh-TAY-keh'],
      ['die Kopfschmerzen', 'headache', 'KOPF-shmair-tsen'],
      ['die Allergie', 'allergy', 'ah-lair-GEE'],
      ['das Schmerzmittel', 'painkiller', 'SHMAIRTS-mit-el'],
      ['die Packungsbeilage', 'package leaflet', 'PAK-oongs-by-LAH-geh'],
    ],
    'Seit wann hat der Kunde Kopfschmerzen?',
    ['Seit gestern', 'Seit heute Morgen', 'Seit einer Woche', 'Seit heute Abend'],
    1,
    'Practise explaining a minor health complaint at a pharmacy and asking for information.'
  ),

  makeConversation(
    'a2-06', 'A2', 'A Job Interview',
    'Answering basic questions during a job interview.',
    [
      ['Personalmanagerin', 'Guten Morgen. Bitte erzählen Sie etwas über sich.', 'Good morning. Please tell me something about yourself.'],
      ['Bewerber', 'Guten Morgen. Ich heiße Daniel und habe eine Ausbildung im IT-Bereich gemacht.', 'Good morning. My name is Daniel and I completed training in IT.'],
      ['Personalmanagerin', 'Warum interessieren Sie sich für diese Stelle?', 'Why are you interested in this position?'],
      ['Bewerber', 'Ich arbeite gern mit Computern und helfe Menschen bei technischen Problemen.', 'I enjoy working with computers and helping people with technical problems.'],
      ['Personalmanagerin', 'Haben Sie bereits Berufserfahrung?', 'Do you already have work experience?'],
      ['Bewerber', 'Ja, ich habe zwei Jahre in einem kleinen Unternehmen gearbeitet.', 'Yes, I worked for two years in a small company.'],
      ['Personalmanagerin', 'Was sind Ihre Stärken?', 'What are your strengths?'],
      ['Bewerber', 'Ich bin zuverlässig, freundlich und lerne schnell.', 'I am reliable, friendly and learn quickly.'],
      ['Personalmanagerin', 'Vielen Dank. Wir melden uns nächste Woche.', 'Thank you. We will contact you next week.'],
    ],
    [
      ['das Bewerbungsgespräch', 'job interview', 'beh-VER-boongs-geh-shpraykh'],
      ['die Stelle', 'position / job vacancy', 'dee SHTEL-eh'],
      ['die Ausbildung', 'training / vocational education', 'dee OWS-bild-oong'],
      ['die Berufserfahrung', 'work experience', 'beh-ROOFS-air-fah-roong'],
      ['zuverlässig', 'reliable', 'tsoo-fair-LESS-ikh'],
    ],
    'Wie lange hat der Bewerber gearbeitet?',
    ['Ein Jahr', 'Zwei Jahre', 'Drei Jahre', 'Fünf Jahre'],
    1,
    'Introduce yourself in a simple job interview. Explain your experience, strengths and reasons for applying.'
  ),

  makeConversation(
    'a2-07', 'A2', 'Inviting Someone to a Celebration',
    'Inviting a friend to a birthday party.',
    [
      ['Nina', 'Ich habe am Samstag Geburtstag. Möchtest du zu meiner Feier kommen?', 'It is my birthday on Saturday. Would you like to come to my party?'],
      ['Oliver', 'Natürlich! Wie alt wirst du?', 'Of course! How old will you be?'],
      ['Nina', 'Ich werde dreißig.', 'I will turn thirty.'],
      ['Oliver', 'Herzlichen Glückwunsch im Voraus! Wann beginnt die Feier?', 'Congratulations in advance! When does the party begin?'],
      ['Nina', 'Um achtzehn Uhr bei mir zu Hause.', 'At six o’clock at my home.'],
      ['Oliver', 'Soll ich etwas mitbringen?', 'Should I bring something?'],
      ['Nina', 'Vielleicht einen Nachtisch oder etwas zu trinken.', 'Perhaps a dessert or something to drink.'],
      ['Oliver', 'Gerne. Ich bringe einen Kuchen mit.', 'Gladly. I will bring a cake.'],
      ['Nina', 'Das ist sehr nett. Ich freue mich auf dich!', 'That is very kind. I look forward to seeing you!'],
    ],
    [
      ['die Feier', 'celebration / party', 'dee FY-er'],
      ['Geburtstag haben', 'to have a birthday', 'geh-BOORTS-tahk HAH-ben'],
      ['im Voraus', 'in advance', 'im FOR-ows'],
      ['mitbringen', 'to bring along', 'MIT-bring-en'],
      ['der Nachtisch', 'dessert', 'dair NAHKH-tish'],
    ],
    'Was bringt Oliver zur Feier mit?',
    ['Saft', 'Blumen', 'Einen Kuchen', 'Schokolade'],
    2,
    'Invite a friend to a celebration. Explain the date, time and location and suggest what they could bring.'
  ),

  makeConversation(
    'a2-08', 'A2', 'Returning a Product',
    'Explaining why you want to return an item.',
    [
      ['Kundin', 'Guten Tag. Ich möchte diese Schuhe zurückgeben.', 'Good day. I would like to return these shoes.'],
      ['Verkäufer', 'Gibt es ein Problem mit den Schuhen?', 'Is there a problem with the shoes?'],
      ['Kundin', 'Ja, sie sind leider zu klein.', 'Yes, unfortunately they are too small.'],
      ['Verkäufer', 'Haben Sie den Kassenbon dabei?', 'Do you have the receipt with you?'],
      ['Kundin', 'Ja, hier ist er.', 'Yes, here it is.'],
      ['Verkäufer', 'Möchten Sie eine andere Größe oder Ihr Geld zurück?', 'Would you like another size or your money back?'],
      ['Kundin', 'Ich hätte lieber eine größere Größe.', 'I would prefer a larger size.'],
      ['Verkäufer', 'Kein Problem. Ich schaue nach, ob wir sie auf Lager haben.', 'No problem. I will check whether we have them in stock.'],
    ],
    [
      ['zurückgeben', 'to return', 'tsoo-ROOK-gay-ben'],
      ['zu klein', 'too small', 'tsoo kline'],
      ['der Kassenbon', 'receipt', 'dair KAS-en-bohn'],
      ['die Größe', 'size', 'dee GRUR-seh'],
      ['auf Lager', 'in stock', 'owf LAH-ger'],
    ],
    'Warum möchte die Kundin die Schuhe zurückgeben?',
    ['Sie sind zu groß', 'Sie sind zu klein', 'Sie sind kaputt', 'Sie sind zu teuer'],
    1,
    'Explain a problem with a product and ask for an exchange or refund.'
  ),

  makeConversation(
    'a2-09', 'A2', 'Planning a Day Trip',
    'Organising a day trip with friends.',
    [
      ['Mara', 'Hast du Lust, am Sonntag einen Ausflug zu machen?', 'Would you like to go on a trip on Sunday?'],
      ['Ben', 'Ja, gerne. Wohin möchtest du fahren?', 'Yes, gladly. Where would you like to go?'],
      ['Mara', 'Ich würde gern an den See fahren.', 'I would like to go to the lake.'],
      ['Ben', 'Das ist eine gute Idee. Wie kommen wir dorthin?', 'That is a good idea. How will we get there?'],
      ['Mara', 'Wir könnten den Bus nehmen.', 'We could take the bus.'],
      ['Ben', 'Wie lange dauert die Fahrt?', 'How long does the journey take?'],
      ['Mara', 'Ungefähr eine Stunde.', 'Approximately one hour.'],
      ['Ben', 'Dann treffen wir uns um neun Uhr am Busbahnhof.', 'Then let us meet at nine o’clock at the bus station.'],
      ['Mara', 'Einverstanden. Ich bringe etwas zu essen mit.', 'Agreed. I will bring something to eat.'],
    ],
    [
      ['der Ausflug', 'trip / excursion', 'dair OWS-flook'],
      ['der See', 'lake', 'dair zay'],
      ['dorthin', 'there / to that place', 'DORT-hin'],
      ['ungefähr', 'approximately', 'OON-geh-fair'],
      ['einverstanden', 'agreed', 'EYN-fair-shtan-den'],
    ],
    'Wie wollen Mara und Ben zum See fahren?',
    ['Mit dem Zug', 'Mit dem Bus', 'Mit dem Auto', 'Mit dem Fahrrad'],
    1,
    'Plan a day trip. Discuss the destination, transport, meeting time and what to bring.'
  ),

  makeConversation(
    'a2-10', 'A2', 'Making a Complaint at a Hotel',
    'Reporting a problem with hotel service.',
    [
      ['Gast', 'Guten Abend. Ich möchte mich über den Service beschweren.', 'Good evening. I would like to complain about the service.'],
      ['Mitarbeiterin', 'Es tut mir leid. Was genau ist passiert?', 'I am sorry. What exactly happened?'],
      ['Gast', 'Mein Zimmer wurde heute nicht gereinigt.', 'My room was not cleaned today.'],
      ['Mitarbeiterin', 'Das hätte nicht passieren dürfen. Haben Sie die Rezeption informiert?', 'That should not have happened. Did you inform reception?'],
      ['Gast', 'Ja, aber bisher ist niemand gekommen.', 'Yes, but nobody has come so far.'],
      ['Mitarbeiterin', 'Ich werde sofort das Reinigungsteam kontaktieren.', 'I will contact the cleaning team immediately.'],
      ['Gast', 'Vielen Dank. Ich hoffe, das Problem wird bald gelöst.', 'Thank you. I hope the problem will be solved soon.'],
      ['Mitarbeiterin', 'Natürlich. Wir kümmern uns darum.', 'Of course. We will take care of it.'],
    ],
    [
      ['sich beschweren', 'to complain', 'zikh beh-SHVEH-ren'],
      ['genau', 'exactly', 'geh-NOW'],
      ['reinigen', 'to clean', 'RY-ni-gen'],
      ['bisher', 'so far', 'bis-HAIR'],
      ['sich kümmern um', 'to take care of', 'zikh KOOM-ern oom'],
    ],
    'Was wurde im Hotelzimmer nicht gemacht?',
    ['Das Bett wurde nicht gewechselt', 'Das Zimmer wurde nicht gereinigt', 'Das Essen wurde nicht geliefert', 'Die Heizung wurde nicht repariert'],
    1,
    'Make a polite complaint about a service problem and explain what you expect the staff to do.'
  ),

  makeConversation(
    'a2-11', 'A2', 'Learning German',
    'Discussing language-learning habits and difficulties.',
    [
      ['Eva', 'Wie lange lernst du schon Deutsch?', 'How long have you been learning German?'],
      ['Karim', 'Seit ungefähr sechs Monaten.', 'For approximately six months.'],
      ['Eva', 'Findest du die Sprache schwierig?', 'Do you find the language difficult?'],
      ['Karim', 'Manchmal. Besonders die Artikel und die Grammatik sind schwierig.', 'Sometimes. The articles and grammar are particularly difficult.'],
      ['Eva', 'Wie übst du das Sprechen?', 'How do you practise speaking?'],
      ['Karim', 'Ich spreche zweimal pro Woche mit einem Tandempartner.', 'I speak with a language partner twice a week.'],
      ['Eva', 'Hörst du auch deutsche Podcasts?', 'Do you also listen to German podcasts?'],
      ['Karim', 'Ja, jeden Morgen auf dem Weg zur Arbeit.', 'Yes, every morning on my way to work.'],
      ['Eva', 'Das ist eine gute Lernmethode.', 'That is a good learning method.'],
    ],
    [
      ['schwierig', 'difficult', 'SHVEE-rikh'],
      ['der Artikel', 'article', 'dair ar-TEE-kel'],
      ['die Grammatik', 'grammar', 'dee gra-MAH-tik'],
      ['üben', 'to practise', 'OO-ben'],
      ['der Tandempartner', 'language exchange partner', 'tahn-DAYM-part-ner'],
    ],
    'Wie oft spricht Karim mit seinem Tandempartner?',
    ['Jeden Tag', 'Einmal pro Woche', 'Zweimal pro Woche', 'Einmal im Monat'],
    2,
    'Describe how you learn German. Explain which skills are difficult and how you practise.'
  ),

  makeConversation(
    'a2-12', 'A2', 'Visiting a New City',
    'Asking for recommendations while sightseeing.',
    [
      ['Touristin', 'Guten Morgen. Ich bin zum ersten Mal in dieser Stadt.', 'Good morning. I am in this city for the first time.'],
      ['Einwohner', 'Willkommen! Wie gefällt es Ihnen bisher?', 'Welcome! How do you like it so far?'],
      ['Touristin', 'Sehr gut. Welche Orte sollte ich unbedingt besuchen?', 'Very much. Which places should I definitely visit?'],
      ['Einwohner', 'Sie sollten unbedingt das alte Schloss und das Stadtmuseum sehen.', 'You should definitely see the old castle and the city museum.'],
      ['Touristin', 'Wie komme ich zum Schloss?', 'How do I get to the castle?'],
      ['Einwohner', 'Nehmen Sie die Straßenbahn bis zum Marktplatz.', 'Take the tram to the market square.'],
      ['Touristin', 'Gibt es dort auch gute Restaurants?', 'Are there also good restaurants there?'],
      ['Einwohner', 'Ja, besonders in den kleinen Straßen hinter dem Rathaus.', 'Yes, especially in the small streets behind the town hall.'],
    ],
    [
      ['der Einwohner', 'resident', 'dair EYN-voh-ner'],
      ['unbedingt', 'definitely', 'OON-beh-dinkt'],
      ['das Schloss', 'castle / palace', 'dahs shloss'],
      ['das Stadtmuseum', 'city museum', 'shtaht-moo-ZAY-oom'],
      ['die Straßenbahn', 'tram', 'dee SHTRAH-sen-bahn'],
    ],
    'Wie soll die Touristin zum Schloss fahren?',
    ['Mit dem Bus', 'Mit der Straßenbahn', 'Mit dem Zug', 'Zu Fuß'],
    1,
    'Imagine visiting a German-speaking city. Ask a local for attractions, transport and restaurant recommendations.'
  ),

  makeConversation(
    'a2-13', 'A2', 'Discussing Future Plans',
    'Talking about career and personal goals.',
    [
      ['Paul', 'Was möchtest du in den nächsten Jahren machen?', 'What would you like to do in the next few years?'],
      ['Amira', 'Ich möchte eine Weiterbildung machen und meine Deutschkenntnisse verbessern.', 'I would like to take further training and improve my German skills.'],
      ['Paul', 'In welchem Bereich möchtest du arbeiten?', 'In which field would you like to work?'],
      ['Amira', 'Ich interessiere mich für Informationstechnologie.', 'I am interested in information technology.'],
      ['Paul', 'Möchtest du später studieren?', 'Would you like to study later?'],
      ['Amira', 'Vielleicht. Zuerst möchte ich mehr Berufserfahrung sammeln.', 'Maybe. First I want to gain more work experience.'],
      ['Paul', 'Das klingt nach einem guten Plan.', 'That sounds like a good plan.'],
      ['Amira', 'Ja, ich möchte mich beruflich weiterentwickeln.', 'Yes, I want to develop professionally.'],
    ],
    [
      ['die Weiterbildung', 'further training', 'VY-ter-bild-oong'],
      ['die Kenntnisse', 'knowledge / skills', 'KENNT-nis-eh'],
      ['der Bereich', 'field / area', 'beh-RYKH'],
      ['die Berufserfahrung', 'work experience', 'beh-ROOFS-air-fah-roong'],
      ['sich weiterentwickeln', 'to develop further', 'zikh VY-ter-ent-VIK-eln'],
    ],
    'Was möchte Amira zuerst sammeln?',
    ['Geld', 'Berufserfahrung', 'Reiseziele', 'Sprachzertifikate'],
    1,
    'Talk about your goals for the next three years. Include education, work and personal development.'
  ),

  makeConversation(
    'a2-14', 'A2', 'At the Bank',
    'Asking about opening a bank account.',
    [
      ['Kunde', 'Guten Tag. Ich möchte ein Bankkonto eröffnen.', 'Good day. I would like to open a bank account.'],
      ['Bankberaterin', 'Gerne. Haben Sie einen gültigen Ausweis dabei?', 'Certainly. Do you have a valid identity document with you?'],
      ['Kunde', 'Ja, hier ist mein Reisepass.', 'Yes, here is my passport.'],
      ['Bankberaterin', 'Haben Sie auch einen Nachweis Ihrer Adresse?', 'Do you also have proof of your address?'],
      ['Kunde', 'Ja, ich habe eine aktuelle Stromrechnung.', 'Yes, I have a recent electricity bill.'],
      ['Bankberaterin', 'Möchten Sie ein Girokonto oder ein Sparkonto eröffnen?', 'Would you like to open a current account or a savings account?'],
      ['Kunde', 'Ein Girokonto, bitte.', 'A current account, please.'],
      ['Bankberaterin', 'Gut. Ich erkläre Ihnen jetzt die verschiedenen Kontomodelle.', 'Good. I will now explain the different account options.'],
    ],
    [
      ['das Bankkonto', 'bank account', 'BAHNK-kon-toh'],
      ['eröffnen', 'to open', 'air-URF-nen'],
      ['der Ausweis', 'identity document', 'OWS-vyss'],
      ['der Nachweis', 'proof / evidence', 'NAHKH-vyss'],
      ['das Girokonto', 'current account', 'ZHEE-roh-kon-toh'],
    ],
    'Welches Konto möchte der Kunde eröffnen?',
    ['Ein Sparkonto', 'Ein Geschäftskonto', 'Ein Girokonto', 'Ein Festgeldkonto'],
    2,
    'Practise explaining that you want to open a bank account and asking which documents are required.'
  ),

  makeConversation(
    'a2-15', 'A2', 'Reporting a Lost Item',
    'Reporting lost property at a public transport office.',
    [
      ['Fahrgast', 'Guten Tag. Ich glaube, ich habe meine Tasche im Bus vergessen.', 'Good day. I think I forgot my bag on the bus.'],
      ['Mitarbeiter', 'Wann sind Sie mit dem Bus gefahren?', 'When did you travel by bus?'],
      ['Fahrgast', 'Heute Morgen gegen neun Uhr.', 'This morning at around nine o’clock.'],
      ['Mitarbeiter', 'Welche Buslinie war das?', 'Which bus line was it?'],
      ['Fahrgast', 'Die Linie zwölf Richtung Stadtzentrum.', 'Line twelve towards the city centre.'],
      ['Mitarbeiter', 'Können Sie die Tasche beschreiben?', 'Can you describe the bag?'],
      ['Fahrgast', 'Sie ist schwarz und hat einen roten Reißverschluss.', 'It is black and has a red zip.'],
      ['Mitarbeiter', 'Wir werden im Fundbüro nachfragen. Haben Sie Ihre Telefonnummer dabei?', 'We will check with the lost property office. Do you have your telephone number with you?'],
      ['Fahrgast', 'Ja. Vielen Dank.', 'Yes. Thank you very much.'],
    ],
    [
      ['vergessen', 'to forget', 'fair-GES-en'],
      ['die Buslinie', 'bus route', 'BOOS-lee-nee-eh'],
      ['beschreiben', 'to describe', 'beh-SHRY-ben'],
      ['der Reißverschluss', 'zipper', 'RYSS-fair-shloos'],
      ['das Fundbüro', 'lost property office', 'FOONT-by-ROH'],
    ],
    'Welche Farbe hat die Tasche?',
    ['Blau', 'Schwarz', 'Braun', 'Grün'],
    1,
    'Report a lost item. Describe its appearance, where you lost it and when you last saw it.'
  ),

  makeConversation(
    'a2-16', 'A2', 'At the Doctor’s Appointment',
    'Explaining symptoms and arranging a follow-up appointment.',
    [
      ['Ärztin', 'Was führt Sie heute zu mir?', 'What brings you to see me today?'],
      ['Patient', 'Ich habe seit drei Tagen starke Rückenschmerzen.', 'I have had severe back pain for three days.'],
      ['Ärztin', 'Haben Sie sich in letzter Zeit schwer gehoben?', 'Have you lifted anything heavy recently?'],
      ['Patient', 'Ja, ich habe am Montag einige schwere Kartons getragen.', 'Yes, I carried some heavy boxes on Monday.'],
      ['Ärztin', 'Werden die Schmerzen schlimmer, wenn Sie sich bewegen?', 'Does the pain get worse when you move?'],
      ['Patient', 'Ja, besonders wenn ich mich nach vorne beuge.', 'Yes, especially when I bend forward.'],
      ['Ärztin', 'Ich werde Sie untersuchen. Danach besprechen wir die nächsten Schritte.', 'I will examine you. Afterwards we will discuss the next steps.'],
      ['Patient', 'Soll ich nächste Woche wiederkommen?', 'Should I come back next week?'],
      ['Ärztin', 'Ja, bitte vereinbaren Sie einen Kontrolltermin.', 'Yes, please arrange a follow-up appointment.'],
    ],
    [
      ['der Rückenschmerz', 'back pain', 'ROOK-en-shmairts'],
      ['schwer heben', 'to lift something heavy', 'SHVAIR HAY-ben'],
      ['tragen', 'to carry', 'TRAH-gen'],
      ['sich bewegen', 'to move', 'zikh beh-VAY-gen'],
      ['der Kontrolltermin', 'follow-up appointment', 'kon-TROL-tehr-meen'],
    ],
    'Was hat der Patient am Montag gemacht?',
    ['Er ist lange gelaufen', 'Er hat schwere Kartons getragen', 'Er hat Sport gemacht', 'Er ist Fahrrad gefahren'],
    1,
    'Explain when a health problem started, what you were doing and how the symptoms affect you.'
  ),

  makeConversation(
    'a2-17', 'A2', 'Using Public Transport',
    'Asking about transport passes and travel options.',
    [
      ['Fahrgast', 'Guten Tag. Ich fahre jeden Tag mit dem Bus zur Arbeit.', 'Good day. I travel to work by bus every day.'],
      ['Mitarbeiterin', 'Dann könnte eine Monatskarte für Sie günstiger sein.', 'Then a monthly pass could be cheaper for you.'],
      ['Fahrgast', 'Wie viel kostet eine Monatskarte?', 'How much does a monthly pass cost?'],
      ['Mitarbeiterin', 'Sie kostet fünfundvierzig Euro.', 'It costs forty-five euros.'],
      ['Fahrgast', 'Kann ich damit alle Buslinien benutzen?', 'Can I use all bus routes with it?'],
      ['Mitarbeiterin', 'Ja, innerhalb dieser Tarifzone.', 'Yes, within this fare zone.'],
      ['Fahrgast', 'Kann ich die Karte online kaufen?', 'Can I buy the pass online?'],
      ['Mitarbeiterin', 'Ja, oder direkt an einem Fahrkartenautomaten.', 'Yes, or directly from a ticket machine.'],
    ],
    [
      ['die Monatskarte', 'monthly pass', 'MOH-nats-kar-teh'],
      ['günstiger', 'cheaper', 'GOON-stig-er'],
      ['benutzen', 'to use', 'beh-NOOT-sen'],
      ['die Tarifzone', 'fare zone', 'tah-REEF-tsoh-neh'],
      ['der Fahrkartenautomat', 'ticket machine', 'FAHR-kar-ten-ow-toh-maht'],
    ],
    'Wie viel kostet die Monatskarte?',
    ['25 Euro', '35 Euro', '45 Euro', '55 Euro'],
    2,
    'Ask about a monthly travel pass, its price and where it can be used.'
  ),

  makeConversation(
    'a2-18', 'A2', 'Discussing Food and Cooking',
    'Explaining how to prepare a simple meal.',
    [
      ['Mia', 'Was kochst du heute Abend?', 'What are you cooking this evening?'],
      ['Jonas', 'Ich möchte Gemüse mit Reis zubereiten.', 'I want to prepare vegetables with rice.'],
      ['Mia', 'Welche Zutaten brauchst du dafür?', 'Which ingredients do you need for that?'],
      ['Jonas', 'Ich brauche Reis, Karotten, Zwiebeln, Paprika und etwas Öl.', 'I need rice, carrots, onions, peppers and a little oil.'],
      ['Mia', 'Wie bereitest du das Gemüse zu?', 'How do you prepare the vegetables?'],
      ['Jonas', 'Zuerst wasche und schneide ich alles. Dann brate ich das Gemüse in einer Pfanne.', 'First I wash and cut everything. Then I fry the vegetables in a pan.'],
      ['Mia', 'Wie lange muss der Reis kochen?', 'How long does the rice need to cook?'],
      ['Jonas', 'Ungefähr fünfzehn Minuten.', 'Approximately fifteen minutes.'],
    ],
    [
      ['zubereiten', 'to prepare', 'tsoo-beh-RY-ten'],
      ['die Zutat', 'ingredient', 'dee TSOO-taht'],
      ['die Karotte', 'carrot', 'dee kah-ROT-eh'],
      ['die Zwiebel', 'onion', 'dee TSVEE-bel'],
      ['die Pfanne', 'frying pan', 'dee PFAN-eh'],
    ],
    'Wie lange muss der Reis kochen?',
    ['Fünf Minuten', 'Zehn Minuten', 'Fünfzehn Minuten', 'Zwanzig Minuten'],
    2,
    'Explain how to cook a simple meal. Use sequence words such as zuerst, dann, danach and zum Schluss.'
  ),

  makeConversation(
    'a2-19', 'A2', 'Neighbourhood and Community',
    'Talking to a neighbour about local facilities.',
    [
      ['Nachbarin', 'Guten Morgen! Sind Sie neu in diesem Gebäude?', 'Good morning! Are you new in this building?'],
      ['Nachbar', 'Ja, ich bin vor zwei Wochen eingezogen.', 'Yes, I moved in two weeks ago.'],
      ['Nachbarin', 'Willkommen in der Nachbarschaft! Haben Sie sich schon gut eingelebt?', 'Welcome to the neighbourhood! Have you settled in well yet?'],
      ['Nachbar', 'Ja, die Gegend gefällt mir. Gibt es hier einen Supermarkt?', 'Yes, I like the area. Is there a supermarket here?'],
      ['Nachbarin', 'Ja, gleich um die Ecke. Außerdem gibt es eine Apotheke und eine Bäckerei.', 'Yes, just around the corner. There is also a pharmacy and a bakery.'],
      ['Nachbar', 'Das ist praktisch. Wie weit ist die nächste Bushaltestelle?', 'That is convenient. How far is the nearest bus stop?'],
      ['Nachbarin', 'Nur drei Minuten zu Fuß.', 'Only three minutes on foot.'],
      ['Nachbar', 'Vielen Dank. Das hilft mir sehr.', 'Thank you very much. That helps me a lot.'],
    ],
    [
      ['das Gebäude', 'building', 'geh-BOY-deh'],
      ['einziehen', 'to move in', 'EYN-tsee-en'],
      ['die Nachbarschaft', 'neighbourhood', 'NAHKH-bar-shaft'],
      ['sich einleben', 'to settle in', 'zikh EYN-lay-ben'],
      ['um die Ecke', 'around the corner', 'oom dee EK-eh'],
    ],
    'Wie lange wohnt der neue Nachbar schon im Gebäude?',
    ['Seit drei Tagen', 'Seit einer Woche', 'Seit zwei Wochen', 'Seit einem Monat'],
    2,
    'Imagine moving to a new neighbourhood. Ask about shops, transport and useful local facilities.'
  ),

  makeConversation(
    'a2-20', 'A2', 'Explaining a Delay',
    'Calling work to explain that you will arrive late.',
    [
      ['Mitarbeiter', 'Guten Morgen, hier spricht David. Ich werde heute leider zu spät kommen.', 'Good morning, this is David speaking. Unfortunately, I will arrive late today.'],
      ['Vorgesetzte', 'Guten Morgen. Was ist passiert?', 'Good morning. What happened?'],
      ['Mitarbeiter', 'Mein Bus hat wegen eines technischen Problems Verspätung.', 'My bus is delayed because of a technical problem.'],
      ['Vorgesetzte', 'Wie lange wird es ungefähr dauern?', 'Approximately how long will it take?'],
      ['Mitarbeiter', 'Ich denke, ich werde etwa dreißig Minuten später ankommen.', 'I think I will arrive about thirty minutes later.'],
      ['Vorgesetzte', 'Danke für die Information. Bitte geben Sie Bescheid, wenn sich etwas ändert.', 'Thank you for the information. Please let me know if anything changes.'],
      ['Mitarbeiter', 'Natürlich. Entschuldigen Sie bitte die Unannehmlichkeiten.', 'Of course. Please accept my apologies for the inconvenience.'],
      ['Vorgesetzte', 'Kein Problem. Fahren Sie vorsichtig.', 'No problem. Travel safely.'],
    ],
    [
      ['zu spät kommen', 'to arrive late', 'tsoo SHPAYT KOM-en'],
      ['technisch', 'technical', 'TEKH-nish'],
      ['die Verspätung', 'delay', 'fair-SHPAY-toong'],
      ['ungefähr', 'approximately', 'OON-geh-fair'],
      ['Bescheid geben', 'to inform / let someone know', 'beh-SHYT GAY-ben'],
    ],
    'Warum kommt David zu spät?',
    ['Er hat verschlafen', 'Sein Bus hat Verspätung', 'Sein Auto ist kaputt', 'Er hat den Zug verpasst'],
    1,
    'Practise calling your workplace to explain a delay. Give the reason and estimate your arrival time.'
  ),

];
// =====================================================
// B1 — INTERMEDIATE (25 CONVERSATIONS)
// =====================================================

const b1Conversations = [

  makeConversation(
    'b1-01', 'B1', 'Changing Careers',
    'Discussing a career change with a friend.',
    [
      ['Anna', 'Ich überlege schon seit einiger Zeit, meinen Beruf zu wechseln.', 'I have been thinking about changing my profession for some time.'],
      ['Markus', 'Was gefällt dir an deiner jetzigen Arbeit nicht?', 'What do you dislike about your current job?'],
      ['Anna', 'Die Aufgaben wiederholen sich ständig, und ich habe kaum Möglichkeiten, mich weiterzuentwickeln.', 'The tasks are constantly repeated, and I have hardly any opportunities to develop further.'],
      ['Markus', 'In welchem Bereich möchtest du künftig arbeiten?', 'In which field would you like to work in the future?'],
      ['Anna', 'Ich interessiere mich besonders für Projektmanagement und digitale Technologien.', 'I am particularly interested in project management and digital technologies.'],
      ['Markus', 'Hast du schon über eine Weiterbildung nachgedacht?', 'Have you already considered further training?'],
      ['Anna', 'Ja. Ich möchte zunächst einen berufsbegleitenden Kurs besuchen.', 'Yes. First, I would like to attend a part-time course alongside my job.'],
      ['Markus', 'Das klingt vernünftig. So kannst du dich vorbereiten, ohne sofort deine Stelle aufzugeben.', 'That sounds sensible. This way, you can prepare without immediately giving up your job.'],
    ],
    [
      ['überlegen', 'to consider', 'oo-ber-LAY-gen'],
      ['ständig', 'constantly', 'SHTEN-dikh'],
      ['die Möglichkeit', 'opportunity', 'MUR-glikh-kite'],
      ['sich weiterentwickeln', 'to develop further', 'zikh VY-ter-ent-VIK-eln'],
      ['berufsbegleitend', 'part-time alongside employment', 'beh-ROOFS-beh-GLY-tent'],
    ],
    'Warum möchte Anna ihren Beruf wechseln?',
    ['Sie möchte weniger verdienen', 'Ihre Aufgaben wiederholen sich ständig', 'Sie möchte umziehen', 'Sie hat ihre Ausbildung beendet'],
    1,
    'Explain whether you would change careers. Discuss your reasons, interests and preparation.'
  ),

  makeConversation(
    'b1-02', 'B1', 'Workplace Conflict',
    'Resolving a disagreement with a colleague.',
    [
      ['Julia', 'Ich würde gern über unsere Zusammenarbeit sprechen.', 'I would like to talk about our cooperation.'],
      ['Peter', 'Natürlich. Gibt es ein Problem?', 'Of course. Is there a problem?'],
      ['Julia', 'In letzter Zeit habe ich den Eindruck, dass viele Aufgaben kurzfristig an mich weitergegeben werden.', 'Recently, I have the impression that many tasks are being passed on to me at short notice.'],
      ['Peter', 'Das war nicht meine Absicht. Ich dachte, dass du noch genügend Zeit hast.', 'That was not my intention. I thought you still had enough time.'],
      ['Julia', 'Ich verstehe das, aber dadurch wird meine eigene Arbeit oft verzögert.', 'I understand that, but as a result my own work is often delayed.'],
      ['Peter', 'Danke, dass du es ansprichst. Wir sollten die Aufgaben besser verteilen.', 'Thank you for bringing it up. We should distribute the tasks better.'],
      ['Julia', 'Das wäre hilfreich. Vielleicht können wir jeden Montag gemeinsam planen.', 'That would be helpful. Perhaps we could plan together every Monday.'],
      ['Peter', 'Einverstanden. Ich werde das bei unserem nächsten Teamgespräch vorschlagen.', 'Agreed. I will suggest that at our next team meeting.'],
    ],
    [
      ['die Zusammenarbeit', 'cooperation', 'tsoo-ZAH-men-ar-bite'],
      ['kurzfristig', 'at short notice', 'KOORTS-fris-tikh'],
      ['die Absicht', 'intention', 'AP-zikht'],
      ['verzögern', 'to delay', 'fair-TSUR-gern'],
      ['ansprechen', 'to bring up a subject', 'AHN-shprekh-en'],
    ],
    'Welche Lösung schlägt Julia vor?',
    ['Weniger Meetings', 'Gemeinsame Planung jeden Montag', 'Ein neues Büro', 'Eine längere Mittagspause'],
    1,
    'Role-play a professional disagreement. Explain the problem respectfully and suggest a practical solution.'
  ),

  makeConversation(
    'b1-03', 'B1', 'Studying Abroad',
    'Discussing the advantages and challenges of studying abroad.',
    [
      ['Nora', 'Ich habe ein Studienangebot von einer Universität in Österreich bekommen.', 'I have received a study offer from a university in Austria.'],
      ['David', 'Das sind tolle Nachrichten! Hast du dich schon entschieden?', 'That is wonderful news! Have you made a decision yet?'],
      ['Nora', 'Noch nicht. Einerseits freue ich mich auf die neue Erfahrung, andererseits mache ich mir Sorgen wegen der Kosten.', 'Not yet. On the one hand, I am looking forward to the new experience; on the other hand, I am worried about the costs.'],
      ['David', 'Hast du dich nach Stipendien oder finanzieller Unterstützung erkundigt?', 'Have you asked about scholarships or financial support?'],
      ['Nora', 'Ja, aber die Bewerbungsfristen sind teilweise schon vorbei.', 'Yes, but some application deadlines have already passed.'],
      ['David', 'Vielleicht kannst du neben dem Studium arbeiten.', 'Perhaps you can work alongside your studies.'],
      ['Nora', 'Das wäre möglich, sofern ich eine Arbeitserlaubnis bekomme.', 'That would be possible, provided I obtain a work permit.'],
      ['David', 'Vergiss auch nicht, die Wohnkosten und Versicherungen einzukalkulieren.', 'Do not forget to include housing costs and insurance either.'],
    ],
    [
      ['das Studienangebot', 'study offer', 'SHTOO-dee-en-an-GAY-boht'],
      ['einerseits', 'on the one hand', 'EYN-er-zites'],
      ['andererseits', 'on the other hand', 'AHN-der-er-zites'],
      ['die Bewerbungsfrist', 'application deadline', 'beh-VER-boongs-frist'],
      ['einkalkulieren', 'to include in calculations', 'EYN-kal-koo-LEE-ren'],
    ],
    'Worüber macht sich Nora Sorgen?',
    ['Über das Wetter', 'Über die Kosten', 'Über die Sprache ihrer Freunde', 'Über die Prüfungen'],
    1,
    'Discuss the benefits and challenges of studying in another country.'
  ),

  makeConversation(
    'b1-04', 'B1', 'Remote Work',
    'Comparing working from home with working in an office.',
    [
      ['Felix', 'Seit einem Jahr arbeite ich überwiegend von zu Hause aus.', 'I have been working mainly from home for a year.'],
      ['Miriam', 'Wie kommst du damit zurecht?', 'How are you coping with that?'],
      ['Felix', 'Eigentlich ganz gut. Ich spare viel Zeit, weil ich nicht mehr pendeln muss.', 'Quite well, actually. I save a lot of time because I no longer have to commute.'],
      ['Miriam', 'Fehlt dir nicht der persönliche Kontakt zu deinen Kollegen?', 'Do you not miss personal contact with your colleagues?'],
      ['Felix', 'Manchmal schon. Deshalb treffen wir uns einmal pro Woche im Büro.', 'Sometimes I do. That is why we meet at the office once a week.'],
      ['Miriam', 'Wie organisierst du deinen Arbeitstag?', 'How do you organise your working day?'],
      ['Felix', 'Ich erstelle jeden Morgen eine Aufgabenliste und mache regelmäßige Pausen.', 'Every morning I create a task list and take regular breaks.'],
      ['Miriam', 'Das klingt nach einer guten Strategie.', 'That sounds like a good strategy.'],
    ],
    [
      ['überwiegend', 'mainly', 'oo-ber-VEE-gent'],
      ['zurechtkommen', 'to cope', 'tsoo-REKHt-kom-en'],
      ['pendeln', 'to commute', 'PEN-deln'],
      ['der persönliche Kontakt', 'personal contact', 'pair-ZUR-nli-khe kon-TAKT'],
      ['die Aufgabenliste', 'task list', 'OWF-gah-ben-lis-teh'],
    ],
    'Wie oft trifft sich Felix mit seinen Kollegen im Büro?',
    ['Jeden Tag', 'Einmal pro Woche', 'Einmal im Monat', 'Nur zu Weihnachten'],
    1,
    'Compare remote work and office work. Explain which arrangement you prefer and why.'
  ),

  makeConversation(
    'b1-05', 'B1', 'Environmental Responsibility',
    'Discussing ways to reduce environmental impact.',
    [
      ['Lena', 'Ich versuche seit einiger Zeit, umweltfreundlicher zu leben.', 'I have been trying to live more environmentally friendly for some time.'],
      ['Tom', 'Was hast du denn verändert?', 'What have you changed?'],
      ['Lena', 'Ich benutze weniger Plastik, kaufe regionale Produkte und fahre öfter mit dem Fahrrad.', 'I use less plastic, buy regional products and cycle more often.'],
      ['Tom', 'Das ist gut. Allerdings finde ich es manchmal schwierig, nachhaltige Produkte zu bezahlen.', 'That is good. However, I sometimes find it difficult to afford sustainable products.'],
      ['Lena', 'Das stimmt. Trotzdem können auch kleine Veränderungen einen Unterschied machen.', 'That is true. Nevertheless, even small changes can make a difference.'],
      ['Tom', 'Ich könnte zum Beispiel öfter öffentliche Verkehrsmittel benutzen.', 'For example, I could use public transport more often.'],
      ['Lena', 'Genau. Außerdem hilft es, Lebensmittelverschwendung zu vermeiden.', 'Exactly. It also helps to avoid food waste.'],
    ],
    [
      ['umweltfreundlich', 'environmentally friendly', 'OOM-velt-froint-likh'],
      ['regional', 'regional / locally produced', 'reh-gee-oh-NAHL'],
      ['nachhaltig', 'sustainable', 'NAHKH-hahl-tikh'],
      ['der Unterschied', 'difference', 'OON-ter-sheed'],
      ['die Lebensmittelverschwendung', 'food waste', 'LAY-ben-smit-el-fair-SHVEN-doong'],
    ],
    'Welche Veränderung hat Lena bereits vorgenommen?',
    ['Sie fährt täglich Auto', 'Sie benutzt weniger Plastik', 'Sie kauft mehr Kleidung', 'Sie fliegt häufiger'],
    1,
    'Discuss three practical ways people can protect the environment.'
  ),

  makeConversation(
    'b1-06', 'B1', 'Managing Personal Finances',
    'Discussing budgeting and saving money.',
    [
      ['Chris', 'Ich möchte anfangen, jeden Monat etwas Geld zu sparen.', 'I want to start saving some money every month.'],
      ['Mara', 'Hast du schon einen Haushaltsplan erstellt?', 'Have you already created a household budget?'],
      ['Chris', 'Noch nicht. Ich weiß nur, wie viel ich verdiene und wie hoch meine Miete ist.', 'Not yet. I only know how much I earn and how much my rent is.'],
      ['Mara', 'Dann solltest du auch deine regelmäßigen Ausgaben aufschreiben.', 'Then you should also write down your regular expenses.'],
      ['Chris', 'Gute Idee. So kann ich sehen, wofür ich am meisten Geld ausgebe.', 'Good idea. That way I can see what I spend the most money on.'],
      ['Mara', 'Genau. Lege am besten direkt nach deinem Gehalt einen festen Betrag zurück.', 'Exactly. It is best to put a fixed amount aside immediately after receiving your salary.'],
      ['Chris', 'Ich werde mit zehn Prozent meines Einkommens anfangen.', 'I will start with ten percent of my income.'],
      ['Mara', 'Das ist ein realistischer erster Schritt.', 'That is a realistic first step.'],
    ],
    [
      ['sparen', 'to save money', 'SHAH-ren'],
      ['der Haushaltsplan', 'household budget', 'HOWS-halts-plahn'],
      ['die Ausgabe', 'expense', 'OWS-gah-beh'],
      ['zurücklegen', 'to put aside', 'tsoo-ROOK-lay-gen'],
      ['das Einkommen', 'income', 'EYN-kom-en'],
    ],
    'Wie viel möchte Chris zunächst sparen?',
    ['Fünf Prozent', 'Zehn Prozent', 'Zwanzig Prozent', 'Dreißig Prozent'],
    1,
    'Explain how you manage your money and describe a savings goal.'
  ),

  makeConversation(
    'b1-07', 'B1', 'A Difficult Decision',
    'Asking a friend for advice about an important decision.',
    [
      ['Daniel', 'Ich habe ein Jobangebot in einer anderen Stadt bekommen.', 'I have received a job offer in another city.'],
      ['Sophie', 'Das klingt interessant. Warum bist du unsicher?', 'That sounds interesting. Why are you uncertain?'],
      ['Daniel', 'Die Stelle bietet bessere Entwicklungsmöglichkeiten, aber ich müsste meine Familie zurücklassen.', 'The position offers better development opportunities, but I would have to leave my family behind.'],
      ['Sophie', 'Wie oft könntest du sie besuchen?', 'How often could you visit them?'],
      ['Daniel', 'Wahrscheinlich nur einmal im Monat.', 'Probably only once a month.'],
      ['Sophie', 'Hast du mit deiner Familie darüber gesprochen?', 'Have you discussed it with your family?'],
      ['Daniel', 'Ja. Sie unterstützen mich, aber die Entscheidung fällt mir trotzdem schwer.', 'Yes. They support me, but the decision is still difficult for me.'],
      ['Sophie', 'Vielleicht solltest du langfristige Vorteile und persönliche Nachteile miteinander vergleichen.', 'Perhaps you should compare the long-term benefits and personal disadvantages.'],
    ],
    [
      ['das Jobangebot', 'job offer', 'JOB-an-GAY-boht'],
      ['die Entwicklungsmöglichkeit', 'development opportunity', 'ent-VIK-loongs-mUR-glikh-kite'],
      ['zurücklassen', 'to leave behind', 'tsoo-ROOK-las-en'],
      ['unterstützen', 'to support', 'OON-ter-shtoot-sen'],
      ['miteinander vergleichen', 'to compare with each other', 'MIT-ein-AN-der fair-GLY-khen'],
    ],
    'Warum ist Daniel unsicher?',
    ['Das Gehalt ist zu niedrig', 'Er müsste seine Familie zurücklassen', 'Die Stelle ist befristet', 'Er kennt die Sprache nicht'],
    1,
    'Describe a difficult decision and explain the advantages and disadvantages of each option.'
  ),

  makeConversation(
    'b1-08', 'B1', 'Technology in Everyday Life',
    'Discussing how technology affects daily routines.',
    [
      ['Nina', 'Kannst du dir deinen Alltag ohne Smartphone vorstellen?', 'Can you imagine your daily life without a smartphone?'],
      ['Leon', 'Ehrlich gesagt wäre das ziemlich schwierig.', 'To be honest, that would be quite difficult.'],
      ['Nina', 'Warum benutzt du es so häufig?', 'Why do you use it so often?'],
      ['Leon', 'Ich organisiere damit meine Termine, kommuniziere mit Freunden und erledige Bankgeschäfte.', 'I organise my appointments with it, communicate with friends and carry out banking transactions.'],
      ['Nina', 'Findest du nicht, dass wir dadurch manchmal zu abhängig werden?', 'Do you not think that we sometimes become too dependent because of it?'],
      ['Leon', 'Doch, besonders wenn man ständig soziale Medien kontrolliert.', 'Yes, especially when people constantly check social media.'],
      ['Nina', 'Ich versuche deshalb, mein Handy abends eine Stunde lang nicht zu benutzen.', 'That is why I try not to use my phone for an hour in the evening.'],
      ['Leon', 'Das sollte ich auch ausprobieren.', 'I should try that too.'],
    ],
    [
      ['sich vorstellen', 'to imagine', 'zikh FOR-shtel-en'],
      ['der Alltag', 'everyday life', 'dair AHL-tahk'],
      ['erledigen', 'to take care of / complete', 'air-LAY-dig-en'],
      ['abhängig', 'dependent', 'AP-heng-ikh'],
      ['ausprobieren', 'to try out', 'OWS-proh-BEE-ren'],
    ],
    'Was versucht Nina abends zu vermeiden?',
    ['Fernsehen', 'Ihr Smartphone zu benutzen', 'Kochen', 'Musik zu hören'],
    1,
    'Discuss how smartphones help people and what problems excessive use can cause.'
  ),

  makeConversation(
    'b1-09', 'B1', 'Cultural Differences',
    'Talking about adapting to a different culture.',
    [
      ['Amir', 'Seit ich hier wohne, habe ich einige kulturelle Unterschiede bemerkt.', 'Since I have lived here, I have noticed some cultural differences.'],
      ['Clara', 'Welche Unterschiede sind dir besonders aufgefallen?', 'Which differences have you particularly noticed?'],
      ['Amir', 'Zum Beispiel legen die Menschen großen Wert auf Pünktlichkeit.', 'For example, people place great importance on punctuality.'],
      ['Clara', 'Ja, das stimmt. Pünktlichkeit gilt hier als Zeichen von Respekt.', 'Yes, that is true. Punctuality is considered a sign of respect here.'],
      ['Amir', 'In meiner Heimat ist man bei privaten Treffen manchmal etwas flexibler.', 'In my home country, people are sometimes a little more flexible at private gatherings.'],
      ['Clara', 'Interessant. Gab es etwas, woran du dich erst gewöhnen musstest?', 'Interesting. Was there anything you had to get used to?'],
      ['Amir', 'Ja, die direkten Kommunikationsformen waren anfangs ungewohnt.', 'Yes, direct communication styles were unfamiliar at first.'],
      ['Clara', 'Mit der Zeit versteht man solche Unterschiede besser.', 'With time, one understands such differences better.'],
    ],
    [
      ['der Unterschied', 'difference', 'OON-ter-sheed'],
      ['auffallen', 'to stand out / be noticed', 'OWF-fal-en'],
      ['die Pünktlichkeit', 'punctuality', 'POONGKT-likh-kite'],
      ['das Zeichen', 'sign', 'TSY-khen'],
      ['sich gewöhnen an', 'to get used to', 'zikh geh-VUR-nen an'],
    ],
    'Was war für Amir anfangs ungewohnt?',
    ['Das Essen', 'Direkte Kommunikationsformen', 'Das Wetter', 'Die öffentlichen Verkehrsmittel'],
    1,
    'Describe a cultural difference you have experienced and explain how you adapted.'
  ),

  makeConversation(
    'b1-10', 'B1', 'Preparing for an Examination',
    'Discussing an effective study plan.',
    [
      ['Miriam', 'Wie läuft deine Vorbereitung auf die Prüfung?', 'How is your exam preparation going?'],
      ['Jonas', 'Ganz gut, aber der Lernstoff ist umfangreicher als erwartet.', 'Quite well, but the study material is more extensive than expected.'],
      ['Miriam', 'Wie teilst du deine Lernzeit ein?', 'How do you divide your study time?'],
      ['Jonas', 'Ich lerne jeden Abend zwei Stunden und wiederhole am Wochenende die wichtigsten Themen.', 'I study for two hours every evening and review the most important topics at the weekend.'],
      ['Miriam', 'Machst du zwischendurch Pausen?', 'Do you take breaks in between?'],
      ['Jonas', 'Ja, nach jeweils fünfundvierzig Minuten mache ich eine kurze Pause.', 'Yes, after every forty-five minutes I take a short break.'],
      ['Miriam', 'Übst du auch mit alten Prüfungsfragen?', 'Do you also practise with old exam questions?'],
      ['Jonas', 'Ja, dadurch kann ich besser einschätzen, welche Themen ich noch lernen muss.', 'Yes, that helps me assess which topics I still need to study.'],
    ],
    [
      ['die Vorbereitung', 'preparation', 'FOR-beh-RY-toong'],
      ['der Lernstoff', 'study material', 'LAIRN-shtof'],
      ['umfangreich', 'extensive', 'OOM-fahng-rykh'],
      ['wiederholen', 'to revise / repeat', 'VEE-der-hoh-len'],
      ['einschätzen', 'to assess', 'EYN-shayt-sen'],
    ],
    'Wie lange lernt Jonas jeden Abend?',
    ['Eine Stunde', 'Zwei Stunden', 'Drei Stunden', 'Vier Stunden'],
    1,
    'Explain how you prepare for an important examination or professional certification.'
  ),

  makeConversation(
    'b1-11', 'B1', 'Volunteering in the Community',
    'Discussing opportunities to volunteer.',
    [
      ['Sara', 'Ich möchte mich ehrenamtlich engagieren, weiß aber noch nicht genau wo.', 'I want to volunteer, but I do not yet know exactly where.'],
      ['David', 'Welche Bereiche interessieren dich?', 'Which areas interest you?'],
      ['Sara', 'Ich arbeite gern mit Kindern und würde auch älteren Menschen helfen.', 'I enjoy working with children and would also like to help older people.'],
      ['David', 'In unserem Stadtteil gibt es eine Organisation, die Nachhilfe anbietet.', 'There is an organisation in our neighbourhood that offers tutoring.'],
      ['Sara', 'Das klingt interessant. Braucht man dafür besondere Qualifikationen?', 'That sounds interesting. Do you need special qualifications for that?'],
      ['David', 'Nicht unbedingt. Geduld und Zuverlässigkeit sind besonders wichtig.', 'Not necessarily. Patience and reliability are particularly important.'],
      ['Sara', 'Wie kann ich mich anmelden?', 'How can I register?'],
      ['David', 'Du kannst nächste Woche zu einem Informationsabend kommen.', 'You can attend an information evening next week.'],
    ],
    [
      ['ehrenamtlich', 'voluntary', 'EH-ren-ahmt-likh'],
      ['sich engagieren', 'to get involved', 'zikh ahng-eh-ZHEER-en'],
      ['der Stadtteil', 'district / neighbourhood', 'SHTAHT-tile'],
      ['die Nachhilfe', 'tutoring', 'NAHKH-hil-feh'],
      ['die Zuverlässigkeit', 'reliability', 'tsoo-fair-LESS-ikh-kite'],
    ],
    'Was bietet die Organisation an?',
    ['Sprachreisen', 'Nachhilfe', 'Sportkurse', 'Berufsberatung'],
    1,
    'Explain how you could contribute to your local community through volunteering.'
  ),

  makeConversation(
    'b1-12', 'B1', 'Healthy Lifestyle',
    'Discussing exercise, nutrition and daily habits.',
    [
      ['Laura', 'Ich fühle mich in letzter Zeit oft müde.', 'I have often been feeling tired recently.'],
      ['Max', 'Vielleicht solltest du deinen Tagesablauf etwas verändern.', 'Perhaps you should change your daily routine a little.'],
      ['Laura', 'Was würdest du empfehlen?', 'What would you recommend?'],
      ['Max', 'Versuche, regelmäßig Sport zu treiben und ausreichend zu schlafen.', 'Try to exercise regularly and get enough sleep.'],
      ['Laura', 'Ich sitze den ganzen Tag im Büro. Das macht es schwierig.', 'I sit in the office all day. That makes it difficult.'],
      ['Max', 'Du könntest in der Mittagspause spazieren gehen.', 'You could go for a walk during your lunch break.'],
      ['Laura', 'Das wäre machbar. Ich sollte auch mehr Wasser trinken.', 'That would be manageable. I should also drink more water.'],
      ['Max', 'Genau. Kleine Gewohnheiten können langfristig viel bewirken.', 'Exactly. Small habits can have a big effect in the long term.'],
    ],
    [
      ['der Tagesablauf', 'daily routine', 'TAH-ges-OWF-lowf'],
      ['ausreichend', 'sufficiently', 'OWS-ry-khent'],
      ['regelmäßig', 'regularly', 'RAY-gel-may-sikh'],
      ['machbar', 'manageable', 'MAHKH-bar'],
      ['langfristig', 'in the long term', 'LAHNG-fris-tikh'],
    ],
    'Was könnte Laura in der Mittagspause machen?',
    ['Schlafen', 'Spazieren gehen', 'Einkaufen gehen', 'Länger arbeiten'],
    1,
    'Describe your lifestyle and identify two habits you could improve.'
  ),

  makeConversation(
    'b1-13', 'B1', 'Planning a Business Project',
    'Discussing responsibilities and deadlines in a project.',
    [
      ['Projektleiter', 'Wir müssen den Zeitplan für unser neues Projekt festlegen.', 'We need to establish the schedule for our new project.'],
      ['Mitarbeiterin', 'Welche Aufgaben sollen zuerst erledigt werden?', 'Which tasks should be completed first?'],
      ['Projektleiter', 'Zunächst müssen wir die Anforderungen sammeln und analysieren.', 'First, we need to collect and analyse the requirements.'],
      ['Mitarbeiterin', 'Wer ist für die technische Umsetzung verantwortlich?', 'Who is responsible for the technical implementation?'],
      ['Projektleiter', 'Das übernimmt Daniel. Du koordinierst die Kommunikation mit dem Kunden.', 'Daniel will take care of that. You will coordinate communication with the client.'],
      ['Mitarbeiterin', 'Bis wann müssen wir den ersten Entwurf vorlegen?', 'By when must we submit the first draft?'],
      ['Projektleiter', 'Spätestens bis zum Ende des Monats.', 'By the end of the month at the latest.'],
      ['Mitarbeiterin', 'Gut. Dann erstelle ich eine Übersicht aller Aufgaben.', 'Good. Then I will create an overview of all the tasks.'],
    ],
    [
      ['der Zeitplan', 'schedule', 'TSITE-plahn'],
      ['festlegen', 'to establish / determine', 'FEST-lay-gen'],
      ['die Anforderung', 'requirement', 'AHN-for-der-oong'],
      ['die Umsetzung', 'implementation', 'OOM-zet-soong'],
      ['der Entwurf', 'draft', 'ent-VOORF'],
    ],
    'Wer koordiniert die Kommunikation mit dem Kunden?',
    ['Daniel', 'Die Projektleiterin', 'Die Mitarbeiterin', 'Der Kunde selbst'],
    2,
    'Explain how you would organise a small project, assign tasks and manage deadlines.'
  ),

  makeConversation(
    'b1-14', 'B1', 'Moving to Another Country',
    'Discussing the practical challenges of relocation.',
    [
      ['Kofi', 'Ich plane, nächstes Jahr in ein anderes Land zu ziehen.', 'I am planning to move to another country next year.'],
      ['Miriam', 'Hast du schon ein bestimmtes Land ausgewählt?', 'Have you already chosen a particular country?'],
      ['Kofi', 'Ich interessiere mich für die Schweiz, weil es dort gute berufliche Möglichkeiten gibt.', 'I am interested in Switzerland because there are good professional opportunities there.'],
      ['Miriam', 'Hast du dich über die Aufenthaltsbestimmungen informiert?', 'Have you informed yourself about the residence regulations?'],
      ['Kofi', 'Ja, aber die Anforderungen unterscheiden sich je nach Aufenthaltszweck.', 'Yes, but the requirements differ depending on the purpose of residence.'],
      ['Miriam', 'Du solltest auch die Lebenshaltungskosten berücksichtigen.', 'You should also take the cost of living into account.'],
      ['Kofi', 'Das mache ich. Besonders die Mieten scheinen ziemlich hoch zu sein.', 'I am doing that. The rents in particular seem quite high.'],
      ['Miriam', 'Eine gründliche Vorbereitung kann viele Schwierigkeiten vermeiden.', 'Thorough preparation can prevent many difficulties.'],
    ],
    [
      ['auswählen', 'to choose', 'OWS-vay-len'],
      ['die Aufenthaltsbestimmung', 'residence regulation', 'OWF-ent-halts-beh-SHTIM-oong'],
      ['der Aufenthaltszweck', 'purpose of residence', 'OWF-ent-halts-tsvek'],
      ['die Lebenshaltungskosten', 'cost of living', 'LAY-bens-hahl-toongs-kos-ten'],
      ['gründlich', 'thorough', 'GROONT-likh'],
    ],
    'Warum interessiert sich Kofi für die Schweiz?',
    ['Wegen des Wetters', 'Wegen der beruflichen Möglichkeiten', 'Wegen seiner Familie', 'Wegen der niedrigen Mieten'],
    1,
    'Discuss moving abroad. Explain your reasons and the practical preparations required.'
  ),

  makeConversation(
    'b1-15', 'B1', 'The Importance of Networking',
    'Discussing professional networking and career development.',
    [
      ['Eva', 'Ich habe gestern an einer beruflichen Netzwerkveranstaltung teilgenommen.', 'I attended a professional networking event yesterday.'],
      ['Jonas', 'Hat es sich gelohnt?', 'Was it worthwhile?'],
      ['Eva', 'Auf jeden Fall. Ich habe mehrere Menschen aus meiner Branche kennengelernt.', 'Definitely. I met several people from my industry.'],
      ['Jonas', 'Wie bist du mit ihnen ins Gespräch gekommen?', 'How did you start talking to them?'],
      ['Eva', 'Ich habe Fragen zu ihren Projekten gestellt und von meinen eigenen Erfahrungen erzählt.', 'I asked questions about their projects and talked about my own experiences.'],
      ['Jonas', 'Hast du Kontaktdaten ausgetauscht?', 'Did you exchange contact details?'],
      ['Eva', 'Ja, wir haben uns auch auf einer beruflichen Plattform vernetzt.', 'Yes, we also connected on a professional platform.'],
      ['Jonas', 'Vielleicht sollte ich beim nächsten Mal auch teilnehmen.', 'Perhaps I should attend next time too.'],
    ],
    [
      ['die Netzwerkveranstaltung', 'networking event', 'NETS-vairk-er-SHTAL-toong'],
      ['die Branche', 'industry', 'BRANG-kheh'],
      ['ins Gespräch kommen', 'to start a conversation', 'ins geh-SHPREKH KOM-en'],
      ['austauschen', 'to exchange', 'OWS-tow-shen'],
      ['sich vernetzen', 'to network', 'zikh fair-NETS-en'],
    ],
    'Was hat Eva bei der Veranstaltung gemacht?',
    ['Sie hat einen Vortrag gehalten', 'Sie hat Menschen aus ihrer Branche kennengelernt', 'Sie hat einen Job angenommen', 'Sie hat eine Prüfung abgelegt'],
    1,
    'Describe how professional networking can help someone find opportunities.'
  ),

  makeConversation(
    'b1-16', 'B1', 'Dealing with Customer Complaints',
    'Responding professionally to an unhappy customer.',
    [
      ['Kundin', 'Ich bin mit dem Service überhaupt nicht zufrieden.', 'I am not satisfied with the service at all.'],
      ['Mitarbeiter', 'Es tut mir leid, dass Sie diese Erfahrung gemacht haben.', 'I am sorry that you had this experience.'],
      ['Kundin', 'Ich habe bereits zweimal angerufen, aber niemand hat mein Problem gelöst.', 'I have already called twice, but nobody has solved my problem.'],
      ['Mitarbeiter', 'Ich verstehe Ihren Ärger. Darf ich zunächst Ihre Kundennummer haben?', 'I understand your frustration. May I first have your customer number?'],
      ['Kundin', 'Natürlich. Sie lautet 45821.', 'Of course. It is 45821.'],
      ['Mitarbeiter', 'Vielen Dank. Ich werde den bisherigen Verlauf überprüfen.', 'Thank you. I will review the previous history.'],
      ['Kundin', 'Ich erwarte diesmal eine konkrete Lösung.', 'This time I expect a concrete solution.'],
      ['Mitarbeiter', 'Selbstverständlich. Ich werde mich persönlich darum kümmern.', 'Certainly. I will personally take care of it.'],
    ],
    [
      ['zufrieden', 'satisfied', 'tsoo-FREE-den'],
      ['die Erfahrung', 'experience', 'air-FAH-roong'],
      ['der Ärger', 'frustration / annoyance', 'AIR-ger'],
      ['der Verlauf', 'history / course of events', 'fair-LOWF'],
      ['konkret', 'specific / concrete', 'kon-KRAYT'],
    ],
    'Was erwartet die Kundin?',
    ['Eine Entschuldigung per Post', 'Eine konkrete Lösung', 'Einen neuen Mitarbeiter', 'Einen Rabatt auf alle Produkte'],
    1,
    'Role-play a customer complaint. Respond calmly, acknowledge the issue and propose a solution.'
  ),

  makeConversation(
    'b1-17', 'B1', 'Social Media and Privacy',
    'Discussing privacy concerns on social platforms.',
    [
      ['Mila', 'Ich überlege, weniger persönliche Informationen online zu teilen.', 'I am considering sharing less personal information online.'],
      ['Noah', 'Gab es einen bestimmten Grund dafür?', 'Was there a particular reason for that?'],
      ['Mila', 'Ich habe gelesen, dass viele Anwendungen Daten sammeln, ohne dass Nutzer genau wissen, wofür.', 'I read that many applications collect data without users knowing exactly what it is used for.'],
      ['Noah', 'Das ist tatsächlich ein wichtiges Thema.', 'That is indeed an important issue.'],
      ['Mila', 'Ich überprüfe inzwischen regelmäßig meine Datenschutzeinstellungen.', 'I now check my privacy settings regularly.'],
      ['Noah', 'Benutzt du auch unterschiedliche Passwörter?', 'Do you also use different passwords?'],
      ['Mila', 'Ja, und ich aktiviere, wenn möglich, die Zwei-Faktor-Authentifizierung.', 'Yes, and I activate two-factor authentication whenever possible.'],
      ['Noah', 'Das sind sinnvolle Maßnahmen.', 'Those are sensible measures.'],
    ],
    [
      ['die Privatsphäre', 'privacy', 'pree-VAHT-sfay-reh'],
      ['die Anwendung', 'application', 'AHN-ven-doong'],
      ['Daten sammeln', 'to collect data', 'DAH-ten ZAM-eln'],
      ['die Datenschutzeinstellung', 'privacy setting', 'DAH-ten-shoots-EYN-shtel-oong'],
      ['die Authentifizierung', 'authentication', 'ow-ten-tee-fee-TSEE-roong'],
    ],
    'Was überprüft Mila regelmäßig?',
    ['Ihre E-Mails', 'Ihre Datenschutzeinstellungen', 'Ihre Kontakte', 'Ihre Fotos'],
    1,
    'Discuss online privacy and explain how people can protect their personal information.'
  ),

  makeConversation(
    'b1-18', 'B1', 'Choosing a University Course',
    'Comparing different university programmes.',
    [
      ['Sarah', 'Ich kann mich nicht entscheiden, welchen Studiengang ich wählen soll.', 'I cannot decide which degree programme I should choose.'],
      ['Felix', 'Welche Fächer interessieren dich?', 'Which subjects interest you?'],
      ['Sarah', 'Ich schwanke zwischen Informatik und Betriebswirtschaft.', 'I am undecided between computer science and business administration.'],
      ['Felix', 'Hast du dir die Studieninhalte genauer angesehen?', 'Have you looked at the course content more closely?'],
      ['Sarah', 'Ja. Informatik ist technisch anspruchsvoller, aber die Berufsaussichten sind interessant.', 'Yes. Computer science is more technically demanding, but the career prospects are interesting.'],
      ['Felix', 'Und was gefällt dir an Betriebswirtschaft?', 'And what do you like about business administration?'],
      ['Sarah', 'Dort könnte ich später in verschiedenen Branchen arbeiten.', 'There I could later work in different industries.'],
      ['Felix', 'Vielleicht helfen dir Informationsveranstaltungen bei der Entscheidung.', 'Perhaps information events will help you make the decision.'],
    ],
    [
      ['der Studiengang', 'degree programme', 'SHTOO-dee-en-gahng'],
      ['schwanken zwischen', 'to be undecided between', 'SHVANG-ken TSVISH-en'],
      ['der Studieninhalt', 'course content', 'SHTOO-dee-en-in-hahlt'],
      ['anspruchsvoll', 'demanding', 'AHN-shprooks-fol'],
      ['die Berufsaussicht', 'career prospect', 'beh-ROOFS-ows-zikht'],
    ],
    'Zwischen welchen Fächern schwankt Sarah?',
    ['Medizin und Recht', 'Informatik und Betriebswirtschaft', 'Biologie und Chemie', 'Kunst und Musik'],
    1,
    'Compare two courses of study and explain which one you would choose.'
  ),

  makeConversation(
    'b1-19', 'B1', 'Organising a Community Event',
    'Planning a local cultural event.',
    [
      ['Organisatorin', 'Wir sollten mit der Planung unseres Nachbarschaftsfestes beginnen.', 'We should begin planning our neighbourhood festival.'],
      ['Helfer', 'Einverstanden. Wie viele Besucher erwarten wir?', 'Agreed. How many visitors are we expecting?'],
      ['Organisatorin', 'Ungefähr zweihundert. Deshalb brauchen wir ausreichend Platz.', 'Approximately two hundred. Therefore, we need enough space.'],
      ['Helfer', 'Können wir den Park nutzen?', 'Can we use the park?'],
      ['Organisatorin', 'Dafür müssen wir zuerst eine Genehmigung beantragen.', 'For that, we first need to apply for permission.'],
      ['Helfer', 'Wer kümmert sich um Musik und Verpflegung?', 'Who will take care of music and catering?'],
      ['Organisatorin', 'Ich übernehme die Musik. Kannst du die örtlichen Restaurants kontaktieren?', 'I will take care of the music. Can you contact the local restaurants?'],
      ['Helfer', 'Natürlich. Außerdem sollten wir Werbung in sozialen Medien machen.', 'Of course. We should also advertise on social media.'],
    ],
    [
      ['die Nachbarschaft', 'neighbourhood', 'NAHKH-bar-shaft'],
      ['der Besucher', 'visitor', 'beh-ZOO-kher'],
      ['die Genehmigung', 'permission / authorisation', 'geh-NAY-mi-goong'],
      ['die Verpflegung', 'catering / refreshments', 'fair-PFLEH-goong'],
      ['örtlich', 'local', 'URT-likh'],
    ],
    'Wie viele Besucher werden erwartet?',
    ['Etwa fünfzig', 'Etwa hundert', 'Etwa zweihundert', 'Etwa fünfhundert'],
    2,
    'Plan a community event and discuss the venue, permissions, budget and responsibilities.'
  ),

  makeConversation(
    'b1-20', 'B1', 'Dealing with Unexpected Problems',
    'Finding a solution after a travel disruption.',
    [
      ['Reisende', 'Unser Zug wurde gestrichen. Was machen wir jetzt?', 'Our train has been cancelled. What do we do now?'],
      ['Begleiter', 'Wir sollten zuerst am Informationsschalter nachfragen.', 'We should first ask at the information desk.'],
      ['Reisende', 'Ich hoffe, es gibt noch eine alternative Verbindung.', 'I hope there is still an alternative connection.'],
      ['Begleiter', 'Laut der Anzeige fährt in vierzig Minuten ein anderer Zug.', 'According to the display, another train leaves in forty minutes.'],
      ['Reisende', 'Müssen wir dafür zusätzliche Fahrkarten kaufen?', 'Do we have to buy additional tickets for that?'],
      ['Begleiter', 'Das sollten wir überprüfen. Vielleicht gilt unsere Fahrkarte auch für diesen Zug.', 'We should check that. Perhaps our ticket is also valid for this train.'],
      ['Reisende', 'Gut, dann verlieren wir wenigstens nicht den ganzen Tag.', 'Good, then at least we will not lose the entire day.'],
      ['Begleiter', 'Genau. Wir sollten ruhig bleiben und die Möglichkeiten vergleichen.', 'Exactly. We should remain calm and compare the options.'],
    ],
    [
      ['streichen', 'to cancel', 'SHTRY-khen'],
      ['der Informationsschalter', 'information desk', 'in-for-mah-TSEE-oh ns-shal-ter'],
      ['die Verbindung', 'connection', 'fair-BIN-doong'],
      ['zusätzlich', 'additional', 'tsoo-ZETZ-likh'],
      ['gültig', 'valid', 'GOOL-tikh'],
    ],
    'Wann fährt der alternative Zug?',
    ['In zwanzig Minuten', 'In dreißig Minuten', 'In vierzig Minuten', 'In einer Stunde'],
    2,
    'Describe an unexpected travel problem and explain how you would find an alternative.'
  ),

  makeConversation(
    'b1-21', 'B1', 'Work-Life Balance',
    'Discussing how to balance professional and personal responsibilities.',
    [
      ['Tina', 'In letzter Zeit habe ich das Gefühl, dass meine Arbeit mein Privatleben bestimmt.', 'Recently I have felt that my work determines my private life.'],
      ['Robert', 'Arbeitest du häufig länger als geplant?', 'Do you often work longer than planned?'],
      ['Tina', 'Ja, und ich beantworte sogar abends noch berufliche Nachrichten.', 'Yes, and I even answer work messages in the evening.'],
      ['Robert', 'Vielleicht solltest du klare Grenzen setzen.', 'Perhaps you should set clear boundaries.'],
      ['Tina', 'Das fällt mir schwer, weil ich niemanden enttäuschen möchte.', 'That is difficult for me because I do not want to disappoint anyone.'],
      ['Robert', 'Trotzdem ist es wichtig, auf deine Gesundheit zu achten.', 'Nevertheless, it is important to look after your health.'],
      ['Tina', 'Du hast recht. Ich werde nach Feierabend öfter offline bleiben.', 'You are right. I will stay offline more often after work.'],
    ],
    [
      ['das Privatleben', 'private life', 'pree-VAHT-lay-ben'],
      ['bestimmen', 'to determine', 'beh-SHTIM-en'],
      ['die Grenze', 'boundary', 'GRENT-seh'],
      ['enttäuschen', 'to disappoint', 'ent-TOY-shen'],
      ['nach Feierabend', 'after work', 'nahkh FY-er-ah-bent'],
    ],
    'Was möchte Tina nach Feierabend verändern?',
    ['Mehr arbeiten', 'Öfter offline bleiben', 'Weniger schlafen', 'Umziehen'],
    1,
    'Explain how people can maintain a healthy balance between work and personal life.'
  ),

  makeConversation(
    'b1-22', 'B1', 'The Benefits of Reading',
    'Discussing reading habits and personal development.',
    [
      ['Lukas', 'Ich habe mir vorgenommen, jeden Monat mindestens ein Buch zu lesen.', 'I have decided to read at least one book every month.'],
      ['Emma', 'Welche Bücher interessieren dich?', 'Which books interest you?'],
      ['Lukas', 'Vor allem Sachbücher über Geschichte, Wissenschaft und persönliche Entwicklung.', 'Mainly non-fiction books about history, science and personal development.'],
      ['Emma', 'Liest du lieber gedruckte Bücher oder digitale Ausgaben?', 'Do you prefer printed books or digital editions?'],
      ['Lukas', 'Gedruckte Bücher. Dabei kann ich mich besser konzentrieren.', 'Printed books. I can concentrate better that way.'],
      ['Emma', 'Ich benutze lieber einen E-Reader, weil ich viele Bücher mitnehmen kann.', 'I prefer using an e-reader because I can carry many books.'],
      ['Lukas', 'Am Ende ist wahrscheinlich entscheidend, dass man regelmäßig liest.', 'In the end, what matters is probably reading regularly.'],
    ],
    [
      ['sich vornehmen', 'to decide / resolve to do something', 'zikh FOR-nay-men'],
      ['mindestens', 'at least', 'MIN-des-tens'],
      ['das Sachbuch', 'non-fiction book', 'ZAHKH-bookh'],
      ['die Ausgabe', 'edition', 'OWS-gah-beh'],
      ['entscheidend', 'decisive / important', 'ent-SHY-dent'],
    ],
    'Welche Bücher liest Lukas besonders gern?',
    ['Romane', 'Krimis', 'Sachbücher', 'Gedichte'],
    2,
    'Discuss your reading preferences and explain how reading can support learning.'
  ),

  makeConversation(
    'b1-23', 'B1', 'Finding Accommodation',
    'Discussing challenges when searching for a place to live.',
    [
      ['Mieter', 'Ich suche seit Wochen eine bezahlbare Wohnung.', 'I have been looking for an affordable apartment for weeks.'],
      ['Freundin', 'Ist es so schwierig, etwas Passendes zu finden?', 'Is it so difficult to find something suitable?'],
      ['Mieter', 'Ja. Die meisten Wohnungen sind entweder zu teuer oder zu weit von meiner Arbeit entfernt.', 'Yes. Most apartments are either too expensive or too far from my workplace.'],
      ['Freundin', 'Hast du dich auch bei Wohnungsgenossenschaften erkundigt?', 'Have you also asked housing cooperatives?'],
      ['Mieter', 'Noch nicht. Ich wusste gar nicht, dass es diese Möglichkeit gibt.', 'Not yet. I did not even know that this possibility existed.'],
      ['Freundin', 'Dort kann die Suche zwar länger dauern, aber die Mieten sind manchmal günstiger.', 'The search can take longer there, but the rents are sometimes cheaper.'],
      ['Mieter', 'Das werde ich ausprobieren. Danke für den Hinweis.', 'I will try that. Thanks for the suggestion.'],
    ],
    [
      ['bezahlbar', 'affordable', 'beh-TSAHL-bar'],
      ['passend', 'suitable', 'PAS-ent'],
      ['entfernt', 'distant', 'ent-FAIRNT'],
      ['die Wohnungsgenossenschaft', 'housing cooperative', 'VOH-noongs-geh-nos-en-shaft'],
      ['der Hinweis', 'suggestion / tip', 'HIN-vyss'],
    ],
    'Warum sind die bisherigen Wohnungen ungeeignet?',
    ['Sie sind zu klein', 'Sie sind zu teuer oder zu weit entfernt', 'Sie haben keine Küche', 'Sie sind möbliert'],
    1,
    'Discuss your priorities when choosing accommodation and explain what makes a property suitable.'
  ),

  makeConversation(
    'b1-24', 'B1', 'News and Current Affairs',
    'Discussing how people follow the news.',
    [
      ['Nora', 'Wie informierst du dich über aktuelle Ereignisse?', 'How do you keep informed about current events?'],
      ['David', 'Ich lese jeden Morgen mehrere Nachrichtenartikel.', 'I read several news articles every morning.'],
      ['Nora', 'Verwendest du auch soziale Medien als Nachrichtenquelle?', 'Do you also use social media as a news source?'],
      ['David', 'Manchmal, aber ich überprüfe wichtige Informationen immer bei seriösen Medien.', 'Sometimes, but I always check important information with reputable media outlets.'],
      ['Nora', 'Das ist wichtig, weil falsche Meldungen schnell verbreitet werden.', 'That is important because false reports spread quickly.'],
      ['David', 'Genau. Man sollte auch darauf achten, wer eine Information veröffentlicht hat.', 'Exactly. People should also pay attention to who published the information.'],
      ['Nora', 'Ich versuche außerdem, unterschiedliche Perspektiven zu berücksichtigen.', 'I also try to consider different perspectives.'],
    ],
    [
      ['das Ereignis', 'event', 'air-AYG-nis'],
      ['die Nachrichtenquelle', 'news source', 'NAHKH-rikh-ten-KVEL-eh'],
      ['seriös', 'reputable', 'zay-ree-URHS'],
      ['die Meldung', 'report / announcement', 'MEL-doong'],
      ['die Perspektive', 'perspective', 'pair-spek-TEE-veh'],
    ],
    'Wie überprüft David wichtige Informationen?',
    ['Er fragt seine Freunde', 'Er prüft sie bei seriösen Medien', 'Er liest nur Kommentare', 'Er ignoriert sie'],
    1,
    'Discuss how you choose reliable news sources and recognise misleading information.'
  ),

  makeConversation(
    'b1-25', 'B1', 'Future Career Goals',
    'Reflecting on professional ambitions and long-term plans.',
    [
      ['Mara', 'Wo möchtest du beruflich in fünf Jahren stehen?', 'Where would you like to be professionally in five years?'],
      ['Felix', 'Ich möchte mehr Verantwortung übernehmen und mich auf Cloud-Technologien spezialisieren.', 'I would like to take on more responsibility and specialise in cloud technologies.'],
      ['Mara', 'Hast du schon einen konkreten Plan dafür?', 'Do you already have a concrete plan for that?'],
      ['Felix', 'Ja. Zuerst möchte ich eine Zertifizierung erwerben und praktische Projekte umsetzen.', 'Yes. First I want to obtain a certification and complete practical projects.'],
      ['Mara', 'Möchtest du später auch ein Team leiten?', 'Would you also like to lead a team later?'],
      ['Felix', 'Vielleicht. Im Moment möchte ich vor allem meine technischen Fähigkeiten vertiefen.', 'Perhaps. At the moment I mainly want to deepen my technical skills.'],
      ['Mara', 'Das ist ein guter Ansatz. Kontinuierliches Lernen ist in diesem Bereich entscheidend.', 'That is a good approach. Continuous learning is essential in this field.'],
    ],
    [
      ['die Verantwortung', 'responsibility', 'fair-ANT-vor-toong'],
      ['sich spezialisieren', 'to specialise', 'zikh shpeh-tsee-ah-lee-ZEE-ren'],
      ['die Zertifizierung', 'certification', 'tser-tee-fee-TSEE-roong'],
      ['umsetzen', 'to implement', 'OOM-zet-sen'],
      ['vertiefen', 'to deepen', 'fair-TEE-fen'],
    ],
    'Was möchte Felix zuerst erwerben?',
    ['Einen Hochschulabschluss', 'Eine Zertifizierung', 'Einen Führerschein', 'Eine Wohnung'],
    1,
    'Describe your professional goals for the next five years and the steps needed to achieve them.'
  ),

];


// =====================================================
// B2 — UPPER-INTERMEDIATE (25 CONVERSATIONS)
// =====================================================

const b2Conversations = [

  makeConversation(
    'b2-01', 'B2', 'Leadership and Management',
    'Discussing effective leadership in a modern organisation.',
    [
      ['Geschäftsführerin', 'Meiner Ansicht nach besteht gute Führung nicht darin, jede Entscheidung selbst zu treffen.', 'In my view, good leadership does not consist of making every decision oneself.'],
      ['Abteilungsleiter', 'Da stimme ich zu. Mitarbeitende sollten ausreichend Verantwortung übernehmen können.', 'I agree. Employees should be able to take on sufficient responsibility.'],
      ['Geschäftsführerin', 'Gleichzeitig müssen klare Ziele und Erwartungen formuliert werden.', 'At the same time, clear goals and expectations must be formulated.'],
      ['Abteilungsleiter', 'Wie können wir sicherstellen, dass alle Beteiligten dieselben Prioritäten verfolgen?', 'How can we ensure that everyone involved pursues the same priorities?'],
      ['Geschäftsführerin', 'Regelmäßige Gespräche und transparente Kommunikation sind dafür entscheidend.', 'Regular discussions and transparent communication are essential for that.'],
      ['Abteilungsleiter', 'Wir sollten auch konstruktives Feedback stärker in unseren Arbeitsalltag integrieren.', 'We should also integrate constructive feedback more strongly into our daily work.'],
      ['Geschäftsführerin', 'Einverstanden. Führungskräfte müssen schließlich auch bereit sein, selbst dazuzulernen.', 'Agreed. After all, managers must also be willing to continue learning themselves.'],
    ],
    [
      ['die Führung', 'leadership', 'FUE-roong'],
      ['die Verantwortung übernehmen', 'to take responsibility', 'fair-ANT-vor-toong oo-ber-NAY-men'],
      ['die Erwartung', 'expectation', 'air-VAR-toong'],
      ['transparent', 'transparent', 'trans-pah-RENT'],
      ['konstruktiv', 'constructive', 'kon-strook-TEEF'],
    ],
    'Was ist laut der Geschäftsführerin entscheidend?',
    ['Strenge Kontrolle', 'Regelmäßige Gespräche und transparente Kommunikation', 'Weniger Verantwortung', 'Mehr Hierarchie'],
    1,
    'Discuss what makes an effective leader and how managers should support their teams.'
  ),

  makeConversation(
    'b2-02', 'B2', 'Artificial Intelligence at Work',
    'Debating the opportunities and risks of AI in professional environments.',
    [
      ['Lea', 'Künstliche Intelligenz verändert bereits zahlreiche Berufsfelder.', 'Artificial intelligence is already changing numerous professional fields.'],
      ['Martin', 'Das stimmt. Viele Routineaufgaben lassen sich inzwischen automatisieren.', 'That is true. Many routine tasks can now be automated.'],
      ['Lea', 'Allerdings stellt sich die Frage, wie sich das auf Arbeitsplätze auswirken wird.', 'However, the question arises as to how this will affect jobs.'],
      ['Martin', 'Einige Tätigkeiten werden wahrscheinlich wegfallen, während gleichzeitig neue Berufsbilder entstehen.', 'Some activities will probably disappear, while new professional roles emerge at the same time.'],
      ['Lea', 'Deshalb halte ich kontinuierliche Weiterbildung für unverzichtbar.', 'That is why I consider continuous professional development indispensable.'],
      ['Martin', 'Neben den wirtschaftlichen Chancen dürfen wir ethische Fragen nicht außer Acht lassen.', 'Alongside the economic opportunities, we must not overlook ethical questions.'],
      ['Lea', 'Insbesondere Datenschutz, Transparenz und menschliche Kontrolle sollten berücksichtigt werden.', 'Privacy, transparency and human oversight in particular should be considered.'],
      ['Martin', 'Letztlich kommt es darauf an, wie verantwortungsvoll wir diese Technologie einsetzen.', 'Ultimately, what matters is how responsibly we use this technology.'],
    ],
    [
      ['künstliche Intelligenz', 'artificial intelligence', 'KOONST-likh-eh in-tel-ee-GENTS'],
      ['automatisieren', 'to automate', 'ow-toh-mah-tee-ZEE-ren'],
      ['das Berufsbild', 'professional profile', 'beh-ROOFS-bilt'],
      ['unverzichtbar', 'indispensable', 'OON-fair-tsikht-bar'],
      ['außer Acht lassen', 'to overlook', 'OWS-er akht LAS-en'],
    ],
    'Welche Themen sollten laut Lea besonders berücksichtigt werden?',
    ['Reisekosten und Werbung', 'Datenschutz, Transparenz und menschliche Kontrolle', 'Bürogestaltung', 'Arbeitskleidung'],
    1,
    'Debate whether AI will create more opportunities than challenges in the workplace.'
  ),

  makeConversation(
    'b2-03', 'B2', 'Entrepreneurship and Risk',
    'Evaluating the challenges of starting a business.',
    [
      ['Gründer', 'Ich spiele mit dem Gedanken, ein eigenes Unternehmen zu gründen.', 'I am considering starting my own company.'],
      ['Beraterin', 'Haben Sie bereits eine Geschäftsidee entwickelt?', 'Have you already developed a business idea?'],
      ['Gründer', 'Ja, ich möchte digitale Dienstleistungen für kleine Unternehmen anbieten.', 'Yes, I would like to offer digital services to small businesses.'],
      ['Beraterin', 'Wie wollen Sie sich von bestehenden Anbietern unterscheiden?', 'How do you intend to distinguish yourself from existing providers?'],
      ['Gründer', 'Ich möchte mich auf persönliche Betreuung und transparente Preise konzentrieren.', 'I want to focus on personal support and transparent pricing.'],
      ['Beraterin', 'Das könnte ein Wettbewerbsvorteil sein. Allerdings sollten Sie Ihre Zielgruppe genauer untersuchen.', 'That could be a competitive advantage. However, you should examine your target group more closely.'],
      ['Gründer', 'Ich werde zunächst eine Marktanalyse durchführen und potenzielle Kunden befragen.', 'I will first conduct market research and interview potential customers.'],
      ['Beraterin', 'Das ist sinnvoll. Vermeiden Sie es, hohe Investitionen zu tätigen, bevor Sie die Nachfrage überprüft haben.', 'That is sensible. Avoid making large investments before you have tested demand.'],
    ],
    [
      ['der Gedanke', 'idea / thought', 'geh-DANG-keh'],
      ['der Anbieter', 'provider', 'AHN-by-ter'],
      ['die Betreuung', 'support / care', 'beh-TROY-oong'],
      ['der Wettbewerbsvorteil', 'competitive advantage', 'VET-beh-VERBS-for-tile'],
      ['die Nachfrage', 'demand', 'NAHKH-frah-geh'],
    ],
    'Was soll der Gründer zuerst durchführen?',
    ['Eine internationale Expansion', 'Eine Marktanalyse', 'Eine große Werbekampagne', 'Eine Firmeneröffnung'],
    1,
    'Present a business idea and explain how you would test whether customers actually need it.'
  ),

  makeConversation(
    'b2-04', 'B2', 'Economic Inequality',
    'Discussing the causes and consequences of economic inequality.',
    [
      ['Sprecherin A', 'Die wirtschaftliche Ungleichheit hat in vielen Gesellschaften erhebliche Auswirkungen.', 'Economic inequality has considerable effects in many societies.'],
      ['Sprecher B', 'Insbesondere der Zugang zu Bildung und bezahlbarem Wohnraum spielt dabei eine wichtige Rolle.', 'Access to education and affordable housing in particular plays an important role.'],
      ['Sprecherin A', 'Menschen aus einkommensschwachen Familien haben häufig schlechtere Ausgangsbedingungen.', 'People from low-income families often have less favourable starting conditions.'],
      ['Sprecher B', 'Allerdings lässt sich das Problem nicht allein durch finanzielle Unterstützung lösen.', 'However, the problem cannot be solved through financial support alone.'],
      ['Sprecherin A', 'Welche Maßnahmen wären Ihrer Meinung nach besonders wirksam?', 'Which measures would be particularly effective in your opinion?'],
      ['Sprecher B', 'Neben gezielten Sozialleistungen sollten hochwertige Bildung und berufliche Weiterbildung gefördert werden.', 'Alongside targeted social benefits, high-quality education and professional training should be promoted.'],
      ['Sprecherin A', 'Entscheidend ist außerdem, dass Menschen tatsächlich Zugang zu diesen Angeboten erhalten.', 'It is also essential that people actually gain access to these opportunities.'],
    ],
    [
      ['die Ungleichheit', 'inequality', 'OON-gleikh-hite'],
      ['einkommensschwach', 'low-income', 'EYN-kom-ens-shvakh'],
      ['die Ausgangsbedingung', 'starting condition', 'OWS-gahngs-beh-DING-oong'],
      ['die Sozialleistung', 'social benefit', 'tsoh-TSEE-ahl-ly-stoong'],
      ['gezielt', 'targeted', 'geh-TSYLT'],
    ],
    'Welche Bereiche sollten laut Sprecher B gefördert werden?',
    ['Tourismus und Unterhaltung', 'Bildung und berufliche Weiterbildung', 'Luxusgüter', 'Sportveranstaltungen'],
    1,
    'Discuss possible causes of inequality and suggest measures that could reduce it.'
  ),

  makeConversation(
    'b2-05', 'B2', 'Negotiating a Salary',
    'Preparing for a salary negotiation.',
    [
      ['Mitarbeiterin', 'Vielen Dank für das Angebot. Bevor ich zusage, würde ich gern über die Vergütung sprechen.', 'Thank you for the offer. Before I accept, I would like to discuss the compensation.'],
      ['Personalchef', 'Natürlich. Welche Gehaltsvorstellung haben Sie?', 'Of course. What salary expectations do you have?'],
      ['Mitarbeiterin', 'Aufgrund meiner Berufserfahrung und der Anforderungen der Position halte ich ein Jahresgehalt von fünfzigtausend Euro für angemessen.', 'Based on my professional experience and the requirements of the position, I consider an annual salary of fifty thousand euros appropriate.'],
      ['Personalchef', 'Das liegt etwas über unserem vorgesehenen Budget.', 'That is slightly above our planned budget.'],
      ['Mitarbeiterin', 'Wäre es möglich, über zusätzliche Leistungen oder eine regelmäßige Gehaltsüberprüfung zu sprechen?', 'Would it be possible to discuss additional benefits or a regular salary review?'],
      ['Personalchef', 'Wir könnten Ihnen eine Weiterbildung finanzieren und nach sechs Monaten eine Gehaltsanpassung prüfen.', 'We could finance further training for you and review a salary adjustment after six months.'],
      ['Mitarbeiterin', 'Das wäre ein konstruktiver Kompromiss. Könnten wir diese Vereinbarung schriftlich festhalten?', 'That would be a constructive compromise. Could we put this agreement in writing?'],
    ],
    [
      ['die Vergütung', 'compensation', 'fair-GOO-toong'],
      ['die Gehaltsvorstellung', 'salary expectation', 'geh-HAHLTS-for-shtel-oong'],
      ['angemessen', 'appropriate', 'AHN-geh-mes-en'],
      ['die Gehaltsanpassung', 'salary adjustment', 'geh-HAHLTS-ahn-pas-oong'],
      ['der Kompromiss', 'compromise', 'kom-proh-MISS'],
    ],
    'Was bietet der Personalchef zusätzlich an?',
    ['Ein Firmenauto', 'Finanzierte Weiterbildung und eine spätere Gehaltsüberprüfung', 'Eine sofortige Beförderung', 'Eine kürzere Arbeitswoche'],
    1,
    'Role-play a salary negotiation. Present evidence for your expectations and discuss alternatives.'
  ),

  makeConversation(
    'b2-06', 'B2', 'Digital Transformation',
    'Discussing organisational change through digital technology.',
    [
      ['Geschäftsführer', 'Wir müssen unsere internen Abläufe stärker digitalisieren.', 'We need to digitise our internal processes more extensively.'],
      ['IT-Leiterin', 'Das ist sinnvoll, allerdings sollten wir zunächst bestehende Schwachstellen identifizieren.', 'That is sensible; however, we should first identify existing weaknesses.'],
      ['Geschäftsführer', 'Welche Bereiche benötigen Ihrer Ansicht nach die dringendste Aufmerksamkeit?', 'Which areas require the most urgent attention in your opinion?'],
      ['IT-Leiterin', 'Vor allem die Datenverwaltung und die Kommunikation zwischen den Abteilungen.', 'Mainly data management and communication between departments.'],
      ['Geschäftsführer', 'Wie können wir sicherstellen, dass die Mitarbeitenden die neuen Systeme akzeptieren?', 'How can we ensure that employees accept the new systems?'],
      ['IT-Leiterin', 'Durch frühzeitige Einbindung, transparente Information und gezielte Schulungen.', 'Through early involvement, transparent information and targeted training.'],
      ['Geschäftsführer', 'Wir sollten außerdem die Auswirkungen auf die Datensicherheit berücksichtigen.', 'We should also consider the effects on data security.'],
      ['IT-Leiterin', 'Selbstverständlich. Sicherheit muss von Anfang an Bestandteil der Planung sein.', 'Certainly. Security must be part of the planning from the beginning.'],
    ],
    [
      ['digitalisieren', 'to digitise', 'dee-gee-tah-lee-ZEE-ren'],
      ['der Ablauf', 'process / procedure', 'OWF-lowf'],
      ['die Schwachstelle', 'weakness / vulnerability', 'SHVAKH-shtel-eh'],
      ['die Datenverwaltung', 'data management', 'DAH-ten-fair-VAHL-toong'],
      ['die Einbindung', 'involvement / integration', 'EYN-bin-doong'],
    ],
    'Welche Bereiche benötigen besondere Aufmerksamkeit?',
    ['Marketing und Verkauf', 'Datenverwaltung und interne Kommunikation', 'Personalfeiern', 'Kantinenbetrieb'],
    1,
    'Explain how an organisation can introduce new technology while supporting its employees.'
  ),

  makeConversation(
    'b2-07', 'B2', 'Freedom of Expression',
    'Discussing the limits and responsibilities of free speech.',
    [
      ['Mara', 'Die Meinungsfreiheit ist ein grundlegendes Element einer demokratischen Gesellschaft.', 'Freedom of expression is a fundamental element of a democratic society.'],
      ['Leon', 'Das sehe ich genauso. Dennoch stellt sich die Frage, wo ihre Grenzen liegen.', 'I see it the same way. Nevertheless, the question arises as to where its limits lie.'],
      ['Mara', 'Meiner Meinung nach darf Kritik nicht mit persönlichen Angriffen oder gezielter Einschüchterung verwechselt werden.', 'In my opinion, criticism should not be confused with personal attacks or deliberate intimidation.'],
      ['Leon', 'Andererseits besteht die Gefahr, dass zu weit gefasste Einschränkungen legitime Kritik verhindern.', 'On the other hand, there is a risk that overly broad restrictions prevent legitimate criticism.'],
      ['Mara', 'Deshalb braucht es klare rechtliche Maßstäbe und eine unabhängige Justiz.', 'That is why clear legal standards and an independent judiciary are needed.'],
      ['Leon', 'Zusätzlich trägt jeder Einzelne Verantwortung für die Folgen seiner Äußerungen.', 'In addition, every individual bears responsibility for the consequences of their statements.'],
      ['Mara', 'Eine offene Debatte setzt schließlich voraus, dass unterschiedliche Ansichten respektvoll ausgetauscht werden.', 'After all, open debate requires different views to be exchanged respectfully.'],
    ],
    [
      ['die Meinungsfreiheit', 'freedom of expression', 'MY-noongs-fry-hite'],
      ['grundlegend', 'fundamental', 'GROONT-lay-gent'],
      ['die Einschüchterung', 'intimidation', 'EYN-shookh-ter-oong'],
      ['die Einschränkung', 'restriction', 'EYN-shren-koong'],
      ['die Äußerung', 'statement / expression', 'OY-ser-oong'],
    ],
    'Was setzt eine offene Debatte laut Mara voraus?',
    ['Einheitliche Meinungen', 'Respektvollen Austausch unterschiedlicher Ansichten', 'Das Verbot von Kritik', 'Die Vermeidung öffentlicher Diskussionen'],
    1,
    'Discuss the importance of freedom of expression and explain why it also involves responsibility.'
  ),

  makeConversation(
    'b2-08', 'B2', 'The Future of Education',
    'Evaluating online learning and traditional education.',
    [
      ['Professorin', 'Digitale Lernangebote haben den Zugang zu Bildung erheblich erweitert.', 'Digital learning opportunities have considerably expanded access to education.'],
      ['Student', 'Das stimmt. Allerdings ersetzt ein Onlinekurs nicht automatisch den persönlichen Austausch.', 'That is true. However, an online course does not automatically replace personal interaction.'],
      ['Professorin', 'Welche Vorteile sehen Sie in digitalen Lernformaten?', 'What advantages do you see in digital learning formats?'],
      ['Student', 'Sie ermöglichen zeitliche Flexibilität und erleichtern den Zugang zu internationalen Lernmaterialien.', 'They allow flexibility in scheduling and make international learning materials more accessible.'],
      ['Professorin', 'Und welche Nachteile sollten berücksichtigt werden?', 'And which disadvantages should be considered?'],
      ['Student', 'Nicht alle Lernenden verfügen über eine stabile Internetverbindung oder eine geeignete Lernumgebung.', 'Not all learners have a stable internet connection or a suitable learning environment.'],
      ['Professorin', 'Das ist ein wichtiger Punkt. Bildungstechnologie muss daher inklusiv gestaltet werden.', 'That is an important point. Educational technology must therefore be designed inclusively.'],
    ],
    [
      ['das Lernangebot', 'learning opportunity', 'LAIRN-an-GAY-boht'],
      ['erweitern', 'to expand', 'air-VY-tern'],
      ['der Austausch', 'exchange / interaction', 'OWS-towsh'],
      ['die Lernumgebung', 'learning environment', 'LAIRN-oom-geh-boong'],
      ['inklusiv', 'inclusive', 'in-kloo-ZEEF'],
    ],
    'Welchen Vorteil digitaler Lernformate nennt der Student?',
    ['Sie sind immer kostenlos', 'Sie ermöglichen zeitliche Flexibilität', 'Sie ersetzen alle Lehrkräfte', 'Sie benötigen keine Technik'],
    1,
    'Compare online and classroom learning. Discuss accessibility, flexibility and social interaction.'
  ),

  makeConversation(
    'b2-09', 'B2', 'Climate Policy and Responsibility',
    'Debating the responsibilities of governments and individuals.',
    [
      ['Journalistin', 'Sollten Regierungen strengere Klimaschutzmaßnahmen einführen?', 'Should governments introduce stricter climate protection measures?'],
      ['Experte', 'Grundsätzlich ja, denn freiwillige Maßnahmen allein reichen wahrscheinlich nicht aus.', 'Basically yes, because voluntary measures alone are probably not sufficient.'],
      ['Journalistin', 'Welche Bereiche sollten zuerst berücksichtigt werden?', 'Which areas should be considered first?'],
      ['Experte', 'Energieversorgung, Verkehr und industrielle Produktion haben erhebliches Einsparpotenzial.', 'Energy supply, transport and industrial production have considerable potential for savings.'],
      ['Journalistin', 'Könnten strengere Vorschriften Unternehmen wirtschaftlich belasten?', 'Could stricter regulations place an economic burden on businesses?'],
      ['Experte', 'Kurzfristig möglicherweise. Langfristig können Investitionen in saubere Technologien jedoch neue Märkte schaffen.', 'Possibly in the short term. In the long term, however, investments in clean technologies can create new markets.'],
      ['Journalistin', 'Welche Rolle spielen Verbraucher?', 'What role do consumers play?'],
      ['Experte', 'Sie beeinflussen durch ihre Kaufentscheidungen ebenfalls die Nachfrage.', 'They also influence demand through their purchasing decisions.'],
    ],
    [
      ['der Klimaschutz', 'climate protection', 'KLEE-mah-shoots'],
      ['freiwillig', 'voluntary', 'FRY-vil-likh'],
      ['die Energieversorgung', 'energy supply', 'eh-ner-GEE-fair-ZOR-goong'],
      ['das Einsparpotenzial', 'potential for savings', 'EYN-shpar-po-ten-tsee-AHL'],
      ['die Vorschrift', 'regulation', 'FOR-shrift'],
    ],
    'Welche Bereiche haben laut Experte erhebliches Einsparpotenzial?',
    ['Energie, Verkehr und Industrie', 'Tourismus und Unterhaltung', 'Sport und Kultur', 'Mode und Werbung'],
    0,
    'Discuss how governments, businesses and individuals can contribute to climate protection.'
  ),

  makeConversation(
    'b2-10', 'B2', 'Migration and Integration',
    'Discussing the factors that support successful integration.',
    [
      ['Moderatorin', 'Welche Voraussetzungen sind Ihrer Meinung nach für eine erfolgreiche Integration besonders wichtig?', 'Which conditions are particularly important for successful integration in your opinion?'],
      ['Expertin', 'Sprachkenntnisse, Zugang zum Arbeitsmarkt und gesellschaftliche Teilhabe spielen eine zentrale Rolle.', 'Language skills, access to the labour market and social participation play a central role.'],
      ['Moderatorin', 'Reicht es aus, wenn Neuankömmlinge die Sprache lernen?', 'Is it enough for newcomers to learn the language?'],
      ['Expertin', 'Nein. Integration ist ein gegenseitiger Prozess, an dem auch die Aufnahmegesellschaft beteiligt ist.', 'No. Integration is a mutual process in which the host society is also involved.'],
      ['Moderatorin', 'Welche Verantwortung tragen Arbeitgeber?', 'What responsibility do employers have?'],
      ['Expertin', 'Sie sollten faire Beschäftigungsmöglichkeiten schaffen und Qualifikationen unabhängig von der Herkunft bewerten.', 'They should create fair employment opportunities and assess qualifications regardless of origin.'],
      ['Moderatorin', 'Wie kann die Politik diesen Prozess unterstützen?', 'How can policymakers support this process?'],
      ['Expertin', 'Durch zugängliche Beratungsangebote, Sprachkurse und transparente Verfahren.', 'Through accessible advisory services, language courses and transparent procedures.'],
    ],
    [
      ['die Integration', 'integration', 'in-teh-grah-TSEE-ohn'],
      ['die Teilhabe', 'participation', 'TILE-hah-beh'],
      ['der Neuankömmling', 'newcomer', 'NOY-ahn-kUML-ing'],
      ['die Aufnahmegesellschaft', 'host society', 'OWF-nah-meh-geh-ZEL-shaft'],
      ['die Qualifikation', 'qualification', 'kvah-lee-fee-kah-TSEE-ohn'],
    ],
    'Warum beschreibt die Expertin Integration als gegenseitigen Prozess?',
    ['Weil nur Arbeitgeber verantwortlich sind', 'Weil auch die Aufnahmegesellschaft beteiligt ist', 'Weil Sprache unwichtig ist', 'Weil Integration automatisch geschieht'],
    1,
    'Discuss the responsibilities of newcomers, employers and governments in integration.'
  ),

  makeConversation(
    'b2-11', 'B2', 'Data Protection and Cybersecurity',
    'Discussing organisational responsibility for protecting information.',
    [
      ['IT-Leiter', 'Unsere Organisation verarbeitet täglich große Mengen personenbezogener Daten.', 'Our organisation processes large amounts of personal data every day.'],
      ['Datenschutzbeauftragte', 'Dann müssen technische und organisatorische Schutzmaßnahmen regelmäßig überprüft werden.', 'Then technical and organisational protective measures must be reviewed regularly.'],
      ['IT-Leiter', 'Wir haben bereits Zugriffskontrollen eingeführt. Reicht das aus?', 'We have already introduced access controls. Is that sufficient?'],
      ['Datenschutzbeauftragte', 'Nicht unbedingt. Zusätzlich benötigen wir Schulungen, sichere Sicherungskopien und einen klaren Notfallplan.', 'Not necessarily. In addition, we need training, secure backups and a clear emergency plan.'],
      ['IT-Leiter', 'Wie sollten Mitarbeitende auf verdächtige Nachrichten reagieren?', 'How should employees respond to suspicious messages?'],
      ['Datenschutzbeauftragte', 'Sie sollten keine unbekannten Anhänge öffnen und Vorfälle unverzüglich melden.', 'They should not open unknown attachments and should report incidents immediately.'],
      ['IT-Leiter', 'Wir werden diese Regeln in unsere internen Richtlinien aufnehmen.', 'We will include these rules in our internal policies.'],
    ],
    [
      ['personenbezogen', 'personal / personally identifiable', 'pair-ZOH-nen-beh-tsoh-gen'],
      ['die Zugriffskontrolle', 'access control', 'TSOO-grifs-kon-TROL-eh'],
      ['die Sicherungskopie', 'backup copy', 'ZIKH-er-oongs-koh-pee-eh'],
      ['der Notfallplan', 'emergency plan', 'NOHT-fal-plahn'],
      ['unverzüglich', 'without delay', 'OON-fair-tsoo-glikh'],
    ],
    'Was sollten Mitarbeitende bei verdächtigen Nachrichten vermeiden?',
    ['Passwörter ändern', 'Unbekannte Anhänge öffnen', 'Vorfälle melden', 'Nachfragen stellen'],
    1,
    'Explain how an organisation can improve cybersecurity awareness and protect personal data.'
  ),

  makeConversation(
    'b2-12', 'B2', 'Urbanisation and Housing',
    'Analysing housing pressures in growing cities.',
    [
      ['Stadtplaner', 'In vielen Großstädten ist bezahlbarer Wohnraum zunehmend knapp.', 'In many large cities, affordable housing is increasingly scarce.'],
      ['Journalistin', 'Welche Faktoren tragen zu dieser Entwicklung bei?', 'Which factors contribute to this development?'],
      ['Stadtplaner', 'Bevölkerungswachstum, begrenzte Bauflächen und steigende Baukosten spielen eine wichtige Rolle.', 'Population growth, limited building land and rising construction costs play an important role.'],
      ['Journalistin', 'Kann der Bau neuer Wohnungen das Problem allein lösen?', 'Can building new apartments solve the problem on its own?'],
      ['Stadtplaner', 'Nicht unbedingt. Wir müssen auch bestehende Gebäude besser nutzen und den öffentlichen Verkehr ausbauen.', 'Not necessarily. We must also make better use of existing buildings and expand public transport.'],
      ['Journalistin', 'Welche Rolle könnten Gemeinden übernehmen?', 'What role could municipalities play?'],
      ['Stadtplaner', 'Sie können langfristige Entwicklungspläne erstellen und soziale Wohnbauprojekte fördern.', 'They can create long-term development plans and promote social housing projects.'],
    ],
    [
      ['die Urbanisierung', 'urbanisation', 'oor-bah-nee-ZEE-roong'],
      ['knapp', 'scarce', 'knap'],
      ['das Bevölkerungswachstum', 'population growth', 'beh-FUL-ker-oongs-vakh-stoom'],
      ['die Baufläche', 'building land', 'BOW-flay-kheh'],
      ['der Wohnbau', 'housing construction', 'VOHN-bow'],
    ],
    'Welche Faktoren tragen zur Wohnraumknappheit bei?',
    ['Niedrige Nachfrage', 'Bevölkerungswachstum und steigende Baukosten', 'Weniger Verkehr', 'Geringe Lebenshaltungskosten'],
    1,
    'Discuss why housing is becoming expensive in some cities and suggest possible solutions.'
  ),

  makeConversation(
    'b2-13', 'B2', 'Corporate Social Responsibility',
    'Discussing the social and environmental responsibilities of businesses.',
    [
      ['Geschäftsführerin', 'Unternehmen sollten nicht ausschließlich nach kurzfristigem Gewinn streben.', 'Companies should not pursue short-term profit exclusively.'],
      ['Berater', 'Das sehe ich ähnlich. Nachhaltige Geschäftspraktiken können langfristig auch wirtschaftliche Vorteile bringen.', 'I see it similarly. Sustainable business practices can also bring economic benefits in the long term.'],
      ['Geschäftsführerin', 'Wie lässt sich gesellschaftliche Verantwortung konkret umsetzen?', 'How can social responsibility be implemented in practice?'],
      ['Berater', 'Zum Beispiel durch faire Arbeitsbedingungen, transparente Lieferketten und einen bewussten Umgang mit Ressourcen.', 'For example, through fair working conditions, transparent supply chains and responsible use of resources.'],
      ['Geschäftsführerin', 'Wie können Verbraucher erkennen, ob ein Unternehmen glaubwürdig handelt?', 'How can consumers recognise whether a company acts credibly?'],
      ['Berater', 'Unabhängige Prüfungen und nachvollziehbare Berichte können dabei helfen.', 'Independent audits and verifiable reports can help with that.'],
      ['Geschäftsführerin', 'Wir sollten diese Aspekte künftig stärker in unsere Unternehmensstrategie aufnehmen.', 'We should incorporate these aspects more strongly into our corporate strategy in the future.'],
    ],
    [
      ['ausschließlich', 'exclusively', 'OWS-shlees-likh'],
      ['die Geschäftspraxis', 'business practice', 'geh-SHEFTS-prak-tis'],
      ['die Lieferkette', 'supply chain', 'LEE-fer-ket-eh'],
      ['der Ressourcenverbrauch', 'resource consumption', 'reh-ZOOR-sen-fair-browkh'],
      ['nachvollziehbar', 'verifiable / comprehensible', 'NAHKH-fol-tsee-bar'],
    ],
    'Welche Maßnahmen nennt der Berater?',
    ['Faire Arbeitsbedingungen und transparente Lieferketten', 'Höhere Preise ohne Erklärung', 'Weniger Mitarbeiter', 'Mehr Werbung'],
    0,
    'Explain what socially responsible business means and give examples of responsible company behaviour.'
  ),

  makeConversation(
    'b2-14', 'B2', 'Mental Health in the Workplace',
    'Discussing psychological well-being at work.',
    [
      ['Personalmanagerin', 'Wir beobachten, dass die Belastung vieler Mitarbeitender zunimmt.', 'We are observing that the workload and strain of many employees are increasing.'],
      ['Betriebsrat', 'Das hängt möglicherweise mit Personalmangel und unrealistischen Fristen zusammen.', 'That may be connected with staff shortages and unrealistic deadlines.'],
      ['Personalmanagerin', 'Welche Maßnahmen könnten die Situation verbessern?', 'Which measures could improve the situation?'],
      ['Betriebsrat', 'Eine bessere Personalplanung und klare Prioritäten wären ein Anfang.', 'Better workforce planning and clear priorities would be a start.'],
      ['Personalmanagerin', 'Sollten wir auch psychologische Beratungsangebote bereitstellen?', 'Should we also provide psychological counselling services?'],
      ['Betriebsrat', 'Ja, allerdings müssen Mitarbeitende diese Angebote ohne Angst vor Nachteilen nutzen können.', 'Yes, although employees must be able to use these services without fear of disadvantages.'],
      ['Personalmanagerin', 'Wir sollten außerdem Führungskräfte für Warnsignale sensibilisieren.', 'We should also make managers more aware of warning signs.'],
    ],
    [
      ['die Belastung', 'strain / pressure', 'beh-LAS-toong'],
      ['der Personalmangel', 'staff shortage', 'pair-ZOH-nahl-mang-el'],
      ['die Frist', 'deadline', 'frist'],
      ['bereitstellen', 'to provide', 'beh-RYTE-shtel-en'],
      ['sensibilisieren', 'to raise awareness', 'zen-zee-bee-lee-ZEE-ren'],
    ],
    'Was müssen Mitarbeitende bei Beratungsangeboten nicht befürchten?',
    ['Zusätzliche Arbeit', 'Nachteile für ihre berufliche Situation', 'Eine Prüfung', 'Eine Gehaltskürzung'],
    1,
    'Discuss how employers can protect mental health and create a supportive working environment.'
  ),

  makeConversation(
    'b2-15', 'B2', 'The Ethics of Scientific Research',
    'Discussing ethical standards in research.',
    [
      ['Forscherin', 'Wissenschaftlicher Fortschritt darf nicht auf Kosten grundlegender ethischer Prinzipien gehen.', 'Scientific progress must not come at the expense of fundamental ethical principles.'],
      ['Kollege', 'Da stimme ich zu. Besonders bei Studien mit Menschen ist eine informierte Einwilligung unverzichtbar.', 'I agree. In particular, informed consent is indispensable in studies involving people.'],
      ['Forscherin', 'Außerdem müssen mögliche Risiken transparent dargestellt werden.', 'Furthermore, potential risks must be presented transparently.'],
      ['Kollege', 'Wie lässt sich verhindern, dass wirtschaftliche Interessen Forschungsergebnisse beeinflussen?', 'How can we prevent economic interests from influencing research findings?'],
      ['Forscherin', 'Unabhängige Kontrollgremien und die Offenlegung von Interessenkonflikten sind entscheidend.', 'Independent oversight committees and disclosure of conflicts of interest are essential.'],
      ['Kollege', 'Auch negative Ergebnisse sollten veröffentlicht werden.', 'Negative results should also be published.'],
      ['Forscherin', 'Richtig. Andernfalls entsteht ein verzerrtes Bild des tatsächlichen Forschungsstands.', 'Correct. Otherwise, a distorted picture of the actual state of research emerges.'],
    ],
    [
      ['der Fortschritt', 'progress', 'FORT-shrit'],
      ['das Prinzip', 'principle', 'prin-TSEE-p'],
      ['die Einwilligung', 'consent', 'EYN-vil-ig-oong'],
      ['der Interessenkonflikt', 'conflict of interest', 'in-teh-RES-en-kon-flikt'],
      ['verzerrt', 'distorted', 'fair-TSERT'],
    ],
    'Was sollte laut der Forscherin veröffentlicht werden?',
    ['Nur positive Ergebnisse', 'Auch negative Ergebnisse', 'Nur finanzierte Studien', 'Keine Forschungsberichte'],
    1,
    'Discuss why ethics, transparency and independence are important in scientific research.'
  ),

  makeConversation(
    'b2-16', 'B2', 'Tourism and Local Communities',
    'Examining the effects of tourism on residents.',
    [
      ['Moderator', 'Der Tourismus bringt vielen Regionen erhebliche Einnahmen.', 'Tourism brings considerable revenue to many regions.'],
      ['Expertin', 'Das stimmt, allerdings kann ein stark wachsender Besucherstrom auch die lokale Bevölkerung belasten.', 'That is true, although a rapidly growing flow of visitors can also place a burden on the local population.'],
      ['Moderator', 'Welche Probleme entstehen dadurch?', 'What problems arise as a result?'],
      ['Expertin', 'Unter anderem steigende Mieten, überfüllte öffentliche Räume und ein höherer Ressourcenverbrauch.', 'Among other things, rising rents, overcrowded public spaces and higher resource consumption.'],
      ['Moderator', 'Wie könnte nachhaltiger Tourismus aussehen?', 'What might sustainable tourism look like?'],
      ['Expertin', 'Besucher sollten stärker auf lokale Angebote verteilt werden, und Gemeinden müssen an Entscheidungen beteiligt sein.', 'Visitors should be distributed more widely among local attractions, and communities must be involved in decisions.'],
      ['Moderator', 'Damit wäre auch eine gerechtere Verteilung der wirtschaftlichen Vorteile möglich.', 'That would also make a fairer distribution of economic benefits possible.'],
    ],
    [
      ['der Besucherstrom', 'flow of visitors', 'beh-ZOO-kher-shtroom'],
      ['überfüllt', 'overcrowded', 'oo-ber-FUELT'],
      ['der Ressourcenverbrauch', 'resource consumption', 'reh-ZOOR-sen-fair-browkh'],
      ['nachhaltig', 'sustainable', 'NAHKH-hahl-tikh'],
      ['die Verteilung', 'distribution', 'fair-TYE-loong'],
    ],
    'Welche Folgen kann stark wachsender Tourismus haben?',
    ['Sinkende Mieten', 'Überfüllte öffentliche Räume und steigende Mieten', 'Weniger Arbeitsplätze', 'Weniger Besucher'],
    1,
    'Evaluate the benefits and disadvantages of tourism for local communities.'
  ),

  makeConversation(
    'b2-17', 'B2', 'Remote Collaboration Across Borders',
    'Managing an international team working in different time zones.',
    [
      ['Teamleiterin', 'Unser neues Projektteam arbeitet von vier verschiedenen Ländern aus.', 'Our new project team works from four different countries.'],
      ['Entwickler', 'Das bietet viele Perspektiven, macht die Abstimmung aber anspruchsvoller.', 'That offers many perspectives, but makes coordination more demanding.'],
      ['Teamleiterin', 'Wie können wir unnötige Verzögerungen vermeiden?', 'How can we avoid unnecessary delays?'],
      ['Entwickler', 'Wir sollten gemeinsame Arbeitszeiten festlegen und Entscheidungen schriftlich dokumentieren.', 'We should establish shared working hours and document decisions in writing.'],
      ['Teamleiterin', 'Nicht alle Teammitglieder können an jeder Besprechung teilnehmen.', 'Not all team members can attend every meeting.'],
      ['Entwickler', 'Dann sollten wir Aufzeichnungen und Zusammenfassungen bereitstellen.', 'Then we should provide recordings and summaries.'],
      ['Teamleiterin', 'Außerdem brauchen wir klare Zuständigkeiten.', 'We also need clear responsibilities.'],
      ['Entwickler', 'So lässt sich die Zusammenarbeit trotz räumlicher Distanz verbessern.', 'That way, cooperation can be improved despite geographical distance.'],
    ],
    [
      ['die Abstimmung', 'coordination', 'AP-shtim-oong'],
      ['anspruchsvoll', 'demanding', 'AHN-shprooks-fol'],
      ['die Verzögerung', 'delay', 'fair-TSUR-ger-oong'],
      ['dokumentieren', 'to document', 'dok-oo-men-TEE-ren'],
      ['die Zuständigkeit', 'responsibility / area of authority', 'TSOO-shten-dikh-kite'],
    ],
    'Welche Lösung wird für Mitarbeitende vorgeschlagen, die nicht an Meetings teilnehmen können?',
    ['Sie müssen ihre Arbeit unterbrechen', 'Aufzeichnungen und Zusammenfassungen', 'Sie werden aus dem Team entfernt', 'Alle Meetings werden abgesagt'],
    1,
    'Explain how you would manage an international team across different time zones.'
  ),

  makeConversation(
    'b2-18', 'B2', 'Public Transport Investment',
    'Debating investment in public transport infrastructure.',
    [
      ['Stadtrat', 'Wir müssen entscheiden, ob wir mehr Geld in den öffentlichen Verkehr investieren.', 'We must decide whether to invest more money in public transport.'],
      ['Verkehrsexpertin', 'Eine bessere Infrastruktur könnte den Individualverkehr langfristig reduzieren.', 'Better infrastructure could reduce private transport in the long term.'],
      ['Stadtrat', 'Allerdings sind neue Bahnstrecken und Busverbindungen teuer.', 'However, new railway lines and bus connections are expensive.'],
      ['Verkehrsexpertin', 'Das stimmt, aber die gesellschaftlichen Kosten von Staus und Luftverschmutzung sind ebenfalls erheblich.', 'That is true, but the social costs of traffic congestion and air pollution are also considerable.'],
      ['Stadtrat', 'Welche Maßnahmen sollten Priorität haben?', 'Which measures should have priority?'],
      ['Verkehrsexpertin', 'Zunächst sollten stark frequentierte Strecken ausgebaut und ländliche Regionen besser angebunden werden.', 'First, heavily used routes should be expanded and rural regions better connected.'],
      ['Stadtrat', 'Wir müssen außerdem sicherstellen, dass die Preise für alle bezahlbar bleiben.', 'We must also ensure that prices remain affordable for everyone.'],
    ],
    [
      ['die Infrastruktur', 'infrastructure', 'in-frah-shtruk-TOOR'],
      ['der Individualverkehr', 'private transport', 'in-dee-vee-doo-AHL-fair-kair'],
      ['die Luftverschmutzung', 'air pollution', 'LOOFT-fair-shmoots-oong'],
      ['frequentiert', 'heavily used', 'freh-kven-TEERT'],
      ['anbinden', 'to connect', 'AHN-bin-den'],
    ],
    'Welche Regionen sollten besser angebunden werden?',
    ['Touristische Inseln', 'Ländliche Regionen', 'Nur Stadtzentren', 'Industriegebiete allein'],
    1,
    'Discuss whether governments should prioritise public transport over road expansion.'
  ),

  makeConversation(
    'b2-19', 'B2', 'Consumerism and Minimalism',
    'Discussing consumption habits and sustainable lifestyles.',
    [
      ['Nora', 'Ich habe in den letzten Monaten versucht, bewusster einzukaufen.', 'In recent months I have tried to shop more consciously.'],
      ['Felix', 'Was bedeutet das konkret für dich?', 'What does that mean for you in practical terms?'],
      ['Nora', 'Ich kaufe weniger Dinge, achte auf Qualität und überlege vorher, ob ich etwas wirklich brauche.', 'I buy fewer things, pay attention to quality and think beforehand about whether I really need something.'],
      ['Felix', 'Das erinnert an den minimalistischen Lebensstil.', 'That resembles the minimalist lifestyle.'],
      ['Nora', 'Genau. Ich möchte mich weniger von Werbung und kurzfristigen Trends beeinflussen lassen.', 'Exactly. I want to be less influenced by advertising and short-term trends.'],
      ['Felix', 'Allerdings kann bewusster Konsum für Menschen mit geringem Einkommen schwieriger sein.', 'However, conscious consumption can be more difficult for people with low incomes.'],
      ['Nora', 'Das stimmt. Nachhaltige Alternativen müssen auch finanziell zugänglich sein.', 'That is true. Sustainable alternatives must also be financially accessible.'],
    ],
    [
      ['bewusst', 'conscious', 'beh-VOOST'],
      ['der Minimalismus', 'minimalism', 'mee-nee-mah-LIS-moos'],
      ['der Lebensstil', 'lifestyle', 'LAY-bens-shtil'],
      ['beeinflussen', 'to influence', 'beh-EYN-floos-en'],
      ['zugänglich', 'accessible', 'TSOO-geng-likh'],
    ],
    'Was möchte Nora vermeiden?',
    ['Qualitätsprodukte', 'Den Einfluss von Werbung und kurzfristigen Trends', 'Lokale Produkte', 'Gebrauchte Gegenstände'],
    1,
    'Discuss consumer habits and whether buying less can improve quality of life.'
  ),

  makeConversation(
    'b2-20', 'B2', 'Professional Development',
    'Discussing lifelong learning and professional qualifications.',
    [
      ['Mitarbeiter', 'Ich würde gern an einer beruflichen Weiterbildung teilnehmen.', 'I would like to take part in professional development training.'],
      ['Vorgesetzte', 'Welche Kenntnisse möchten Sie erwerben?', 'Which skills would you like to acquire?'],
      ['Mitarbeiter', 'Vor allem Kenntnisse in Cloud-Infrastruktur und IT-Sicherheit.', 'Mainly knowledge of cloud infrastructure and IT security.'],
      ['Vorgesetzte', 'Wie würden diese Kenntnisse Ihrer aktuellen Tätigkeit zugutekommen?', 'How would this knowledge benefit your current role?'],
      ['Mitarbeiter', 'Ich könnte technische Probleme selbstständiger lösen und unsere Systeme besser unterstützen.', 'I could solve technical problems more independently and support our systems better.'],
      ['Vorgesetzte', 'Könnten Sie die Weiterbildung mit Ihrer Arbeitszeit vereinbaren?', 'Could you fit the training around your working hours?'],
      ['Mitarbeiter', 'Ja, das Programm findet größtenteils online statt.', 'Yes, the programme takes place mostly online.'],
      ['Vorgesetzte', 'Dann prüfen wir, ob das Unternehmen die Kosten übernehmen kann.', 'Then we will check whether the company can cover the costs.'],
    ],
    [
      ['die Weiterbildung', 'professional development', 'VY-ter-bild-oong'],
      ['erwerben', 'to acquire', 'air-VAIR-ben'],
      ['die Cloud-Infrastruktur', 'cloud infrastructure', 'KLOWD-in-frah-shtruk-TOOR'],
      ['selbstständig', 'independently', 'ZELBST-shten-dikh'],
      ['die Kosten übernehmen', 'to cover the costs', 'KOS-ten oo-ber-NAY-men'],
    ],
    'Welche Kenntnisse möchte der Mitarbeiter erwerben?',
    ['Buchhaltung und Verkauf', 'Cloud-Infrastruktur und IT-Sicherheit', 'Sprachen und Tourismus', 'Marketing und Design'],
    1,
    'Request professional training from a manager and explain how it will benefit your organisation.'
  ),

  makeConversation(
    'b2-21', 'B2', 'The Role of Journalism',
    'Evaluating the responsibilities of journalists in a digital society.',
    [
      ['Redakteurin', 'Journalismus steht heute unter erheblichem Zeitdruck.', 'Journalism is under considerable time pressure today.'],
      ['Reporter', 'Ja, Nachrichten verbreiten sich in sozialen Medien oft schneller als sie überprüft werden können.', 'Yes, news often spreads on social media faster than it can be verified.'],
      ['Redakteurin', 'Dadurch steigt die Gefahr, ungenaue Informationen zu veröffentlichen.', 'As a result, the risk of publishing inaccurate information increases.'],
      ['Reporter', 'Trotzdem dürfen wir Geschwindigkeit nicht mit Qualität verwechseln.', 'Nevertheless, we must not confuse speed with quality.'],
      ['Redakteurin', 'Welche Standards sollten deshalb besonders geschützt werden?', 'Which standards should therefore be particularly protected?'],
      ['Reporter', 'Quellenprüfung, Unabhängigkeit und eine klare Trennung zwischen Nachricht und Kommentar.', 'Source verification, independence and a clear distinction between news and opinion.'],
      ['Redakteurin', 'Das Vertrauen der Öffentlichkeit hängt letztlich von unserer Glaubwürdigkeit ab.', 'Public trust ultimately depends on our credibility.'],
    ],
    [
      ['der Zeitdruck', 'time pressure', 'TSITE-drook'],
      ['verbreiten', 'to spread', 'fair-BRY-ten'],
      ['ungenau', 'inaccurate', 'OON-geh-now'],
      ['die Quellenprüfung', 'source verification', 'KVEL-en-prooof-oong'],
      ['die Glaubwürdigkeit', 'credibility', 'GLOWB-voor-dikh-kite'],
    ],
    'Wovon hängt das Vertrauen der Öffentlichkeit laut der Redakteurin ab?',
    ['Von der Geschwindigkeit', 'Von der Glaubwürdigkeit', 'Von der Werbung', 'Von der Anzahl der Artikel'],
    1,
    'Discuss how journalists can maintain credibility while reporting rapidly developing events.'
  ),

  makeConversation(
    'b2-22', 'B2', 'Intergenerational Relationships',
    'Discussing communication between younger and older generations.',
    [
      ['Mara', 'Ich finde, dass der Austausch zwischen den Generationen oft unterschätzt wird.', 'I think that exchange between generations is often underestimated.'],
      ['Jonas', 'Das sehe ich auch so. Ältere Menschen verfügen über Erfahrungen, von denen Jüngere profitieren können.', 'I see it the same way. Older people have experiences from which younger people can benefit.'],
      ['Mara', 'Umgekehrt bringen jüngere Generationen häufig neue Perspektiven und technologische Kenntnisse mit.', 'Conversely, younger generations often bring new perspectives and technological knowledge.'],
      ['Jonas', 'Allerdings entstehen manchmal Missverständnisse aufgrund unterschiedlicher Wertvorstellungen.', 'However, misunderstandings sometimes arise because of different values.'],
      ['Mara', 'Deshalb sollte man nicht vorschnell urteilen, sondern miteinander sprechen.', 'That is why one should not judge too quickly, but talk to each other.'],
      ['Jonas', 'Gemeinsame Projekte könnten solche Begegnungen fördern.', 'Joint projects could encourage such encounters.'],
    ],
    [
      ['der Austausch', 'exchange', 'OWS-towsh'],
      ['unterschätzen', 'to underestimate', 'OON-ter-SHET-sen'],
      ['die Perspektive', 'perspective', 'pair-spek-TEE-veh'],
      ['die Wertvorstellung', 'value system', 'VAIRT-for-shtel-oong'],
      ['vorschnell', 'prematurely', 'FOR-shnel'],
    ],
    'Was bringen jüngere Generationen laut Mara häufig mit?',
    ['Nur Berufserfahrung', 'Neue Perspektiven und technologische Kenntnisse', 'Mehr Freizeit', 'Höhere Einkommen'],
    1,
    'Explain how younger and older generations can learn from each other.'
  ),

  makeConversation(
    'b2-23', 'B2', 'Crisis Communication',
    'Discussing how an organisation should communicate during a crisis.',
    [
      ['Geschäftsführerin', 'Wir müssen unsere Mitarbeitenden so schnell wie möglich über die Störung informieren.', 'We need to inform our employees about the disruption as quickly as possible.'],
      ['Kommunikationsleiter', 'Einverstanden. Allerdings sollten wir nur bestätigte Informationen weitergeben.', 'Agreed. However, we should only share confirmed information.'],
      ['Geschäftsführerin', 'Wie gehen wir mit Fragen um, auf die wir noch keine Antwort haben?', 'How do we deal with questions to which we do not yet have answers?'],
      ['Kommunikationsleiter', 'Wir sollten offen erklären, was bekannt ist und was noch untersucht wird.', 'We should openly explain what is known and what is still being investigated.'],
      ['Geschäftsführerin', 'Wer sollte die zentrale Ansprechperson sein?', 'Who should be the main contact person?'],
      ['Kommunikationsleiter', 'Eine klar benannte Person sollte regelmäßige Aktualisierungen veröffentlichen.', 'A clearly designated person should publish regular updates.'],
      ['Geschäftsführerin', 'Wichtig ist, dass unsere Aussagen einheitlich und nachvollziehbar bleiben.', 'It is important that our statements remain consistent and understandable.'],
    ],
    [
      ['die Störung', 'disruption', 'SHTUR-oong'],
      ['bestätigt', 'confirmed', 'beh-SHTAY-tikht'],
      ['weitergeben', 'to pass on', 'VY-ter-GAY-ben'],
      ['die Ansprechperson', 'contact person', 'AHN-shprekh-pair-ZOHN'],
      ['die Aktualisierung', 'update', 'ak-too-ah-lee-ZEE-roong'],
    ],
    'Was sollte die Organisation veröffentlichen?',
    ['Unbestätigte Gerüchte', 'Regelmäßige Aktualisierungen', 'Private Nachrichten', 'Werbeanzeigen'],
    1,
    'Prepare a short crisis communication statement explaining what happened and what actions are being taken.'
  ),

  makeConversation(
    'b2-24', 'B2', 'Workplace Diversity',
    'Discussing inclusion and equal opportunities in organisations.',
    [
      ['Personalberaterin', 'Vielfalt allein garantiert noch keine gerechte Arbeitsumgebung.', 'Diversity alone does not guarantee a fair working environment.'],
      ['Manager', 'Was muss zusätzlich geschehen?', 'What else needs to happen?'],
      ['Personalberaterin', 'Unternehmen müssen sicherstellen, dass alle Mitarbeitenden Zugang zu Entwicklungsmöglichkeiten haben.', 'Companies must ensure that all employees have access to development opportunities.'],
      ['Manager', 'Wie lässt sich unbewusste Benachteiligung reduzieren?', 'How can unconscious disadvantage be reduced?'],
      ['Personalberaterin', 'Durch transparente Auswahlverfahren, klare Kriterien und regelmäßige Überprüfung von Entscheidungen.', 'Through transparent selection procedures, clear criteria and regular review of decisions.'],
      ['Manager', 'Sollten Führungskräfte dafür speziell geschult werden?', 'Should managers receive special training for that?'],
      ['Personalberaterin', 'Ja. Inklusion muss im täglichen Verhalten sichtbar werden und darf nicht nur ein Leitbild bleiben.', 'Yes. Inclusion must become visible in everyday behaviour and must not remain merely a mission statement.'],
    ],
    [
      ['die Vielfalt', 'diversity', 'FEE-lfalt'],
      ['die Benachteiligung', 'disadvantage / discrimination', 'beh-NY-lig-oong'],
      ['das Auswahlverfahren', 'selection procedure', 'OWS-vahl-fair-FAH-ren'],
      ['das Kriterium', 'criterion', 'kree-TAY-ree-oom'],
      ['das Leitbild', 'mission statement', 'LYT-bilt'],
    ],
    'Was muss laut der Personalberaterin zusätzlich zu Vielfalt gewährleistet werden?',
    ['Einheitliche Freizeit', 'Zugang zu Entwicklungsmöglichkeiten für alle', 'Weniger Kommunikation', 'Mehr Hierarchie'],
    1,
    'Discuss how organisations can create an inclusive workplace with equal opportunities.'
  ),

  makeConversation(
    'b2-25', 'B2', 'The Future of Work',
    'Examining how automation and changing skills may reshape employment.',
    [
      ['Moderator', 'Wie wird sich die Arbeitswelt in den kommenden zehn Jahren verändern?', 'How will the world of work change over the next ten years?'],
      ['Zukunftsforscherin', 'Automatisierung und künstliche Intelligenz werden viele Arbeitsabläufe verändern.', 'Automation and artificial intelligence will change many work processes.'],
      ['Moderator', 'Bedeutet das zwangsläufig, dass zahlreiche Arbeitsplätze verschwinden?', 'Does that necessarily mean that numerous jobs will disappear?'],
      ['Zukunftsforscherin', 'Nicht zwangsläufig. Einige Tätigkeiten werden wegfallen, andere werden sich verändern und neue entstehen.', 'Not necessarily. Some activities will disappear, others will change and new ones will emerge.'],
      ['Moderator', 'Welche Fähigkeiten werden besonders wichtig sein?', 'Which skills will be particularly important?'],
      ['Zukunftsforscherin', 'Neben technischem Wissen werden Problemlösung, Kommunikation und Anpassungsfähigkeit entscheidend sein.', 'Alongside technical knowledge, problem-solving, communication and adaptability will be essential.'],
      ['Moderator', 'Wie sollten sich Arbeitnehmer darauf vorbereiten?', 'How should employees prepare for that?'],
      ['Zukunftsforscherin', 'Indem sie kontinuierlich lernen und bereit sind, neue Aufgaben zu übernehmen.', 'By continuing to learn and being willing to take on new tasks.'],
    ],
    [
      ['die Arbeitswelt', 'world of work', 'AR-bites-velt'],
      ['zwangsläufig', 'necessarily', 'TSVANGS-low-fig'],
      ['die Tätigkeit', 'activity / occupation', 'TAY-tikh-kite'],
      ['die Anpassungsfähigkeit', 'adaptability', 'AHN-pas-oongs-fay-ikh-kite'],
      ['übernehmen', 'to take on', 'oo-ber-NAY-men'],
    ],
    'Welche Fähigkeiten werden besonders wichtig sein?',
    ['Nur körperliche Stärke', 'Problemlösung, Kommunikation und Anpassungsfähigkeit', 'Nur Fremdsprachen', 'Ausschließlich Programmierung'],
    1,
    'Discuss how the workplace may change and what people can do to remain professionally relevant.'
  ),

];
const c1Conversations = [
  makeDialogue("c1-01", "C1", "The Future of Work", "Examining structural changes in employment", "Two specialists discuss how technology is reshaping professional life.", [
    ["Claudia", "Die zunehmende Digitalisierung verändert nicht nur einzelne Tätigkeiten, sondern stellt etablierte Beschäftigungsmodelle grundsätzlich infrage.", "Increasing digitalisation is not merely changing individual tasks; it is fundamentally challenging established employment models."],
    ["Martin", "Das sehe ich ähnlich. Allerdings wäre es verkürzt, technologische Innovation ausschließlich als Bedrohung für Arbeitsplätze zu betrachten.", "I see it similarly. However, it would be simplistic to view technological innovation exclusively as a threat to jobs."],
    ["Claudia", "Entscheidend dürfte vielmehr sein, inwieweit Bildungssysteme und Unternehmen auf diesen Wandel vorbereitet sind.", "What is likely to be decisive is the extent to which education systems and companies are prepared for this transformation."],
    ["Martin", "Genau hier liegt eine erhebliche Herausforderung: Qualifikationsprofile verändern sich schneller, als traditionelle Ausbildungsstrukturen darauf reagieren können.", "This is precisely where a major challenge lies: skill profiles are changing faster than traditional training structures can respond."],
    ["Claudia", "Daraus ergibt sich die Notwendigkeit lebenslangen Lernens, das allerdings nicht allein in der Verantwortung der Beschäftigten liegen darf.", "This creates a need for lifelong learning, which must not, however, be the sole responsibility of employees."],
    ["Martin", "Unternehmen und öffentliche Institutionen müssen entsprechende Rahmenbedingungen schaffen und Weiterbildung zugänglich machen.", "Companies and public institutions must create appropriate conditions and make further training accessible."],
    ["Claudia", "Andernfalls besteht die Gefahr, dass bestehende soziale Ungleichheiten durch den technologischen Wandel noch verstärkt werden.", "Otherwise, there is a risk that existing social inequalities will be further reinforced by technological change."],
    ["Martin", "Langfristig wird sich zeigen, ob wir Technologie als Instrument gesellschaftlicher Teilhabe oder als zusätzlichen Faktor der Ausgrenzung gestalten.", "In the long term, it will become clear whether we shape technology as an instrument of social participation or as another factor of exclusion."]
  ], [
    ["grundsätzlich infrage stellen", "to fundamentally question", "groont-zetz-likh in-frah-geh shtel-len"],
    ["verkürzt", "simplistic / oversimplified", "fer-koerts-t"],
    ["das Qualifikationsprofil", "skills profile", "das kva-li-fi-ka-tsyons-pro-feel"],
    ["die Rahmenbedingung", "framework condition", "dee rah-men-buh-ding-oong"],
    ["die Ausgrenzung", "exclusion", "dee ows-grents-oong"]
  ], "What risk does Claudia identify if education and training systems fail to adapt?", ["Existing social inequalities may become stronger.", "All traditional professions will disappear immediately.", "Companies will stop investing in technology."], 0, "Discuss how technological change may reshape employment. Consider education, inequality, responsibility and the role of institutions."),

  makeDialogue("c1-02", "C1", "The Ethics of Artificial Intelligence", "Balancing innovation and accountability", "A researcher and an ethics adviser debate the responsible development of AI.", [
    ["Forscher", "Die Leistungsfähigkeit künstlicher Intelligenz hat sich in den vergangenen Jahren in bemerkenswertem Tempo entwickelt.", "The capabilities of artificial intelligence have developed at a remarkable pace in recent years."],
    ["Ethikberaterin", "Mit den technischen Möglichkeiten wächst allerdings auch die Verantwortung derjenigen, die solche Systeme entwickeln und einsetzen.", "However, with these technical possibilities comes greater responsibility for those who develop and deploy such systems."],
    ["Forscher", "Wir stehen vor der Herausforderung, Innovation nicht durch übermäßige Regulierung auszubremsen.", "We face the challenge of not slowing innovation through excessive regulation."],
    ["Ethikberaterin", "Das ist nachvollziehbar. Dennoch darf wirtschaftliche Wettbewerbsfähigkeit nicht über Grundrechte und gesellschaftliche Interessen gestellt werden.", "That is understandable. Nevertheless, economic competitiveness must not be placed above fundamental rights and social interests."],
    ["Forscher", "Insbesondere bei automatisierten Entscheidungen stellt sich die Frage, wie nachvollziehbar die zugrunde liegenden Prozesse sein müssen.", "With automated decisions in particular, the question arises as to how transparent the underlying processes must be."],
    ["Ethikberaterin", "Transparenz ist unverzichtbar, wenn Betroffene Entscheidungen anfechten und mögliche Diskriminierung erkennen können sollen.", "Transparency is indispensable if affected individuals are to challenge decisions and identify potential discrimination."],
    ["Forscher", "Dann müssen wir technische Prüfverfahren mit unabhängiger Aufsicht verbinden.", "Then we must combine technical testing procedures with independent oversight."],
    ["Ethikberaterin", "Und zwar von Beginn an, nicht erst dann, wenn ein erheblicher Schaden entstanden ist.", "And from the outset, not only after significant harm has occurred."]
  ], [
    ["die Leistungsfähigkeit", "capability / performance", "dee ly-stoongs-fay-ikh-kite"],
    ["ausbremsen", "to slow down / obstruct", "ows-brem-zen"],
    ["die Wettbewerbsfähigkeit", "competitiveness", "dee vet-buh-verps-fay-ikh-kite"],
    ["zugrunde liegend", "underlying", "tsoo-groon-deh lee-gent"],
    ["die Aufsicht", "oversight", "dee owf-zikht"]
  ], "What does the ethics adviser consider essential for responsible AI?", ["Independent oversight and transparency.", "Avoiding all technological development.", "Allowing companies to regulate themselves without scrutiny."], 0, "Debate how AI developers should balance innovation, commercial interests, fundamental rights and public accountability."),

  makeDialogue("c1-03", "C1", "Academic Freedom", "Defending independent research", "Two academics discuss the relationship between research institutions and political influence.", [
    ["Professorin", "Die Unabhängigkeit wissenschaftlicher Forschung ist eine wesentliche Voraussetzung für gesellschaftlichen Fortschritt.", "The independence of scientific research is an essential prerequisite for social progress."],
    ["Kollege", "Dem stimme ich zu. Allerdings sind Hochschulen zunehmend auf externe Finanzierung angewiesen.", "I agree. However, universities are increasingly dependent on external funding."],
    ["Professorin", "Darin liegt ein Spannungsverhältnis, insbesondere wenn Geldgeber Einfluss auf Forschungsfragen oder Ergebnisse nehmen möchten.", "This creates a tension, particularly when funders wish to influence research questions or results."],
    ["Kollege", "Man könnte argumentieren, dass private Förderung nicht zwangsläufig die wissenschaftliche Integrität gefährdet.", "One could argue that private funding does not necessarily threaten scientific integrity."],
    ["Professorin", "Nicht zwangsläufig, aber es bedarf klarer Regeln zur Offenlegung möglicher Interessenkonflikte.", "Not necessarily, but clear rules are needed for disclosing potential conflicts of interest."],
    ["Kollege", "Außerdem sollten Forschende die Freiheit behalten, unbequeme Ergebnisse zu veröffentlichen.", "Researchers should also retain the freedom to publish uncomfortable findings."],
    ["Professorin", "Andernfalls würde Forschung ihren kritischen Charakter verlieren und möglicherweise zur bloßen Interessenvertretung verkommen.", "Otherwise, research would lose its critical character and potentially deteriorate into mere advocacy."],
    ["Kollege", "Die institutionelle Unabhängigkeit muss daher nicht nur rechtlich, sondern auch finanziell abgesichert werden.", "Institutional independence must therefore be safeguarded not only legally but also financially."]
  ], [
    ["die Voraussetzung", "prerequisite", "dee for-ows-set-soong"],
    ["das Spannungsverhältnis", "tension / conflicting relationship", "das shpan-oongs-fer-heltniss"],
    ["die wissenschaftliche Integrität", "academic integrity", "dee vissen-shaft-likh-eh in-teh-gree-teht"],
    ["die Offenlegung", "disclosure", "dee of-fen-ley-goong"],
    ["verkommen zu", "to deteriorate into", "fer-kom-men tsoo"]
  ], "What does the professor believe is necessary to protect academic freedom?", ["Clear disclosure rules and institutional independence.", "The removal of all external research funding.", "Political approval of research findings."], 0, "Discuss academic freedom, research funding and potential conflicts of interest. Defend your position with nuanced arguments."),

  makeDialogue("c1-04", "C1", "Global Economic Inequality", "Examining structural causes", "Two economists discuss the causes and consequences of unequal economic development.", [
    ["Ökonomin", "Die wachsende Vermögenskonzentration wirft grundlegende Fragen hinsichtlich der Verteilung wirtschaftlicher Chancen auf.", "Growing wealth concentration raises fundamental questions about the distribution of economic opportunities."],
    ["Kollege", "Dabei sollte man zwischen Einkommensungleichheit und Vermögensungleichheit unterscheiden.", "One should distinguish between income inequality and wealth inequality."],
    ["Ökonomin", "Gewiss. Vermögen kann über Generationen hinweg weitergegeben werden und bestehende Vorteile dauerhaft festigen.", "Certainly. Wealth can be passed down through generations and permanently consolidate existing advantages."],
    ["Kollege", "Gleichzeitig beeinflussen Bildung, Herkunft und Zugang zu Kapital die individuellen Aufstiegsmöglichkeiten erheblich.", "At the same time, education, background and access to capital significantly influence individual opportunities for advancement."],
    ["Ökonomin", "Eine nachhaltige Strategie müsste deshalb sowohl strukturelle Hindernisse abbauen als auch wirtschaftliche Teilhabe ermöglichen.", "A sustainable strategy would therefore need to remove structural barriers while also enabling economic participation."],
    ["Kollege", "Allerdings besteht Uneinigkeit darüber, in welchem Umfang staatliche Umverteilung erforderlich und wirtschaftlich vertretbar ist.", "However, there is disagreement about the extent to which government redistribution is necessary and economically justifiable."],
    ["Ökonomin", "Die Debatte sollte nicht auf die Gegenüberstellung von Wachstum und Gerechtigkeit reduziert werden.", "The debate should not be reduced to a contrast between growth and fairness."],
    ["Kollege", "Schließlich kann eine breitere Teilhabe langfristig auch die Stabilität und Leistungsfähigkeit einer Volkswirtschaft stärken.", "After all, broader participation can also strengthen an economy's stability and performance in the long term."]
  ], [
    ["die Vermögenskonzentration", "wealth concentration", "dee fer-meh-gens-kon-tsen-tra-tsyon"],
    ["festigen", "to consolidate", "fes-ti-gen"],
    ["der Aufstieg", "social advancement", "der owf-shtyk"],
    ["die Umverteilung", "redistribution", "dee oom-fer-ty-loong"],
    ["die Volkswirtschaft", "national economy", "dee folks-virt-shaft"]
  ], "Why does the economist say inherited wealth can reinforce inequality?", ["It can preserve existing advantages across generations.", "It prevents all forms of investment.", "It eliminates the need for education."], 0, "Analyse the causes of economic inequality and discuss possible policy responses without oversimplifying the issue."),

  makeDialogue("c1-05", "C1", "Environmental Policy and Responsibility", "Moving beyond symbolic commitments", "Policy advisers discuss how environmental commitments can become measurable action.", [
    ["Beraterin", "Viele Unternehmen veröffentlichen inzwischen ambitionierte Nachhaltigkeitsversprechen.", "Many companies now publish ambitious sustainability commitments."],
    ["Berater", "Die entscheidende Frage ist jedoch, ob diese Ankündigungen durch überprüfbare Maßnahmen untermauert werden.", "The decisive question, however, is whether these announcements are supported by verifiable measures."],
    ["Beraterin", "Ohne einheitliche Standards besteht die Gefahr, dass ökologische Verantwortung lediglich als Marketinginstrument eingesetzt wird.", "Without consistent standards, there is a risk that environmental responsibility is used merely as a marketing instrument."],
    ["Berater", "Deshalb braucht es transparente Berichterstattung und unabhängige Überprüfungen.", "That is why transparent reporting and independent verification are necessary."],
    ["Beraterin", "Allerdings sollten kleinere Unternehmen nicht mit unverhältnismäßigen Berichtspflichten belastet werden.", "However, smaller companies should not be burdened with disproportionate reporting requirements."],
    ["Berater", "Eine abgestufte Regulierung könnte unterschiedliche Unternehmensgrößen berücksichtigen, ohne die Anforderungen beliebig zu machen.", "A graduated regulatory approach could take different company sizes into account without making the requirements arbitrary."],
    ["Beraterin", "Letztlich muss Nachhaltigkeit in Investitionsentscheidungen und operative Prozesse integriert werden.", "Ultimately, sustainability must be integrated into investment decisions and operational processes."],
    ["Berater", "Erst dann lässt sich beurteilen, ob die versprochenen Veränderungen tatsächlich Wirkung entfalten.", "Only then can we assess whether the promised changes actually have an impact."]
  ], [
    ["das Nachhaltigkeitsversprechen", "sustainability commitment", "das nahkh-halt-ikh-kites-fer-shpre-khen"],
    ["untermauern", "to substantiate", "oon-ter-mow-ern"],
    ["die Berichtspflicht", "reporting obligation", "dee buh-rikhts-pflikht"],
    ["abgestuft", "graduated / tiered", "ap-geh-shtooft"],
    ["Wirkung entfalten", "to have an impact", "vir-koong ent-fal-ten"]
  ], "What is needed to ensure sustainability commitments are meaningful?", ["Verifiable measures and independent verification.", "More advertising and public announcements.", "The removal of all reporting standards."], 0, "Discuss how organisations can turn environmental commitments into measurable action while avoiding unnecessary administrative burdens."),

  makeDialogue("c1-06", "C1", "Freedom of Expression", "Exploring the limits of public discourse", "Two legal scholars discuss freedom of expression in democratic societies.", [
    ["Juristin", "Die Meinungsfreiheit gehört zu den tragenden Säulen einer demokratischen Gesellschaft.", "Freedom of expression is one of the fundamental pillars of a democratic society."],
    ["Kollege", "Allerdings ist sie nicht grenzenlos, insbesondere wenn andere Grundrechte betroffen sind.", "However, it is not unlimited, particularly when other fundamental rights are affected."],
    ["Juristin", "Die Herausforderung besteht darin, legitime Einschränkungen von unverhältnismäßigen Eingriffen zu unterscheiden.", "The challenge is to distinguish legitimate restrictions from disproportionate interference."],
    ["Kollege", "Gerade bei digitalen Plattformen ist diese Abwägung besonders komplex, da private Unternehmen eine erhebliche Kommunikationsmacht besitzen.", "This balancing exercise is particularly complex on digital platforms because private companies possess considerable power over communication."],
    ["Juristin", "Zugleich dürfen staatliche Stellen nicht unter dem Vorwand des Schutzes die öffentliche Debatte unangemessen kontrollieren.", "At the same time, public authorities must not unduly control public debate under the pretext of protection."],
    ["Kollege", "Transparente Verfahren und unabhängige Beschwerdemöglichkeiten könnten dazu beitragen, willkürliche Entscheidungen zu verhindern.", "Transparent procedures and independent complaint mechanisms could help prevent arbitrary decisions."],
    ["Juristin", "Entscheidend ist, dass Einschränkungen nachvollziehbar, verhältnismäßig und rechtlich überprüfbar bleiben.", "What matters is that restrictions remain understandable, proportionate and subject to legal review."],
    ["Kollege", "Damit wird deutlich, dass der Schutz der Meinungsfreiheit eine kontinuierliche gesellschaftliche Aufgabe ist.", "This demonstrates that protecting freedom of expression is an ongoing social responsibility."]
  ], [
    ["die tragende Säule", "fundamental pillar", "dee trah-gen-deh zoy-le"],
    ["unverhältnismäßig", "disproportionate", "oon-fer-heltniss-meh-sikh"],
    ["die Abwägung", "balancing exercise", "dee ap-vey-goong"],
    ["unter dem Vorwand", "under the pretext", "oon-ter dem for-vant"],
    ["willkürlich", "arbitrary", "vil-koer-likh"]
  ], "What principle should guide restrictions on freedom of expression?", ["They should be proportionate and legally reviewable.", "They should be decided without transparency.", "They should always be imposed by private companies."], 0, "Discuss the relationship between freedom of expression, public safety, digital platforms and democratic accountability."),

  makeDialogue("c1-07", "C1", "The Psychology of Decision-Making", "Understanding cognitive bias", "Two psychologists discuss how people make complex decisions.", [
    ["Psychologin", "Menschen gehen häufig davon aus, rationale Entscheidungen zu treffen, obwohl unbewusste Denkmuster ihre Urteile beeinflussen.", "People often assume they make rational decisions, although unconscious patterns of thought influence their judgements."],
    ["Kollege", "Ein besonders verbreitetes Beispiel ist der Bestätigungsfehler, bei dem Informationen bevorzugt werden, die bestehende Überzeugungen stützen.", "A particularly common example is confirmation bias, in which information supporting existing beliefs is preferred."],
    ["Psychologin", "Dadurch können widersprüchliche Hinweise ausgeblendet und alternative Erklärungen unterschätzt werden.", "As a result, contradictory evidence can be ignored and alternative explanations underestimated."],
    ["Kollege", "In Organisationen kann das weitreichende Folgen haben, insbesondere wenn Entscheidungen unter Zeitdruck getroffen werden.", "In organisations, this can have far-reaching consequences, particularly when decisions are made under time pressure."],
    ["Psychologin", "Eine Möglichkeit besteht darin, bewusst Gegenargumente einzuholen und unterschiedliche Perspektiven einzubeziehen.", "One possibility is to deliberately seek counterarguments and include different perspectives."],
    ["Kollege", "Hilfreich ist auch, zwischen der Qualität eines Arguments und der Autorität der Person zu unterscheiden, die es vorbringt.", "It is also helpful to distinguish between the quality of an argument and the authority of the person presenting it."],
    ["Psychologin", "Das setzt allerdings eine Kultur voraus, in der kritische Rückfragen nicht als persönlicher Angriff verstanden werden.", "However, this requires a culture in which critical questions are not understood as personal attacks."],
    ["Kollege", "Eine reflektierte Entscheidungskultur entsteht somit nicht zufällig, sondern muss bewusst gefördert werden.", "A reflective decision-making culture therefore does not arise by chance; it must be actively encouraged."]
  ], [
    ["das Denkmuster", "pattern of thought", "das denk-moos-ter"],
    ["der Bestätigungsfehler", "confirmation bias", "der buh-shtay-ti-goongs-fay-ler"],
    ["widersprüchlich", "contradictory", "vee-der-shproekh-likh"],
    ["das Gegenargument", "counterargument", "das geh-gen-ar-goo-ment"],
    ["reflektiert", "reflective", "reh-flek-teert"]
  ], "What is one way to reduce the influence of confirmation bias?", ["Deliberately consider counterarguments.", "Avoid information that challenges existing beliefs.", "Give greater importance to a person's status."], 0, "Explain how cognitive biases influence decisions and propose methods for improving critical judgement."),

  makeDialogue("c1-08", "C1", "Cultural Heritage in a Globalised World", "Protecting identity while encouraging exchange", "Cultural researchers debate how globalisation affects local traditions.", [
    ["Kulturwissenschaftlerin", "Die Globalisierung hat kulturelle Austauschprozesse erheblich beschleunigt.", "Globalisation has considerably accelerated cultural exchange."],
    ["Kollege", "Das eröffnet neue Möglichkeiten, kann aber auch zur Vereinheitlichung kultureller Ausdrucksformen beitragen.", "That creates new opportunities, but can also contribute to the standardisation of cultural expression."],
    ["Kulturwissenschaftlerin", "Insbesondere kleinere Sprachgemeinschaften stehen vor der Herausforderung, ihre Traditionen an veränderte Lebensbedingungen anzupassen.", "Smaller language communities in particular face the challenge of adapting their traditions to changing living conditions."],
    ["Kollege", "Dabei wäre es problematisch, Kultur als etwas Unveränderliches zu betrachten.", "It would be problematic, however, to regard culture as something unchanging."],
    ["Kulturwissenschaftlerin", "Selbstverständlich. Kulturelle Identität entwickelt sich durch Begegnung, Auseinandersetzung und neue Interpretationen.", "Of course. Cultural identity develops through encounters, debate and new interpretations."],
    ["Kollege", "Dennoch müssen Gemeinschaften selbst entscheiden können, welche Elemente ihres Erbes sie bewahren möchten.", "Nevertheless, communities must be able to decide for themselves which elements of their heritage they wish to preserve."],
    ["Kulturwissenschaftlerin", "Das setzt voraus, dass kulturelle Vielfalt nicht nur symbolisch gewürdigt, sondern institutionell unterstützt wird.", "This requires cultural diversity to be supported institutionally rather than merely celebrated symbolically."],
    ["Kollege", "Ein lebendiges Kulturerbe entsteht schließlich dort, wo Bewahrung und Weiterentwicklung miteinander vereinbar sind.", "After all, a living cultural heritage emerges where preservation and development can coexist."]
  ], [
    ["der Austauschprozess", "exchange process", "der ows-towsh-pro-tsess"],
    ["die Vereinheitlichung", "standardisation", "dee fer-ayn-hite-likh-oong"],
    ["die Sprachgemeinschaft", "language community", "dee shprakh-geh-mayn-shaft"],
    ["die Auseinandersetzung", "engagement / debate", "dee ows-ayn-an-der-zet-soong"],
    ["würdigen", "to appreciate / recognise", "voer-di-gen"]
  ], "What does the researcher say is necessary for protecting cultural diversity?", ["Institutional support rather than symbolic recognition alone.", "Preventing all cultural exchange.", "Keeping traditions entirely unchanged."], 0, "Discuss how communities can preserve cultural heritage while allowing traditions and identities to evolve."),

  makeDialogue("c1-09", "C1", "The Future of Higher Education", "Rethinking universities and learning", "University leaders discuss changes to higher education.", [
    ["Rektorin", "Die klassische Vorstellung eines einmaligen Studiums als Vorbereitung auf ein gesamtes Berufsleben verliert zunehmend an Bedeutung.", "The traditional idea of a single period of study as preparation for an entire career is becoming less relevant."],
    ["Dekan", "Tatsächlich müssen Hochschulen stärker auf wechselnde Qualifikationsanforderungen und vielfältige Bildungsbiografien reagieren.", "Universities must indeed respond more strongly to changing qualification requirements and diverse educational backgrounds."],
    ["Rektorin", "Dabei stellt sich die Frage, wie akademische Tiefe mit flexiblen Lernformaten vereinbart werden kann.", "This raises the question of how academic depth can be reconciled with flexible learning formats."],
    ["Dekan", "Digitale Angebote können den Zugang erweitern, dürfen jedoch nicht zu einer bloßen Vermittlung standardisierter Inhalte führen.", "Digital provision can broaden access, but must not result in the mere delivery of standardised content."],
    ["Rektorin", "Gerade kritisches Denken, wissenschaftliche Methoden und fachübergreifende Zusammenarbeit benötigen anspruchsvolle Lernumgebungen.", "Critical thinking, scientific methods and interdisciplinary collaboration in particular require demanding learning environments."],
    ["Dekan", "Vielleicht liegt die Zukunft in modularen Studienwegen, die akademische Qualität mit beruflicher Flexibilität verbinden.", "Perhaps the future lies in modular study pathways that combine academic quality with professional flexibility."],
    ["Rektorin", "Voraussetzung dafür wäre allerdings eine verlässliche Anerkennung bereits erworbener Kompetenzen.", "A prerequisite for that, however, would be reliable recognition of previously acquired competencies."],
    ["Dekan", "Das würde lebenslanges Lernen erleichtern, ohne die grundlegenden Anforderungen eines Hochschulabschlusses aufzuweichen.", "That would facilitate lifelong learning without weakening the fundamental requirements of a university degree."]
  ], [
    ["die Bildungsbiografie", "educational background and history", "dee bil-doongs-bee-o-gra-fee"],
    ["die Qualifikationsanforderung", "qualification requirement", "dee kva-li-fi-ka-tsyons-an-for-de-roong"],
    ["fachübergreifend", "interdisciplinary", "fakh-oo-ber-gry-fent"],
    ["der Studienweg", "study pathway", "der shtoo-dee-en-veyk"],
    ["aufweichen", "to weaken / dilute", "owf-vy-khen"]
  ], "What does the dean suggest as a possible future model?", ["Modular study pathways combining academic quality and flexibility.", "Removing academic standards entirely.", "Limiting higher education to traditional full-time programmes."], 0, "Discuss how universities could adapt to lifelong learning while maintaining academic standards."),

  makeDialogue("c1-10", "C1", "Corporate Accountability", "Examining responsibility beyond profit", "Two executives discuss the responsibilities of large corporations.", [
    ["Vorstand", "Unternehmen werden zunehmend daran gemessen, welche Auswirkungen ihre Entscheidungen auf die Gesellschaft haben.", "Companies are increasingly judged by the effects their decisions have on society."],
    ["Beraterin", "Das betrifft nicht nur ökologische Fragen, sondern auch Arbeitsbedingungen, Lieferketten und den Umgang mit Daten.", "This concerns not only environmental issues but also working conditions, supply chains and the handling of data."],
    ["Vorstand", "Allerdings ist es schwierig, Verantwortung entlang globaler Lieferketten vollständig zu kontrollieren.", "However, it is difficult to exercise complete control over responsibility throughout global supply chains."],
    ["Beraterin", "Schwierig bedeutet nicht unmöglich. Unternehmen müssen angemessene Sorgfaltsprozesse etablieren.", "Difficult does not mean impossible. Companies must establish appropriate due diligence processes."],
    ["Vorstand", "Wie lässt sich verhindern, dass solche Verpflichtungen zu reinen Formalitäten werden?", "How can we prevent such obligations from becoming mere formalities?"],
    ["Beraterin", "Indem Risiken tatsächlich bewertet, Abhilfemaßnahmen umgesetzt und Ergebnisse transparent überprüft werden.", "By genuinely assessing risks, implementing remedial measures and transparently reviewing outcomes."],
    ["Vorstand", "Das erfordert erhebliche Ressourcen, dürfte aber langfristig Vertrauen schaffen.", "That requires considerable resources, but should build trust in the long term."],
    ["Beraterin", "Verantwortungsvolles Wirtschaften ist kein Zusatz zum Geschäftsmodell, sondern sollte Teil seiner Grundlage sein.", "Responsible business conduct is not an addition to the business model; it should be part of its foundation."]
  ], [
    ["die Sorgfaltspflicht", "duty of care", "dee zorg-falts-pflikht"],
    ["die Lieferkette", "supply chain", "dee lee-fer-ket-te"],
    ["die Abhilfemaßnahme", "remedial measure", "dee ap-hil-feh-mahs-nah-meh"],
    ["die Formalität", "formality", "dee for-ma-lee-teht"],
    ["die Grundlage", "foundation", "dee groont-lah-geh"]
  ], "How does the adviser suggest preventing corporate responsibility from becoming a formality?", ["By assessing risks and reviewing real outcomes.", "By publishing statements without further action.", "By transferring all responsibility to suppliers."], 0, "Explain what corporate accountability should involve and how organisations can demonstrate that their commitments are genuine."),

  makeDialogue("c1-11", "C1", "Public Health and Individual Choice", "Balancing personal liberty and collective wellbeing", "Two public health experts discuss policy responsibilities.", [
    ["Expertin", "Gesundheitspolitische Maßnahmen bewegen sich häufig im Spannungsfeld zwischen individueller Freiheit und kollektivem Schutz.", "Public health measures often operate in the tension between individual freedom and collective protection."],
    ["Experte", "Gerade deshalb müssen Eingriffe sorgfältig begründet und auf ihre Verhältnismäßigkeit geprüft werden.", "That is precisely why interventions must be carefully justified and assessed for proportionality."],
    ["Expertin", "Gleichzeitig wäre es zu kurz gegriffen, Gesundheit ausschließlich als Privatsache zu betrachten.", "At the same time, it would be simplistic to regard health exclusively as a private matter."],
    ["Experte", "Soziale Lebensbedingungen, Arbeitsumfeld und Zugang zu medizinischer Versorgung beeinflussen die Gesundheit erheblich.", "Social living conditions, working environments and access to medical care significantly affect health."],
    ["Expertin", "Eine wirksame Präventionsstrategie muss daher strukturelle Ursachen berücksichtigen und nicht nur individuelles Verhalten adressieren.", "An effective prevention strategy must therefore address structural causes rather than focusing only on individual behaviour."],
    ["Experte", "Dabei ist eine verständliche Kommunikation entscheidend, damit Empfehlungen nachvollziehbar und glaubwürdig bleiben.", "Clear communication is essential so that recommendations remain understandable and credible."],
    ["Expertin", "Vertrauen lässt sich schließlich nicht durch Anordnung allein herstellen.", "After all, trust cannot be established through orders alone."],
    ["Experte", "Es entsteht vielmehr durch Transparenz, Beteiligung und eine faire Verteilung von Belastungen.", "It arises instead through transparency, participation and a fair distribution of burdens."]
  ], [
    ["das Spannungsfeld", "area of tension", "das shpan-oongs-felt"],
    ["die Verhältnismäßigkeit", "proportionality", "dee fer-heltniss-meh-sikh-kite"],
    ["die Präventionsstrategie", "prevention strategy", "dee pre-ven-tsyons-shtra-teh-gee"],
    ["adressieren", "to address", "ah-dreh-see-ren"],
    ["die Belastung", "burden", "dee buh-las-toong"]
  ], "According to the experts, what helps establish public trust?", ["Transparency, participation and fair distribution of burdens.", "Orders without explanation.", "Restricting access to information."], 0, "Discuss the balance between individual freedom and collective wellbeing in public health policy."),

  makeDialogue("c1-12", "C1", "Media Literacy and Democracy", "Understanding information ecosystems", "Journalists discuss how citizens can navigate complex media environments.", [
    ["Journalistin", "Die Informationsflut stellt Bürgerinnen und Bürger vor die Herausforderung, glaubwürdige Inhalte von manipulativen Darstellungen zu unterscheiden.", "The flood of information challenges citizens to distinguish credible content from manipulative presentations."],
    ["Kollege", "Hinzu kommt, dass digitale Plattformen Inhalte nicht unbedingt nach journalistischer Qualität verbreiten.", "In addition, digital platforms do not necessarily distribute content according to journalistic quality."],
    ["Journalistin", "Algorithmen können bestimmte Sichtweisen verstärken und dadurch den Eindruck einer einheitlichen öffentlichen Meinung erzeugen.", "Algorithms can amplify particular viewpoints and thereby create the impression of a uniform public opinion."],
    ["Kollege", "Deshalb ist es wichtig, unterschiedliche Quellen heranzuziehen und die Herkunft von Informationen zu prüfen.", "That's why it is important to consult different sources and examine where information comes from."],
    ["Journalistin", "Medienkompetenz sollte allerdings nicht mit pauschalem Misstrauen gegenüber etablierten Medien verwechselt werden.", "Media literacy should not, however, be confused with blanket distrust of established media."],
    ["Kollege", "Richtig. Kritische Prüfung bedeutet nicht, jede Behauptung gleichermaßen infrage zu stellen.", "Correct. Critical examination does not mean questioning every claim equally."],
    ["Journalistin", "Vielmehr geht es darum, Belege, Methoden und Interessen hinter einer Aussage angemessen zu bewerten.", "Rather, it is about appropriately evaluating the evidence, methods and interests behind a statement."],
    ["Kollege", "Eine demokratische Öffentlichkeit braucht sowohl kritische Bürger als auch verantwortungsvollen Journalismus.", "A democratic public sphere needs both critical citizens and responsible journalism."]
  ], [
    ["die Informationsflut", "flood of information", "dee in-for-ma-tsyons-floot"],
    ["manipulativ", "manipulative", "ma-ni-poo-la-teef"],
    ["verstärken", "to amplify", "fer-shtair-ken"],
    ["pauschal", "blanket / generalised", "pow-shahl"],
    ["der Beleg", "evidence", "der buh-leyk"]
  ], "What does the journalist say media literacy should involve?", ["Evaluating evidence, methods and interests behind information.", "Rejecting all established media.", "Trusting the most widely shared content."], 0, "Discuss the role of media literacy in democratic societies and explain how citizens can evaluate information responsibly."),

  makeDialogue("c1-13", "C1", "The Economics of Migration", "Examining labour mobility and development", "Two policy analysts discuss migration and economic development.", [
    ["Analystin", "Internationale Migration wird häufig unter wirtschaftlichen Gesichtspunkten betrachtet, obwohl ihre Ursachen wesentlich komplexer sind.", "International migration is often considered from an economic perspective, although its causes are considerably more complex."],
    ["Analyst", "Arbeitsmöglichkeiten spielen eine wichtige Rolle, doch Sicherheit, Familienbindungen und politische Stabilität sind ebenfalls ausschlaggebend.", "Employment opportunities play an important role, but security, family ties and political stability are also decisive."],
    ["Analystin", "Für Aufnahmeländer kann Zuwanderung demografische Engpässe abfedern und zur wirtschaftlichen Dynamik beitragen.", "For receiving countries, immigration can ease demographic shortages and contribute to economic dynamism."],
    ["Analyst", "Gleichzeitig müssen Integrationsangebote und die Anerkennung ausländischer Qualifikationen verbessert werden.", "At the same time, integration services and recognition of foreign qualifications need to be improved."],
    ["Analystin", "Herkunftsländer können wiederum von Rücküberweisungen und transnationalem Wissensaustausch profitieren.", "Countries of origin can, in turn, benefit from remittances and transnational knowledge exchange."],
    ["Analyst", "Allerdings kann die Abwanderung qualifizierter Fachkräfte dort bestehende Engpässe verschärfen.", "However, the emigration of skilled professionals can worsen existing shortages there."],
    ["Analystin", "Eine differenzierte Migrationspolitik sollte deshalb die Interessen aller beteiligten Gesellschaften berücksichtigen.", "A nuanced migration policy should therefore take the interests of all societies involved into account."],
    ["Analyst", "Entscheidend ist, Migration nicht ausschließlich als Kostenfaktor, sondern auch als langfristige Entwicklungschance zu verstehen.", "What matters is understanding migration not solely as a cost factor but also as a long-term development opportunity."]
  ], [
    ["der Engpass", "shortage / bottleneck", "der eng-pass"],
    ["abfedern", "to cushion / mitigate", "ap-fey-dern"],
    ["die Rücküberweisung", "remittance", "dee rook-oo-ber-vy-soong"],
    ["die Abwanderung", "emigration", "dee ap-van-de-roong"],
    ["differenziert", "nuanced", "dif-feh-ren-tseert"]
  ], "What potential problem can skilled emigration create for countries of origin?", ["It can worsen existing shortages of skilled professionals.", "It always eliminates international trade.", "It prevents families from receiving money."], 0, "Analyse migration from the perspectives of receiving and origin countries, considering both economic benefits and challenges."),

  makeDialogue("c1-14", "C1", "Negotiating International Partnerships", "Managing different expectations", "Two business representatives discuss a cross-border partnership.", [
    ["Geschäftsführerin", "Bevor wir die Vereinbarung unterzeichnen, sollten wir sicherstellen, dass die gegenseitigen Erwartungen eindeutig festgehalten werden.", "Before signing the agreement, we should ensure that mutual expectations are clearly documented."],
    ["Partner", "Das halte ich für wesentlich. Insbesondere die Zuständigkeiten und Entscheidungsbefugnisse sollten klar geregelt sein.", "I consider that essential. Responsibilities and decision-making powers in particular should be clearly defined."],
    ["Geschäftsführerin", "Darüber hinaus müssen wir klären, wie mit Verzögerungen und unvorhergesehenen Kosten umgegangen wird.", "Furthermore, we need to clarify how delays and unforeseen costs will be handled."],
    ["Partner", "Ich würde ein gemeinsames Verfahren zur Konfliktlösung vorsehen, bevor formelle rechtliche Schritte eingeleitet werden.", "I would provide for a joint dispute-resolution procedure before formal legal action is initiated."],
    ["Geschäftsführerin", "Das könnte helfen, Missverständnisse frühzeitig auszuräumen und die Geschäftsbeziehung zu schützen.", "That could help resolve misunderstandings early and protect the business relationship."],
    ["Partner", "Wichtig ist allerdings, dass die Vereinbarung auch bei veränderten Marktbedingungen praktikabel bleibt.", "It is important, however, that the agreement remains workable even when market conditions change."],
    ["Geschäftsführerin", "Dann sollten wir regelmäßige Überprüfungstermine und einen klar definierten Änderungsprozess aufnehmen.", "Then we should include regular review dates and a clearly defined amendment process."],
    ["Partner", "Einverstanden. So schaffen wir eine belastbare Grundlage für die langfristige Zusammenarbeit.", "Agreed. That way we create a robust foundation for long-term cooperation."]
  ], [
    ["die Entscheidungsbefugnis", "decision-making authority", "dee ent-shy-doongs-buh-foog-niss"],
    ["unvorhergesehen", "unforeseen", "oon-for-her-geh-zey-en"],
    ["die Konfliktlösung", "conflict resolution", "dee kon-flikt-ler-zoong"],
    ["ausräumen", "to resolve / clear up", "ows-roy-men"],
    ["belastbar", "robust / reliable", "buh-last-bar"]
  ], "What does the partner propose for handling disagreements?", ["A joint dispute-resolution procedure.", "Immediate termination of the agreement.", "Leaving all decisions to one company."], 0, "Negotiate an international partnership agreement. Discuss responsibilities, dispute resolution, flexibility and long-term cooperation."),

  makeDialogue("c1-15", "C1", "The Philosophy of Education", "Questioning the purpose of learning", "Two educators debate what education should achieve.", [
    ["Pädagoge", "Sollte Bildung in erster Linie auf berufliche Verwertbarkeit ausgerichtet sein?", "Should education primarily be oriented towards professional usefulness?"],
    ["Kollegin", "Das wäre mir zu eng gefasst. Bildung sollte Menschen auch befähigen, gesellschaftliche Zusammenhänge kritisch zu beurteilen.", "That would be too narrowly defined for me. Education should also enable people to critically assess social relationships."],
    ["Pädagoge", "Natürlich muss sie auf die Anforderungen der Arbeitswelt vorbereiten.", "Of course, it must prepare people for the demands of working life."],
    ["Kollegin", "Ja, aber wenn wir Bildung ausschließlich als Investition in Humankapital verstehen, verlieren wir ihre kulturelle und demokratische Dimension aus dem Blick.", "Yes, but if we understand education exclusively as an investment in human capital, we lose sight of its cultural and democratic dimension."],
    ["Pädagoge", "Wie lässt sich dieser umfassendere Anspruch in Lehrplänen verwirklichen?", "How can this broader aspiration be realised in curricula?"],
    ["Kollegin", "Indem wir fachliche Kenntnisse mit Urteilsfähigkeit, Selbstreflexion und gesellschaftlicher Verantwortung verbinden.", "By connecting subject knowledge with judgement, self-reflection and social responsibility."],
    ["Pädagoge", "Das setzt allerdings voraus, dass Lehrkräfte über ausreichende Ressourcen und pädagogischen Gestaltungsspielraum verfügen.", "That presupposes, however, that teachers have sufficient resources and pedagogical freedom."],
    ["Kollegin", "Bildung ist eben mehr als Wissensvermittlung; sie ist auch die Entwicklung selbstständiger und verantwortungsbewusster Persönlichkeiten.", "Education is more than the transmission of knowledge; it is also the development of independent and responsible individuals."]
  ], [
    ["die Verwertbarkeit", "practical usefulness", "dee fer-vert-bar-kite"],
    ["befähigen", "to enable", "buh-fay-ikh-en"],
    ["das Humankapital", "human capital", "das hoo-mahn-ka-pee-tahl"],
    ["die Urteilsfähigkeit", "judgement", "dee oor-tyls-fay-ikh-kite"],
    ["der Gestaltungsspielraum", "scope for action", "der geh-shtal-toongs-shpeel-rowm"]
  ], "What broader purpose of education does the colleague emphasise?", ["Developing critical judgement and social responsibility.", "Preparing students only for immediate employment.", "Replacing subject knowledge with entertainment."], 0, "Debate the purpose of education and explain how professional preparation can coexist with personal and democratic development."),

  makeDialogue("c1-16", "C1", "Crisis Communication", "Maintaining credibility during uncertainty", "A communications director prepares a public statement after a serious organisational incident.", [
    ["Direktorin", "Wir müssen heute eine Stellungnahme veröffentlichen, obwohl die Untersuchung noch nicht abgeschlossen ist.", "We must publish a statement today even though the investigation has not yet been completed."],
    ["Berater", "Dann sollten wir klar zwischen gesicherten Erkenntnissen und noch offenen Fragen unterscheiden.", "Then we should clearly distinguish between established findings and unresolved questions."],
    ["Direktorin", "Ich möchte weder spekulieren noch den Eindruck erwecken, wir würden Informationen zurückhalten.", "I neither want to speculate nor create the impression that we are withholding information."],
    ["Berater", "Eine sachliche Darstellung des bisherigen Kenntnisstands wäre angemessen, verbunden mit einer Erklärung der nächsten Schritte.", "A factual account of what is currently known would be appropriate, together with an explanation of the next steps."],
    ["Direktorin", "Sollten wir auch unsere Verantwortung ausdrücklich anerkennen?", "Should we also explicitly acknowledge our responsibility?"],
    ["Berater", "Ja, sofern die Formulierung präzise ist und nicht unbelegte Schlussfolgerungen vorwegnimmt.", "Yes, provided the wording is precise and does not anticipate unsupported conclusions."],
    ["Direktorin", "Wir müssen außerdem verbindlich zusagen, wann die nächste Aktualisierung erfolgt.", "We must also make a firm commitment about when the next update will be provided."],
    ["Berater", "Glaubwürdigkeit entsteht in einer Krise vor allem durch Offenheit, Konsistenz und die Bereitschaft, Fehler zu korrigieren.", "In a crisis, credibility arises above all through openness, consistency and a willingness to correct mistakes."]
  ], [
    ["die Stellungnahme", "official statement", "dee shtel-loong-nah-meh"],
    ["gesichert", "established / confirmed", "geh-zikh-ert"],
    ["der Kenntnisstand", "state of knowledge", "der kent-niss-shtant"],
    ["vorwegnehmen", "to anticipate", "for-veyk-ney-men"],
    ["die Glaubwürdigkeit", "credibility", "dee glowp-voer-dikh-kite"]
  ], "What should the public statement distinguish?", ["Confirmed information and unresolved questions.", "Personal opinions and rumours.", "Financial results and future advertising."], 0, "Prepare a public statement during an organisational crisis. Communicate uncertainty honestly while maintaining accountability."),

  makeDialogue("c1-17", "C1", "Urban Sustainability", "Rethinking city planning", "Urban planners debate the relationship between density, mobility and liveability.", [
    ["Stadtplanerin", "Eine nachhaltige Stadtentwicklung muss unterschiedliche Interessen berücksichtigen, ohne langfristige ökologische Ziele aus den Augen zu verlieren.", "Sustainable urban development must consider different interests without losing sight of long-term environmental goals."],
    ["Kollege", "Besonders die Flächenversiegelung stellt viele Kommunen vor erhebliche Herausforderungen.", "Land sealing in particular poses considerable challenges for many municipalities."],
    ["Stadtplanerin", "Gleichzeitig kann eine durchdachte Verdichtung dazu beitragen, Infrastruktur effizienter zu nutzen.", "At the same time, carefully planned urban densification can help use infrastructure more efficiently."],
    ["Kollege", "Allerdings besteht die Gefahr, dass Grünflächen und Erholungsräume dabei zu kurz kommen.", "However, there is a risk that green spaces and recreational areas will be neglected."],
    ["Stadtplanerin", "Deshalb sollte Verdichtung mit verbindlichen Qualitätsstandards und einer ausgewogenen Flächennutzung einhergehen.", "That is why densification should go hand in hand with binding quality standards and balanced land use."],
    ["Kollege", "Auch die Verkehrspolitik muss neu gedacht werden. Kurze Wege allein reichen nicht, wenn sichere Alternativen fehlen.", "Transport policy must also be reconsidered. Short distances alone are not enough if safe alternatives are lacking."],
    ["Stadtplanerin", "Ein integriertes Konzept könnte Wohnen, Arbeiten, öffentliche Verkehrsmittel und Naherholung miteinander verbinden.", "An integrated concept could connect housing, employment, public transport and local recreation."],
    ["Kollege", "Entscheidend ist, dass die Stadt nicht nur funktional, sondern auch sozial und ökologisch lebenswert bleibt.", "What matters is that the city remains liveable not only functionally but also socially and environmentally."]
  ], [
    ["die Flächenversiegelung", "land sealing", "dee flekhen-fer-zee-gel-oong"],
    ["die Verdichtung", "densification", "dee fer-dikh-toong"],
    ["die Erholungsräume", "recreational spaces", "dee er-hoh-loongs-row-meh"],
    ["verbindlich", "binding", "fer-bin-likh"],
    ["integriert", "integrated", "in-teh-greert"]
  ], "What should accompany urban densification?", ["Binding quality standards and balanced land use.", "The removal of all public green spaces.", "An exclusive focus on private cars."], 0, "Discuss sustainable city planning and explain how housing, transport, green spaces and social needs can be balanced."),

  makeDialogue("c1-18", "C1", "The Value of Privacy", "Examining personal data in modern society", "Two specialists discuss the tension between convenience and privacy.", [
    ["Expertin", "Digitale Dienstleistungen versprechen Komfort, beruhen jedoch häufig auf der umfangreichen Erhebung personenbezogener Daten.", "Digital services promise convenience but often rely on extensive collection of personal data."],
    ["Kollege", "Viele Nutzer stimmen den Bedingungen zu, ohne die möglichen Folgen vollständig zu überblicken.", "Many users agree to the terms without fully understanding the possible consequences."],
    ["Expertin", "Das wirft die Frage auf, ob formale Zustimmung tatsächlich als informierte Einwilligung gelten kann.", "This raises the question of whether formal agreement can genuinely be considered informed consent."],
    ["Kollege", "Vor allem dann, wenn Informationen unübersichtlich dargestellt werden oder wesentliche Alternativen fehlen.", "Especially when information is presented in an unclear way or essential alternatives are missing."],
    ["Expertin", "Unternehmen sollten daher Datenschutz bereits bei der Entwicklung ihrer Produkte berücksichtigen.", "Companies should therefore consider data protection from the very beginning of product development."],
    ["Kollege", "Das würde auch bedeuten, nur Daten zu erheben, die für den jeweiligen Zweck tatsächlich erforderlich sind.", "That would also mean collecting only data that is genuinely necessary for the relevant purpose."],
    ["Expertin", "Darüber hinaus müssen Nutzer nachvollziehen können, wie ihre Daten verwendet und weitergegeben werden.", "Furthermore, users must be able to understand how their data is used and shared."],
    ["Kollege", "Privatsphäre sollte nicht als Hindernis für Innovation betrachtet werden, sondern als Voraussetzung für Vertrauen.", "Privacy should not be viewed as an obstacle to innovation, but as a prerequisite for trust."]
  ], [
    ["personenbezogen", "personal / relating to an individual", "per-zo-nen-buh-tsoh-gen"],
    ["die Einwilligung", "consent", "dee ayn-vil-li-goong"],
    ["unübersichtlich", "unclear / confusing", "oon-oo-ber-zikh-tlikh"],
    ["die Datensparsamkeit", "data minimisation", "dee dah-ten-shpar-zam-kite"],
    ["weitergeben", "to share / pass on", "vy-ter-geh-ben"]
  ], "Why does the expert question whether formal consent is always informed consent?", ["Users may not fully understand unclear terms and consequences.", "Digital services never explain their prices.", "Users are not allowed to refuse every service."], 0, "Discuss privacy in digital services and explain how organisations can make data collection more transparent and proportionate."),

  makeDialogue("c1-19", "C1", "Scientific Uncertainty", "Communicating evidence responsibly", "Researchers discuss how scientific findings should be presented to the public.", [
    ["Forscherin", "In der öffentlichen Kommunikation wird wissenschaftliche Unsicherheit häufig als Zeichen mangelnder Zuverlässigkeit missverstanden.", "In public communication, scientific uncertainty is often misunderstood as a sign of insufficient reliability."],
    ["Kollege", "Dabei gehört die vorläufige Natur vieler Erkenntnisse zum Wesen wissenschaftlicher Forschung.", "Yet the provisional nature of many findings is part of the very nature of scientific research."],
    ["Forscherin", "Problematisch wird es, wenn komplexe Ergebnisse auf einfache Schlagzeilen reduziert werden.", "It becomes problematic when complex results are reduced to simplistic headlines."],
    ["Kollege", "Journalisten müssen verständlich erklären, welche Aussagen gut belegt sind und wo noch offene Fragen bestehen.", "Journalists must explain clearly which claims are well supported and where questions remain unresolved."],
    ["Forscherin", "Auch Forschende sollten die Grenzen ihrer Studien offen benennen, selbst wenn dies die öffentliche Wirkung ihrer Ergebnisse abschwächt.", "Researchers should also openly state the limitations of their studies, even if this reduces the public impact of their findings."],
    ["Kollege", "Eine differenzierte Darstellung mag weniger spektakulär wirken, stärkt aber langfristig das Vertrauen.", "A nuanced presentation may seem less spectacular, but it strengthens trust in the long term."],
    ["Forscherin", "Entscheidend ist, Unsicherheit nicht mit Unwissen gleichzusetzen.", "What matters is not equating uncertainty with ignorance."],
    ["Kollege", "Wissenschaftliche Glaubwürdigkeit zeigt sich gerade darin, dass Aussagen an neue Erkenntnisse angepasst werden können.", "Scientific credibility is demonstrated precisely by the ability to adjust claims in light of new evidence."]
  ], [
    ["vorläufig", "provisional", "for-loy-fig"],
    ["das Wesen", "nature / essence", "das vay-zen"],
    ["belegt", "substantiated", "buh-leykt"],
    ["die Einschränkung", "limitation", "dee ayn-shren-koong"],
    ["gleichsetzen", "to equate", "glykh-zet-sen"]
  ], "What does the researcher say is important when communicating uncertainty?", ["Distinguishing uncertainty from a complete lack of knowledge.", "Presenting all findings as final.", "Avoiding any discussion of study limitations."], 0, "Explain why scientific uncertainty should be communicated honestly and how this can strengthen public trust."),

  makeDialogue("c1-20", "C1", "The Politics of Energy Security", "Balancing affordability, reliability and sustainability", "Two policy advisers discuss national energy strategy.", [
    ["Berater", "Die Energiepolitik steht vor der Aufgabe, Versorgungssicherheit, Bezahlbarkeit und Klimaschutz miteinander zu vereinbaren.", "Energy policy faces the task of reconciling security of supply, affordability and climate protection."],
    ["Kollegin", "Diese Ziele können miteinander in Konflikt geraten, insbesondere während kurzfristiger Versorgungskrisen.", "These goals can come into conflict, particularly during short-term supply crises."],
    ["Berater", "Deshalb darf eine langfristige Strategie nicht ausschließlich auf kurzfristige Preisentwicklungen reagieren.", "That is why a long-term strategy must not respond exclusively to short-term price movements."],
    ["Kollegin", "Investitionen in Netze, Speicher und erneuerbare Energien sind ebenso wichtig wie eine realistische Planung des Übergangs.", "Investment in grids, storage and renewable energy is just as important as realistic transition planning."],
    ["Berater", "Allerdings müssen auch Haushalte mit geringem Einkommen vor unverhältnismäßigen Kosten geschützt werden.", "However, low-income households must also be protected from disproportionate costs."],
    ["Kollegin", "Ein sozial ausgewogener Übergang erfordert daher gezielte Unterstützung und verlässliche politische Rahmenbedingungen.", "A socially balanced transition therefore requires targeted support and reliable policy frameworks."],
    ["Berater", "Darüber hinaus sollten Abhängigkeiten von einzelnen Lieferanten reduziert werden.", "Furthermore, dependencies on individual suppliers should be reduced."],
    ["Kollegin", "Energiesicherheit ist letztlich nicht nur eine technische, sondern auch eine wirtschaftliche und geopolitische Frage.", "Ultimately, energy security is not merely a technical issue but also an economic and geopolitical one."]
  ], [
    ["die Versorgungssicherheit", "security of supply", "dee fer-zor-goongs-zikh-er-hite"],
    ["die Bezahlbarkeit", "affordability", "dee buh-tsahl-bar-kite"],
    ["das Speichersystem", "storage system", "das shpy-kher-zee-stem"],
    ["der Übergang", "transition", "der oo-ber-gang"],
    ["geopolitisch", "geopolitical", "geh-oh-po-lee-tish"]
  ], "Which three objectives must energy policy reconcile?", ["Security of supply, affordability and climate protection.", "Exports, advertising and tourism.", "Tax reduction, urban planning and education."], 0, "Discuss energy security and explain how governments can balance affordability, reliability and environmental goals."),

  makeDialogue("c1-21", "C1", "The Role of International Organisations", "Assessing multilateral cooperation", "Two diplomats discuss the effectiveness of international institutions.", [
    ["Diplomatin", "Globale Herausforderungen lassen sich kaum noch innerhalb nationaler Grenzen bewältigen.", "Global challenges can hardly be addressed within national borders anymore."],
    ["Kollege", "Das spricht für multilaterale Zusammenarbeit, die allerdings häufig durch unterschiedliche nationale Interessen erschwert wird.", "That argues for multilateral cooperation, which is often complicated by differing national interests."],
    ["Diplomatin", "Insbesondere bei verbindlichen Beschlüssen stoßen internationale Organisationen an institutionelle Grenzen.", "International organisations encounter institutional limitations particularly when it comes to binding decisions."],
    ["Kollege", "Dennoch bieten sie einen unverzichtbaren Rahmen für Verhandlungen, gemeinsame Standards und Konfliktprävention.", "Nevertheless, they provide an indispensable framework for negotiations, common standards and conflict prevention."],
    ["Diplomatin", "Die Frage ist, wie ihre demokratische Legitimität und praktische Handlungsfähigkeit gestärkt werden können.", "The question is how their democratic legitimacy and practical capacity to act can be strengthened."],
    ["Kollege", "Mehr Transparenz und eine ausgewogenere Beteiligung könnten dazu beitragen.", "Greater transparency and more balanced participation could contribute to this."],
    ["Diplomatin", "Zudem müssen Staaten bereit sein, kurzfristige Einzelinteressen zugunsten langfristiger gemeinsamer Ziele zurückzustellen.", "Furthermore, states must be willing to set aside short-term individual interests in favour of long-term shared goals."],
    ["Kollege", "Ohne politischen Willen bleiben selbst gut konzipierte Institutionen letztlich wirkungslos.", "Without political will, even well-designed institutions ultimately remain ineffective."]
  ], [
    ["multilateral", "multilateral", "mool-tee-lah-teh-rahl"],
    ["verbindlich", "binding", "fer-bin-likh"],
    ["die Konfliktprävention", "conflict prevention", "dee kon-flikt-pre-ven-tsyon"],
    ["die Legitimität", "legitimacy", "dee leh-gi-ti-mee-teht"],
    ["zurückstellen", "to set aside / postpone", "tsoo-rook-shtel-len"]
  ], "What does the diplomat identify as essential for international institutions to be effective?", ["Political willingness to pursue shared long-term goals.", "The complete removal of national governments.", "The avoidance of international negotiations."], 0, "Discuss the strengths and limitations of international organisations and explain how multilateral cooperation could be improved."),

  makeDialogue("c1-22", "C1", "Professional Ethics", "Responding to conflicts of interest", "Two senior professionals discuss an ethical dilemma.", [
    ["Mitarbeiterin", "Ich bin auf eine Situation gestoßen, in der persönliche Interessen eines Auftragnehmers möglicherweise unsere Beschaffungsentscheidung beeinflussen.", "I've encountered a situation in which a contractor's personal interests may be influencing our procurement decision."],
    ["Vorgesetzter", "Haben Sie konkrete Hinweise auf einen Interessenkonflikt?", "Do you have specific indications of a conflict of interest?"],
    ["Mitarbeiterin", "Es gibt geschäftliche Verbindungen, die bisher nicht offengelegt wurden.", "There are business connections that have not yet been disclosed."],
    ["Vorgesetzter", "Dann sollten wir die Angelegenheit sachlich dokumentieren und das zuständige Compliance-Team einbeziehen.", "Then we should document the matter objectively and involve the relevant compliance team."],
    ["Mitarbeiterin", "Ich möchte vermeiden, vorschnelle Schlussfolgerungen zu ziehen oder jemanden unbegründet zu beschuldigen.", "I want to avoid jumping to conclusions or making an unfounded accusation against anyone."],
    ["Vorgesetzter", "Das ist richtig. Gleichzeitig dürfen mögliche Regelverstöße nicht aus Bequemlichkeit ignoriert werden.", "That's right. At the same time, potential violations must not be ignored out of convenience."],
    ["Mitarbeiterin", "Sollten wir bis zur Klärung alternative Anbieter prüfen?", "Should we examine alternative suppliers until the matter is clarified?"],
    ["Vorgesetzter", "Das wäre sinnvoll, sofern das Verfahren transparent bleibt und für alle Beteiligten dieselben Maßstäbe gelten.", "That would make sense, provided the process remains transparent and the same standards apply to everyone involved."]
  ], [
    ["der Auftragnehmer", "contractor", "der owf-trahks-ney-mer"],
    ["die Beschaffungsentscheidung", "procurement decision", "dee buh-shaf-oongs-ent-shy-doong"],
    ["der Interessenkonflikt", "conflict of interest", "der in-teh-res-sen-kon-flikt"],
    ["der Regelverstoß", "rule violation", "der rey-gel-fer-shtoss"],
    ["der Maßstab", "standard / criterion", "der mahs-shtahp"]
  ], "What does the supervisor recommend doing first?", ["Documenting the matter and involving the compliance team.", "Publicly accusing the contractor.", "Ignoring the issue until the contract ends."], 0, "Discuss an ethical dilemma involving a possible conflict of interest. Explain how to act fairly, transparently and responsibly."),

  makeDialogue("c1-23", "C1", "Language, Identity and Society", "Exploring linguistic diversity", "Two sociolinguists discuss language and social identity.", [
    ["Linguistin", "Sprache dient nicht nur der Verständigung, sondern prägt auch Zugehörigkeit und gesellschaftliche Identität.", "Language serves not only communication but also shapes belonging and social identity."],
    ["Kollege", "Das zeigt sich besonders deutlich bei mehrsprachigen Gemeinschaften, in denen Menschen je nach Kontext unterschiedliche sprachliche Ressourcen nutzen.", "This is particularly evident in multilingual communities, where people use different linguistic resources depending on the context."],
    ["Linguistin", "Dennoch werden bestimmte Akzente und Sprachvarianten gesellschaftlich häufig höher bewertet als andere.", "Nevertheless, certain accents and language varieties are often valued more highly by society than others."],
    ["Kollege", "Solche Bewertungen können bestehende Machtverhältnisse widerspiegeln und soziale Ausgrenzung verstärken.", "Such judgements can reflect existing power structures and reinforce social exclusion."],
    ["Linguistin", "Deshalb sollte sprachliche Bildung Vielfalt anerkennen, ohne gemeinsame Verständigungsstandards aufzugeben.", "That is why language education should recognise diversity without abandoning shared standards of communication."],
    ["Kollege", "Das ist ein anspruchsvoller Balanceakt, der auch die gesellschaftliche Bewertung von Mehrsprachigkeit betrifft.", "That is a demanding balancing act, which also concerns society's evaluation of multilingualism."],
    ["Linguistin", "Mehrsprachigkeit sollte nicht als Defizit, sondern als Ressource betrachtet werden.", "Multilingualism should be regarded not as a deficiency but as a resource."],
    ["Kollege", "Eine solche Perspektive könnte Bildungseinrichtungen inklusiver und sprachlich gerechter gestalten.", "Such a perspective could make educational institutions more inclusive and linguistically fair."]
  ], [
    ["die Zugehörigkeit", "belonging", "dee tsoo-geh-hor-ikh-kite"],
    ["die Sprachvariante", "language variety", "dee shprakh-va-ree-an-teh"],
    ["das Machtverhältnis", "power relationship", "das makht-fer-heltniss"],
    ["der Balanceakt", "balancing act", "der ba-lants-akt"],
    ["das Defizit", "deficiency", "das de-fi-tsit"]
  ], "How does the linguist suggest society should view multilingualism?", ["As a resource rather than a deficiency.", "As an obstacle to education.", "As something that should be restricted."], 0, "Discuss the relationship between language, identity and social inclusion. Consider accents, multilingualism and educational equality."),

  makeDialogue("c1-24", "C1", "The Limits of Economic Growth", "Rethinking prosperity", "Two researchers discuss alternative ways of measuring societal progress.", [
    ["Forscher", "Das Bruttoinlandsprodukt wird häufig als zentraler Maßstab wirtschaftlichen Erfolgs herangezogen.", "Gross domestic product is often used as the central measure of economic success."],
    ["Kollegin", "Allerdings bildet es weder die Verteilung des Wohlstands noch ökologische Folgekosten angemessen ab.", "However, it does not adequately reflect either the distribution of prosperity or environmental consequences."],
    ["Forscher", "Eine wachsende Wirtschaftsleistung bedeutet also nicht zwangsläufig, dass sich die Lebensqualität verbessert.", "Increasing economic output therefore does not necessarily mean that quality of life improves."],
    ["Kollegin", "Genau. Gesundheitsversorgung, Bildung, soziale Sicherheit und ökologische Stabilität müssen ebenfalls berücksichtigt werden.", "Exactly. Healthcare, education, social security and ecological stability must also be taken into account."],
    ["Forscher", "Die Herausforderung besteht darin, alternative Indikatoren zu entwickeln, die politisch nachvollziehbar und international vergleichbar sind.", "The challenge is to develop alternative indicators that are politically understandable and internationally comparable."],
    ["Kollegin", "Zudem sollten solche Kennzahlen nicht nur zusätzliche Berichte erzeugen, sondern tatsächliche Entscheidungen beeinflussen.", "Furthermore, such indicators should not merely generate additional reports but should influence actual decisions."],
    ["Forscher", "Das würde allerdings eine Veränderung etablierter wirtschaftspolitischer Prioritäten erfordern.", "That would, however, require a change in established economic policy priorities."],
    ["Kollegin", "Wohlstand sollte letztlich daran gemessen werden, welche Lebensbedingungen eine Gesellschaft langfristig ermöglicht.", "Ultimately, prosperity should be measured by the living conditions a society enables in the long term."]
  ], [
    ["das Bruttoinlandsprodukt", "gross domestic product", "das broo-to-in-lants-pro-dookt"],
    ["die Folgekosten", "subsequent costs / external costs", "dee fol-geh-kos-ten"],
    ["die Lebensqualität", "quality of life", "dee ley-bens-kva-li-teht"],
    ["der Indikator", "indicator", "der in-di-kah-tor"],
    ["die Kennzahl", "key figure / metric", "dee ken-tsahl"]
  ], "What limitation of GDP does the colleague highlight?", ["It does not adequately reflect wealth distribution or environmental costs.", "It measures education too accurately.", "It cannot be calculated internationally."], 0, "Debate whether economic growth is an adequate measure of prosperity and suggest alternative indicators."),

  makeDialogue("c1-25", "C1", "The Future of Democracy", "Strengthening democratic resilience", "Two political analysts discuss pressures facing democratic institutions.", [
    ["Analystin", "Demokratische Institutionen stehen unter Druck, wenn gesellschaftliche Polarisierung und politisches Misstrauen zunehmen.", "Democratic institutions come under pressure when social polarisation and political distrust increase."],
    ["Kollege", "Dabei reicht es nicht aus, demokratische Verfahren formal aufrechtzuerhalten.", "It is not enough merely to maintain democratic procedures formally."],
    ["Analystin", "Entscheidend ist auch, ob Bürgerinnen und Bürger tatsächlich Einflussmöglichkeiten wahrnehmen und politische Entscheidungen nachvollziehen können.", "What is also decisive is whether citizens can genuinely exercise influence and understand political decisions."],
    ["Kollege", "Dafür braucht es zugängliche Beteiligungsformate, unabhängige Institutionen und eine funktionierende öffentliche Debatte.", "That requires accessible participation formats, independent institutions and a functioning public debate."],
    ["Analystin", "Allerdings darf Beteiligung nicht auf symbolische Konsultationen beschränkt bleiben.", "However, participation must not be limited to symbolic consultations."],
    ["Kollege", "Richtig. Rückmeldungen müssen erkennbar in Entscheidungsprozesse einfließen.", "Correct. Feedback must visibly feed into decision-making processes."],
    ["Analystin", "Zugleich müssen demokratische Gesellschaften lernen, mit grundlegenden Meinungsverschiedenheiten konstruktiv umzugehen.", "At the same time, democratic societies must learn to deal constructively with fundamental disagreements."],
    ["Kollege", "Demokratische Widerstandsfähigkeit entsteht letztlich durch Institutionen, politische Kultur und aktive gesellschaftliche Beteiligung.", "Ultimately, democratic resilience arises through institutions, political culture and active social participation."]
  ], [
    ["die Polarisierung", "polarisation", "dee po-lah-ree-zee-roong"],
    ["aufrechterhalten", "to maintain", "owf-rekh-ter-halt-en"],
    ["die Beteiligungsform", "form of participation", "dee buh-ty-lee-goongs-form"],
    ["einfließen", "to feed into", "ayn-fly-sen"],
    ["die Widerstandsfähigkeit", "resilience", "dee vee-der-shtants-fay-ikh-kite"]
  ], "What does the analyst say is necessary for democratic resilience?", ["Strong institutions, political culture and active participation.", "The removal of public debate.", "Limiting citizens' access to decision-making."], 0, "Discuss the challenges facing modern democracies and suggest ways to strengthen public participation and institutional trust.")
];


// ============================================================
// C2 CONVERSATIONS — 25
// ============================================================

const c2Conversations = [
  makeDialogue("c2-01", "C2", "The Paradox of Technological Progress", "Critically examining progress and unintended consequences", "Two intellectuals debate whether technological advancement necessarily improves human life.", [
    ["Professor", "Technologischer Fortschritt wird häufig mit gesellschaftlichem Fortschritt gleichgesetzt, obwohl beide Entwicklungen keineswegs zwangsläufig parallel verlaufen.", "Technological progress is often equated with social progress, although the two developments by no means necessarily proceed in parallel."],
    ["Kollegin", "Das ist ein entscheidender Punkt. Eine Innovation kann Effizienz steigern und zugleich neue Abhängigkeiten oder Formen der Ungleichheit hervorbringen.", "That is a crucial point. An innovation can increase efficiency while simultaneously creating new dependencies or forms of inequality."],
    ["Professor", "Man denke etwa an digitale Infrastrukturen, deren Komfort kaum noch von der Bereitschaft zur Preisgabe persönlicher Daten zu trennen ist.", "Consider digital infrastructures, whose convenience can hardly be separated from the willingness to surrender personal data."],
    ["Kollegin", "Gleichwohl wäre es verfehlt, daraus eine grundsätzlich technikfeindliche Haltung abzuleiten.", "Nevertheless, it would be misguided to infer a fundamentally anti-technology position from this."],
    ["Professor", "Selbstverständlich. Die eigentliche Frage lautet, wer die Richtung des Fortschritts bestimmt und nach welchen Maßstäben seine Folgen bewertet werden.", "Of course. The real question is who determines the direction of progress and according to what criteria its consequences are evaluated."],
    ["Kollegin", "Dafür bedarf es einer öffentlichen Auseinandersetzung, die weder technologische Euphorie noch pauschale Ablehnung zum Ausgangspunkt nimmt.", "That requires public debate that takes neither technological euphoria nor blanket rejection as its starting point."],
    ["Professor", "Technologie ist schließlich kein autonomer Akteur, sondern wird innerhalb gesellschaftlicher Macht- und Interessenstrukturen gestaltet.", "After all, technology is not an autonomous actor but is shaped within structures of social power and interests."],
    ["Kollegin", "Fortschritt sollte deshalb nicht allein daran gemessen werden, was technisch machbar ist, sondern daran, was menschlich und gesellschaftlich wünschenswert erscheint.", "Progress should therefore be measured not merely by what is technically possible but by what appears desirable from a human and social perspective."]
  ], [
    ["zwangsläufig", "inevitably", "tsvangs-loy-fig"],
    ["hervorbringen", "to bring about", "her-for-bring-en"],
    ["verfehlt", "misguided", "fer-feylt"],
    ["die Auseinandersetzung", "critical engagement", "dee ows-ayn-an-der-zet-soong"],
    ["wünschenswert", "desirable", "voensh-ens-vert"]
  ], "What does the professor suggest should determine whether progress is desirable?", ["Its broader human and social consequences.", "Its technical sophistication alone.", "The speed at which products reach the market."], 0, "Discuss whether technological progress should be judged by technical capability or by its wider effects on human life."),

  makeDialogue("c2-02", "C2", "The Nature of Truth", "Examining knowledge, evidence and interpretation", "Two philosophers discuss how truth is established in public and academic discourse.", [
    ["Philosophin", "Die Vorstellung, Wahrheit lasse sich unabhängig von jeder Perspektive erfassen, ist erkenntnistheoretisch durchaus umstritten.", "The idea that truth can be grasped independently of every perspective is epistemologically quite controversial."],
    ["Kollege", "Daraus folgt allerdings nicht, dass sämtliche Behauptungen gleichermaßen gültig oder einer Überprüfung entzogen wären.", "That does not, however, mean that all claims are equally valid or exempt from verification."],
    ["Philosophin", "Gewiss. Zwischen der Anerkennung unterschiedlicher Perspektiven und einem beliebigen Relativismus besteht ein erheblicher Unterschied.", "Certainly. There is a considerable difference between acknowledging different perspectives and arbitrary relativism."],
    ["Kollege", "Wissenschaftliche Erkenntnis beruht gerade darauf, dass Annahmen anhand nachvollziehbarer Methoden geprüft und gegebenenfalls revidiert werden.", "Scientific knowledge is precisely based on examining assumptions through comprehensible methods and revising them where necessary."],
    ["Philosophin", "Dabei bleibt jede Erkenntnis vorläufig, ohne deshalb wertlos zu sein.", "Every finding remains provisional without therefore being worthless."],
    ["Kollege", "Das Problem öffentlicher Debatten besteht häufig darin, dass Unsicherheit als Schwäche und Überzeugung als Beweis missverstanden wird.", "The problem with public debates is often that uncertainty is mistaken for weakness and conviction for proof."],
    ["Philosophin", "Eine reife Wissenskultur müsste hingegen die Bereitschaft fördern, eigene Überzeugungen angesichts überzeugender Gegenbelege zu hinterfragen.", "A mature knowledge culture should instead encourage the willingness to question one's own beliefs in the face of compelling counter-evidence."],
    ["Kollege", "Intellektuelle Redlichkeit zeigt sich somit nicht in Unfehlbarkeit, sondern in der Bereitschaft zur Korrektur.", "Intellectual integrity is therefore demonstrated not through infallibility but through a willingness to correct oneself."]
  ], [
    ["erkenntnistheoretisch", "epistemological", "er-kennt-niss-teh-oh-reh-tish"],
    ["der Relativismus", "relativism", "der reh-la-ti-viss-moos"],
    ["revidieren", "to revise", "reh-vee-dee-ren"],
    ["die Redlichkeit", "integrity / honesty", "dee reht-likh-kite"],
    ["die Unfehlbarkeit", "infallibility", "dee oon-feyl-bar-kite"]
  ], "According to the colleague, what demonstrates intellectual integrity?", ["A willingness to revise one's beliefs when presented with compelling evidence.", "Never expressing uncertainty.", "Defending every initial assumption."], 0, "Discuss the difference between intellectual openness and relativism. Explain how evidence and uncertainty should be handled."),

  makeDialogue("c2-03", "C2", "The Legitimacy of Global Governance", "Questioning authority beyond national borders", "Two international law scholars discuss the legitimacy of global institutions.", [
    ["Jurist", "Globale Institutionen treffen zunehmend Entscheidungen mit erheblichen Auswirkungen auf Menschen, die an ihrer Entstehung nur mittelbar beteiligt sind.", "Global institutions increasingly make decisions with significant effects on people who are only indirectly involved in their creation."],
    ["Kollegin", "Damit stellt sich die Frage nach ihrer demokratischen Legitimation, insbesondere wenn Entscheidungsbefugnisse nicht unmittelbar auf gewählte Vertreter zurückgehen.", "This raises the question of their democratic legitimacy, particularly when decision-making powers do not derive directly from elected representatives."],
    ["Jurist", "Gleichzeitig lassen sich transnationale Probleme kaum bewältigen, wenn jeder Staat ausschließlich seine eigenen Präferenzen verfolgt.", "At the same time, transnational problems can hardly be addressed if every state pursues exclusively its own preferences."],
    ["Kollegin", "Die Herausforderung besteht also darin, kollektive Handlungsfähigkeit mit Rechenschaftspflicht und Beteiligung zu verbinden.", "The challenge, then, is to combine collective capacity to act with accountability and participation."],
    ["Jurist", "Eine bloße Erweiterung institutioneller Kompetenzen würde dieses Legitimationsdefizit nicht zwangsläufig beheben.", "A mere expansion of institutional powers would not necessarily remedy this legitimacy deficit."],
    ["Kollegin", "Erforderlich wären vielmehr transparente Verfahren, nachvollziehbare Zuständigkeiten und wirksame Kontrollmechanismen.", "What would be required instead are transparent procedures, understandable responsibilities and effective oversight mechanisms."],
    ["Jurist", "Darüber hinaus müssen auch weniger einflussreiche Staaten und betroffene Bevölkerungsgruppen angemessen repräsentiert werden.", "Furthermore, less influential states and affected populations must also be adequately represented."],
    ["Kollegin", "Internationale Handlungsfähigkeit gewinnt ihre Legitimität schließlich nicht allein durch Effizienz, sondern durch faire und verantwortliche Entscheidungsprozesse.", "After all, international capacity to act derives its legitimacy not from efficiency alone but from fair and accountable decision-making processes."]
  ], [
    ["die Legitimation", "legitimacy", "dee leh-gi-ti-ma-tsyon"],
    ["mittelbar", "indirectly", "mit-tel-bar"],
    ["die Rechenschaftspflicht", "accountability", "dee rekh-en-shafts-pflikht"],
    ["das Legitimationsdefizit", "legitimacy deficit", "das leh-gi-ti-ma-tsyons-deh-fi-tsit"],
    ["die Zuständigkeit", "responsibility / jurisdiction", "dee tsoo-shten-dikh-kite"]
  ], "What does the jurist say is insufficient to address the legitimacy deficit?", ["Simply expanding institutional powers.", "Improving transparency.", "Clarifying institutional responsibilities."], 0, "Debate the democratic legitimacy of international institutions and consider representation, accountability and effectiveness."),

  makeDialogue("c2-04", "C2", "The Limits of Economic Rationality", "Exploring the assumptions behind market behaviour", "Two economists challenge the assumption that economic decisions are always rational.", [
    ["Ökonom", "Das Modell des vollständig rational handelnden Marktteilnehmers besitzt zwar analytische Eleganz, bildet menschliches Verhalten jedoch nur unvollständig ab.", "The model of the fully rational market participant has analytical elegance, but only incompletely reflects human behaviour."],
    ["Kollegin", "Insbesondere soziale Normen, emotionale Faktoren und begrenzte Informationsverarbeitung beeinflussen wirtschaftliche Entscheidungen.", "Social norms, emotional factors and limited information processing in particular influence economic decisions."],
    ["Ökonom", "Die Verhaltensökonomie hat überzeugend gezeigt, dass Menschen systematisch von den Annahmen klassischer Modelle abweichen.", "Behavioural economics has convincingly shown that people systematically deviate from the assumptions of classical models."],
    ["Kollegin", "Allerdings sollte man daraus nicht schließen, dass rationale Modelle grundsätzlich unbrauchbar wären.", "However, one should not conclude from this that rational models are fundamentally useless."],
    ["Ökonom", "Natürlich nicht. Ihre Aussagekraft hängt davon ab, welche Fragestellung untersucht und welche Annahmen offengelegt werden.", "Of course not. Their explanatory power depends on the question being investigated and the assumptions being made explicit."],
    ["Kollegin", "Problematisch wird es erst, wenn vereinfachende Modelle als vollständige Beschreibung gesellschaftlicher Wirklichkeit missverstanden werden.", "It becomes problematic only when simplified models are mistaken for complete descriptions of social reality."],
    ["Ökonom", "Eine pluralistische Wirtschaftswissenschaft sollte daher unterschiedliche methodische Zugänge miteinander ins Gespräch bringen.", "A pluralistic economics should therefore bring different methodological approaches into dialogue."],
    ["Kollegin", "Gerade darin liegt ihre Stärke: komplexe Phänomene aus mehreren theoretischen Perspektiven zu beleuchten.", "That is precisely its strength: illuminating complex phenomena from several theoretical perspectives."]
  ], [
    ["die analytische Eleganz", "analytical elegance", "dee a-na-ly-tee-sheh eh-le-gants"],
    ["die Informationsverarbeitung", "information processing", "dee in-for-ma-tsyons-fer-ar-by-toong"],
    ["systematisch", "systematically", "zis-teh-ma-tish"],
    ["die Aussagekraft", "explanatory power", "dee ows-zah-geh-kraft"],
    ["pluralistisch", "pluralistic", "ploo-ra-lis-tish"]
  ], "What limitation of classical economic models do the speakers identify?", ["They do not fully capture human behaviour.", "They cannot be used for any economic analysis.", "They completely ignore financial markets."], 0, "Discuss the strengths and limitations of rational economic models and explain why methodological pluralism can be valuable."),

  makeDialogue("c2-05", "C2", "The Ethics of Scientific Intervention", "Considering the moral implications of research", "Two scientists debate the ethical boundaries of emerging biomedical research.", [
    ["Forscherin", "Die Erweiterung wissenschaftlicher Handlungsmöglichkeiten wirft zwangsläufig Fragen auf, die über die technische Machbarkeit hinausgehen.", "The expansion of scientific capabilities inevitably raises questions that go beyond technical feasibility."],
    ["Kollege", "Gerade bei Eingriffen in menschliche biologische Prozesse müssen Nutzen, Risiken und mögliche Langzeitfolgen sorgfältig gegeneinander abgewogen werden.", "Particularly with interventions in human biological processes, benefits, risks and possible long-term consequences must be carefully weighed against one another."],
    ["Forscherin", "Dabei dürfen wir nicht übersehen, dass auch das Unterlassen bestimmter Forschung ethisch relevante Folgen haben kann.", "We must not overlook the fact that refraining from certain research can also have ethically relevant consequences."],
    ["Kollege", "Das stimmt, rechtfertigt aber nicht jede Form des Experimentierens.", "That's true, but it does not justify every form of experimentation."],
    ["Forscherin", "Entscheidend wäre ein Verfahren, das wissenschaftliche Freiheit mit unabhängiger ethischer Prüfung und öffentlicher Rechenschaft verbindet.", "What would be decisive is a process that combines scientific freedom with independent ethical review and public accountability."],
    ["Kollege", "Darüber hinaus müssen mögliche Auswirkungen auf künftige Generationen berücksichtigt werden.", "Furthermore, possible effects on future generations must be considered."],
    ["Forscherin", "Eine rein gegenwartsbezogene Nutzenabwägung wäre angesichts langfristiger und möglicherweise irreversibler Folgen unzureichend.", "A purely present-focused assessment of benefits would be inadequate given long-term and potentially irreversible consequences."],
    ["Kollege", "Verantwortungsvolle Forschung setzt somit voraus, dass wir auch die Grenzen unseres Wissens ernst nehmen.", "Responsible research therefore requires us to take the limits of our knowledge seriously as well."]
  ], [
    ["die Machbarkeit", "feasibility", "dee makh-bar-kite"],
    ["gegeneinander abwägen", "to weigh against each other", "geh-gen-ayn-an-der ap-vey-gen"],
    ["das Unterlassen", "refraining / omission", "das oon-ter-lass-en"],
    ["irreversibel", "irreversible", "ir-re-ver-zee-bel"],
    ["gegenwartsbezogen", "present-focused", "geh-gen-varts-buh-tsoh-gen"]
  ], "What does the researcher say must be considered in addition to immediate benefits?", ["Long-term consequences for future generations.", "Only the commercial value of research.", "The speed at which experiments can be completed."], 0, "Discuss ethical boundaries in scientific research, considering uncertainty, future generations and the responsibilities of researchers."),

  makeDialogue("c2-06", "C2", "The Politics of Historical Memory", "Examining how societies interpret the past", "Two historians discuss public memory and historical responsibility.", [
    ["Historikerin", "Gesellschaftliche Erinnerung ist keineswegs eine neutrale Wiedergabe vergangener Ereignisse.", "Collective memory is by no means a neutral reproduction of past events."],
    ["Kollege", "Vielmehr wird sie durch gegenwärtige Interessen, politische Deutungsmuster und institutionelle Entscheidungen geprägt.", "Rather, it is shaped by present-day interests, political interpretive frameworks and institutional decisions."],
    ["Historikerin", "Daraus ergibt sich die Gefahr, dass bestimmte Erfahrungen hervorgehoben und andere systematisch marginalisiert werden.", "This creates the risk that certain experiences are emphasised while others are systematically marginalised."],
    ["Kollege", "Allerdings darf die Kritik an selektiver Erinnerung nicht dazu führen, historische Tatsachen beliebig umzudeuten.", "However, criticism of selective memory must not lead to historical facts being reinterpreted arbitrarily."],
    ["Historikerin", "Gerade deshalb braucht es eine quellenkritische Forschung, die unterschiedliche Perspektiven berücksichtigt und dennoch methodische Maßstäbe einhält.", "That is precisely why source-critical research is needed, taking different perspectives into account while maintaining methodological standards."],
    ["Kollege", "Öffentliche Gedenkkultur sollte daher nicht nur Konsens herstellen, sondern auch Raum für kritische Auseinandersetzung bieten.", "Public commemorative culture should therefore not merely create consensus but also provide space for critical examination."],
    ["Historikerin", "Erinnerung kann schließlich Verantwortung begründen, sofern sie nicht zur bloßen politischen Instrumentalisierung verkommt.", "After all, memory can establish responsibility, provided it does not deteriorate into mere political instrumentalisation."],
    ["Kollege", "Eine demokratische Gesellschaft muss deshalb aushalten können, dass ihre Vergangenheit komplexer ist als jede vereinfachende Erzählung.", "A democratic society must therefore be able to accept that its past is more complex than any simplifying narrative."]
  ], [
    ["die Wiedergabe", "reproduction / account", "dee vee-der-gah-beh"],
    ["das Deutungsmuster", "interpretive framework", "das doy-toongs-moos-ter"],
    ["marginalisieren", "to marginalise", "mar-gi-na-lee-zee-ren"],
    ["quellenkritisch", "source-critical", "kvel-len-kree-tish"],
    ["die Instrumentalisierung", "instrumentalisation", "dee in-stroo-men-ta-lee-zee-roong"]
  ], "What does the historian say public commemorative culture should provide?", ["Space for critical examination as well as shared remembrance.", "A single uncontested interpretation of history.", "A way to remove uncomfortable historical evidence."], 0, "Discuss how societies remember difficult historical events and how public memory can balance evidence, responsibility and debate."),

  makeDialogue("c2-07", "C2", "The Philosophy of Language", "Investigating meaning and interpretation", "Two linguists discuss how language shapes the way people understand the world.", [
    ["Linguist", "Sprache ist nicht lediglich ein neutrales Instrument zur Übermittlung bereits vollständig ausgeformter Gedanken.", "Language is not merely a neutral instrument for transmitting thoughts that have already been fully formed."],
    ["Kollegin", "Sie stellt vielmehr die begrifflichen Mittel bereit, mit denen wir Erfahrungen ordnen und Wirklichkeit interpretieren.", "Rather, it provides the conceptual means through which we organise experiences and interpret reality."],
    ["Linguist", "Gleichzeitig wäre es überzogen, daraus eine vollständige Determination des Denkens durch Sprache abzuleiten.", "At the same time, it would be excessive to infer that thought is entirely determined by language."],
    ["Kollegin", "Gewiss. Menschen können bestehende Begriffe hinterfragen, neue Ausdrucksformen entwickeln und Bedeutungen verschieben.", "Certainly. People can question existing concepts, develop new forms of expression and shift meanings."],
    ["Linguist", "Interessant ist gerade das Wechselverhältnis zwischen sprachlichen Strukturen und gesellschaftlicher Erfahrung.", "What is particularly interesting is the reciprocal relationship between linguistic structures and social experience."],
    ["Kollegin", "Dieses Wechselverhältnis zeigt sich etwa darin, dass gesellschaftliche Veränderungen häufig neue Begriffe hervorbringen.", "This reciprocal relationship can be seen, for example, in the way social changes often generate new concepts."],
    ["Linguist", "Umgekehrt können neue Begriffe Wahrnehmungen verändern und bislang unbeachtete Erfahrungen sichtbar machen.", "Conversely, new concepts can change perceptions and make previously overlooked experiences visible."],
    ["Kollegin", "Sprache bildet Wirklichkeit somit nicht nur ab, sondern wirkt an ihrer gesellschaftlichen Deutung mit.", "Language therefore does not merely represent reality but also contributes to its social interpretation."]
  ], [
    ["die Übermittlung", "transmission", "dee oo-ber-mit-loong"],
    ["ausgeformt", "fully developed / formulated", "ows-geh-formt"],
    ["die Determination", "determination", "dee de-ter-mi-na-tsyon"],
    ["das Wechselverhältnis", "reciprocal relationship", "das vek-sel-fer-heltniss"],
    ["die Wahrnehmung", "perception", "dee var-ney-moong"]
  ], "What relationship between language and reality does the linguist describe?", ["Language both represents reality and contributes to its interpretation.", "Language has no influence on human experience.", "Language determines every thought completely."], 0, "Discuss whether language shapes thought or merely expresses it. Support your argument with examples."),

  makeDialogue("c2-08", "C2", "The Future of International Law", "Assessing law in a changing world order", "Two legal experts examine the challenges facing international law.", [
    ["Juristin", "Das internationale Recht steht vor der Schwierigkeit, verbindliche Normen in einer zunehmend fragmentierten Weltordnung durchzusetzen.", "International law faces the difficulty of enforcing binding norms in an increasingly fragmented world order."],
    ["Kollege", "Die formale Existenz einer Norm bedeutet schließlich noch nicht, dass Staaten sie in der Praxis konsequent befolgen.", "After all, the formal existence of a rule does not mean that states consistently follow it in practice."],
    ["Juristin", "Dennoch wäre es voreilig, daraus auf die Bedeutungslosigkeit internationaler Rechtsnormen zu schließen.", "Nevertheless, it would be premature to conclude from this that international legal norms are meaningless."],
    ["Kollege", "Sie schaffen zumindest gemeinsame Bezugspunkte, anhand derer staatliches Handeln bewertet und kritisiert werden kann.", "At the very least, they create common reference points through which state conduct can be assessed and criticised."],
    ["Juristin", "Die eigentliche Herausforderung liegt in der ungleichen Durchsetzung und den begrenzten institutionellen Möglichkeiten.", "The real challenge lies in unequal enforcement and limited institutional capacity."],
    ["Kollege", "Eine stärkere internationale Gerichtsbarkeit könnte Abhilfe schaffen, sofern ihre Unabhängigkeit gewährleistet bleibt.", "Stronger international judicial authority could help, provided its independence is guaranteed."],
    ["Juristin", "Zugleich darf die Entwicklung nicht ausschließlich auf juristische Mechanismen reduziert werden; politische Kooperation bleibt unverzichtbar.", "At the same time, development must not be reduced exclusively to legal mechanisms; political cooperation remains indispensable."],
    ["Kollege", "Internationales Recht ist daher weniger als fertige Ordnung denn als fortlaufender institutioneller und politischer Aushandlungsprozess zu verstehen.", "International law should therefore be understood less as a finished order than as an ongoing institutional and political process of negotiation."]
  ], [
    ["die Weltordnung", "world order", "dee velt-ord-noong"],
    ["die Rechtsnorm", "legal norm", "dee rekhts-norm"],
    ["voreilig", "premature", "for-aye-likh"],
    ["die Gerichtsbarkeit", "judicial authority", "dee geh-rikhts-bar-kite"],
    ["der Aushandlungsprozess", "negotiation process", "der ows-han-dloongs-pro-tsess"]
  ], "Why does the colleague argue that international law is not meaningless?", ["It provides common standards for assessing state conduct.", "All states always follow international rules.", "It removes the need for political cooperation."], 0, "Discuss the strengths and limitations of international law and explain how legal and political mechanisms can complement each other."),

  makeDialogue("c2-09", "C2", "The Ethics of Economic Inequality", "Questioning fairness and social obligation", "Two philosophers discuss the moral implications of unequal wealth.", [
    ["Philosophin", "Die moralische Bewertung wirtschaftlicher Ungleichheit hängt maßgeblich davon ab, welche Vorstellungen von Gerechtigkeit einer Gesellschaft zugrunde liegen.", "The moral evaluation of economic inequality depends largely on the conceptions of justice underlying a society."],
    ["Kollege", "Manche Ansätze betonen die Gleichheit der Ausgangsbedingungen, andere die Freiheit individueller Entscheidungen oder die Begrenzung extremer Unterschiede.", "Some approaches emphasise equality of starting conditions, others the freedom of individual choices or the limitation of extreme disparities."],
    ["Philosophin", "Dabei ist zu berücksichtigen, dass formale Chancengleichheit wenig bedeutet, wenn strukturelle Hindernisse den Zugang zu Bildung und Ressourcen einschränken.", "It must be considered that formal equality of opportunity means little if structural barriers restrict access to education and resources."],
    ["Kollege", "Gleichzeitig lässt sich nicht jede Ungleichheit ohne Weiteres als ungerecht bezeichnen.", "At the same time, not every inequality can readily be described as unjust."],
    ["Philosophin", "Das ist richtig. Entscheidend ist unter anderem, ob Unterschiede auf faire Verfahren zurückgehen und gesellschaftliche Teilhabe nicht untergraben.", "That's right. What matters, among other things, is whether disparities arise from fair procedures and do not undermine social participation."],
    ["Kollege", "Eine tragfähige Gerechtigkeitskonzeption muss daher individuelle Freiheit und soziale Verantwortung zusammendenken.", "A viable conception of justice must therefore consider individual freedom and social responsibility together."],
    ["Philosophin", "Die Debatte lässt sich folglich nicht durch eine einzige Verteilungsformel abschließend beantworten.", "Consequently, the debate cannot be conclusively answered by a single formula for distribution."],
    ["Kollege", "Sie verlangt vielmehr eine fortlaufende Auseinandersetzung mit den institutionellen Bedingungen eines fairen Zusammenlebens.", "Rather, it requires ongoing engagement with the institutional conditions of fair coexistence."]
  ], [
    ["die Ausgangsbedingung", "starting condition", "dee ows-gangs-buh-ding-oong"],
    ["die Chancengleichheit", "equality of opportunity", "dee khan-tsen-glykh-hite"],
    ["die Teilhabe", "participation", "dee tyle-hah-beh"],
    ["die Gerechtigkeitskonzeption", "conception of justice", "dee geh-rekh-tikh-kites-kon-tsep-tsyon"],
    ["die Verteilungsformel", "distribution formula", "dee fer-ty-loongs-for-mel"]
  ], "What does the philosopher say must be considered when evaluating inequality?", ["Whether disparities arise from fair processes and preserve participation.", "Whether everyone earns exactly the same income.", "Whether economic differences can be eliminated completely."], 0, "Explore different theories of economic justice and explain how freedom, opportunity and social responsibility can be reconciled."),

  makeDialogue("c2-10", "C2", "The Meaning of Cultural Authenticity", "Questioning tradition and modern identity", "Two cultural critics discuss the meaning of authenticity in contemporary culture.", [
    ["Kritikerin", "Der Begriff kultureller Authentizität wird häufig verwendet, als ließe sich eine unveränderte ursprüngliche Identität eindeutig bestimmen.", "The concept of cultural authenticity is often used as though an unchanged original identity could be clearly defined."],
    ["Kollege", "Dabei sind kulturelle Traditionen stets Ergebnis historischer Begegnungen, Anpassungen und Aushandlungen.", "Yet cultural traditions are always the result of historical encounters, adaptations and negotiations."],
    ["Kritikerin", "Eine starre Vorstellung von Authentizität kann deshalb dazu führen, dass bestimmte Gruppen als weniger legitim dargestellt werden.", "A rigid idea of authenticity can therefore lead to certain groups being portrayed as less legitimate."],
    ["Kollege", "Andererseits darf die Betonung kultureller Veränderlichkeit nicht dazu dienen, historische Kontinuitäten zu leugnen.", "On the other hand, emphasising cultural change must not serve to deny historical continuities."],
    ["Kritikerin", "Es geht vielmehr darum, Identität als dynamischen Prozess zu begreifen, ohne die Bedeutung gemeinsamer Erinnerung zu unterschätzen.", "Rather, it is about understanding identity as a dynamic process without underestimating the importance of shared memory."],
    ["Kollege", "Damit wird auch verständlich, weshalb kulturelle Selbstbestimmung nicht von außen anhand vermeintlich objektiver Kriterien festgelegt werden sollte.", "This also explains why cultural self-determination should not be defined externally according to supposedly objective criteria."],
    ["Kritikerin", "Authentizität wäre dann weniger eine Frage historischer Reinheit als eine Frage selbstbestimmter Bedeutung.", "Authenticity would then be less a question of historical purity than of self-determined meaning."],
    ["Kollege", "Eine solche Perspektive ermöglicht es, kulturelle Kontinuität und Veränderung zugleich ernst zu nehmen.", "Such a perspective makes it possible to take cultural continuity and change seriously at the same time."]
  ], [
    ["unverändert", "unchanged", "oon-fer-en-dert"],
    ["die Aushandlung", "negotiation", "dee ows-han-dloong"],
    ["die Kontinuität", "continuity", "dee kon-tee-noo-ee-teht"],
    ["dynamisch", "dynamic", "doo-nah-mish"],
    ["die Selbstbestimmung", "self-determination", "dee zelbst-buh-shtim-moong"]
  ], "How does the critic suggest authenticity should be understood?", ["As self-determined meaning rather than historical purity.", "As an identity that must never change.", "As something defined exclusively by external authorities."], 0, "Discuss cultural authenticity and identity. Consider historical continuity, social change and the right to self-definition."),

  makeDialogue("c2-11", "C2", "The Politics of Climate Adaptation", "Addressing unequal exposure to environmental risks", "Two policy researchers discuss climate adaptation and international responsibility.", [
    ["Forscherin", "Die Folgen des Klimawandels treffen Gesellschaften keineswegs gleichmäßig, sondern verstärken häufig bereits bestehende Verwundbarkeiten.", "The effects of climate change do not affect societies equally but often intensify existing vulnerabilities."],
    ["Kollege", "Besonders problematisch ist, dass jene Bevölkerungsgruppen, die am wenigsten zu den Emissionen beigetragen haben, häufig besonders stark betroffen sind.", "Particularly problematic is that those populations that have contributed least to emissions are often among the most severely affected."],
    ["Forscherin", "Damit stellt sich nicht nur eine technische, sondern auch eine grundlegende Gerechtigkeitsfrage.", "This raises not merely a technical question but a fundamental question of justice."],
    ["Kollege", "Anpassungsmaßnahmen müssen deshalb lokale Bedürfnisse berücksichtigen und dürfen nicht von außen übergestülpt werden.", "Adaptation measures must therefore take local needs into account and must not be imposed from outside."],
    ["Forscherin", "Gleichzeitig benötigen besonders gefährdete Regionen verlässliche finanzielle und institutionelle Unterstützung.", "At the same time, particularly vulnerable regions need reliable financial and institutional support."],
    ["Kollege", "Die Herausforderung besteht darin, kurzfristige Schutzmaßnahmen mit langfristiger Entwicklung und ökologischer Tragfähigkeit zu verbinden.", "The challenge is to combine short-term protective measures with long-term development and ecological sustainability."],
    ["Forscherin", "Dabei darf Anpassung nicht als Ersatz für Emissionsminderung missverstanden werden.", "Adaptation must not be mistaken for a substitute for reducing emissions."],
    ["Kollege", "Eine glaubwürdige Klimapolitik muss beide Handlungsfelder konsequent miteinander verknüpfen.", "Credible climate policy must consistently connect both areas of action."]
  ], [
    ["die Verwundbarkeit", "vulnerability", "dee fer-voon-bar-kite"],
    ["die Emission", "emission", "dee eh-mis-syon"],
    ["überstülpen", "to impose", "oo-ber-shtuel-pen"],
    ["die Tragfähigkeit", "sustainability / viability", "dee trahg-fay-ikh-kite"],
    ["die Emissionsminderung", "emissions reduction", "dee eh-mis-yons-min-de-roong"]
  ], "What does the researcher say climate adaptation must not replace?", ["Reducing emissions.", "Local participation.", "Financial support."], 0, "Discuss climate justice and explain why adaptation and emissions reduction must be pursued together."),

  makeDialogue("c2-12", "C2", "The Future of Human Work", "Questioning the relationship between productivity and fulfilment", "Two social theorists examine how automation may change the meaning of work.", [
    ["Theoretikerin", "Wenn automatisierte Systeme einen wachsenden Anteil produktiver Tätigkeiten übernehmen, müssen wir die gesellschaftliche Bedeutung von Erwerbsarbeit neu verhandeln.", "If automated systems take over a growing share of productive activities, we must renegotiate the social meaning of paid work."],
    ["Kollege", "Dabei geht es nicht nur um die Verteilung von Einkommen, sondern auch um Anerkennung, Zugehörigkeit und persönliche Identität.", "This concerns not only the distribution of income but also recognition, belonging and personal identity."],
    ["Theoretikerin", "Genau. Erwerbsarbeit erfüllt Funktionen, die sich nicht ohne Weiteres durch finanzielle Transfers ersetzen lassen.", "Exactly. Paid employment fulfils functions that cannot readily be replaced by financial transfers."],
    ["Kollege", "Andererseits könnte eine geringere Abhängigkeit von Erwerbsarbeit neue Freiräume für Bildung, Pflege und gesellschaftliches Engagement schaffen.", "On the other hand, reduced dependence on paid work could create new opportunities for education, care and civic engagement."],
    ["Theoretikerin", "Voraussetzung wäre allerdings eine gerechtere Verteilung der Produktivitätsgewinne.", "A prerequisite, however, would be a fairer distribution of productivity gains."],
    ["Kollege", "Und wir müssten gesellschaftliche Anerkennung von der Vorstellung lösen, dass nur bezahlte Arbeit einen Beitrag leistet.", "And we would need to separate social recognition from the idea that only paid work makes a contribution."],
    ["Theoretikerin", "Das wäre ein tiefgreifender kultureller Wandel, der weit über arbeitsmarktpolitische Reformen hinausgeht.", "That would be a profound cultural change extending far beyond labour-market reforms."],
    ["Kollege", "Die eigentliche Frage lautet daher nicht nur, wie viel Arbeit automatisiert werden kann, sondern welche Formen menschlicher Tätigkeit wir künftig wertschätzen wollen.", "The real question, therefore, is not merely how much work can be automated, but which forms of human activity we wish to value in future."]
  ], [
    ["die Erwerbsarbeit", "paid employment", "dee er-verps-ar-bite"],
    ["die Zugehörigkeit", "belonging", "dee tsoo-geh-hor-ikh-kite"],
    ["der Freiraum", "scope / free time", "der fry-rowm"],
    ["der Produktivitätsgewinn", "productivity gain", "der pro-dook-tee-vee-tehts-geh-vin"],
    ["tiefgreifend", "profound", "teef-gry-fent"]
  ], "What broader question does the colleague say society must address?", ["Which forms of human activity should be valued in future.", "How all paid employment can be abolished immediately.", "How to prevent all technological progress."], 0, "Discuss how automation may change the meaning of work, income distribution, recognition and social participation."),

  makeDialogue("c2-13", "C2", "The Problem of Political Polarisation", "Understanding disagreement in democratic societies", "Two political scientists discuss why political disagreement becomes increasingly hostile.", [
    ["Politikwissenschaftlerin", "Politische Polarisierung entsteht nicht allein durch unterschiedliche Positionen, sondern häufig durch die zunehmende moralische Aufladung gesellschaftlicher Konflikte.", "Political polarisation arises not merely from differing positions but often from the increasing moralisation of social conflicts."],
    ["Kollege", "Wenn politische Gegner nicht mehr als legitime Gesprächspartner, sondern als grundsätzlich illegitime Akteure betrachtet werden, gerät demokratischer Austausch in Gefahr.", "When political opponents are no longer regarded as legitimate discussion partners but as fundamentally illegitimate actors, democratic exchange is endangered."],
    ["Politikwissenschaftlerin", "Digitale Kommunikationsräume können diese Dynamik verstärken, insbesondere wenn Empörung größere Aufmerksamkeit erzeugt als differenzierte Argumentation.", "Digital communication spaces can intensify this dynamic, particularly when outrage generates more attention than nuanced argument."],
    ["Kollege", "Allerdings wäre es zu einfach, Plattformen allein verantwortlich zu machen. Politische Institutionen und gesellschaftliche Milieus spielen ebenfalls eine Rolle.", "However, it would be too simplistic to blame platforms alone. Political institutions and social environments also play a role."],
    ["Politikwissenschaftlerin", "Eine demokratische Gegenstrategie müsste daher sowohl institutionelle Reformen als auch eine Stärkung deliberativer Öffentlichkeit umfassen.", "A democratic response would therefore need to include both institutional reforms and a strengthening of deliberative public discourse."],
    ["Kollege", "Dafür braucht es Räume, in denen Widerspruch möglich ist, ohne dass die Gesprächsbereitschaft grundsätzlich infrage gestellt wird.", "That requires spaces where disagreement is possible without fundamentally calling the willingness to engage in dialogue into question."],
    ["Politikwissenschaftlerin", "Demokratie verlangt schließlich nicht Einigkeit, sondern die Fähigkeit, mit dauerhafter Uneinigkeit friedlich umzugehen.", "After all, democracy does not require agreement but the ability to deal peacefully with enduring disagreement."],
    ["Kollege", "Gerade diese Fähigkeit muss unter veränderten Kommunikationsbedingungen immer wieder neu eingeübt werden.", "That very ability must be continually practised anew under changing communication conditions."]
  ], [
    ["die Polarisierung", "polarisation", "dee po-lah-ree-zee-roong"],
    ["die moralische Aufladung", "moralisation", "dee mo-rah-lish-eh owf-lah-doong"],
    ["die Empörung", "outrage", "dee em-por-oong"],
    ["deliberativ", "deliberative", "deh-li-beh-ra-teef"],
    ["die Gesprächsbereitschaft", "willingness to engage in dialogue", "dee geh-shprekh-buh-ryte-shaft"]
  ], "What does the political scientist say democracy requires?", ["The ability to deal peacefully with lasting disagreement.", "The elimination of all opposing opinions.", "Complete agreement on every political issue."], 0, "Analyse political polarisation and explain how democratic societies can preserve constructive disagreement."),

  makeDialogue("c2-14", "C2", "The Ethics of Wealth", "Examining obligation beyond legal ownership", "Two philosophers discuss whether wealth creates moral responsibilities.", [
    ["Philosophin", "Die rechtmäßige Verfügung über Eigentum beantwortet noch nicht abschließend die Frage nach seiner moralischen Rechtfertigung.", "The lawful control of property does not conclusively answer the question of its moral justification."],
    ["Kollege", "Man muss allerdings zwischen der rechtlichen Anerkennung von Eigentum und der gesellschaftlichen Bewertung seiner Entstehungsbedingungen unterscheiden.", "One must, however, distinguish between the legal recognition of property and the social evaluation of the conditions under which it arose."],
    ["Philosophin", "Genau. Wenn Vermögen unter Bedingungen entstanden ist, die systematische Benachteiligung begünstigen, stellt sich eine weitergehende Gerechtigkeitsfrage.", "Exactly. If wealth arose under conditions that facilitate systematic disadvantage, a broader question of justice arises."],
    ["Kollege", "Andererseits wäre es problematisch, individuelle Verantwortung vollständig von institutionellen Strukturen abhängig zu machen.", "On the other hand, it would be problematic to make individual responsibility entirely dependent on institutional structures."],
    ["Philosophin", "Beides muss zusammengedacht werden: die Verantwortung einzelner Akteure und die Gestaltung gerechter gesellschaftlicher Rahmenbedingungen.", "Both must be considered together: the responsibility of individual actors and the design of fair social conditions."],
    ["Kollege", "Daraus folgt nicht zwangsläufig eine bestimmte Steuerpolitik, wohl aber die Notwendigkeit, die Verteilung gesellschaftlicher Lasten zu begründen.", "That does not necessarily imply a particular tax policy, but it does imply the need to justify how social burdens are distributed."],
    ["Philosophin", "Moralische Verantwortung beginnt dort, wo die Folgen des eigenen Handelns nicht länger als ausschließlich private Angelegenheit betrachtet werden.", "Moral responsibility begins where the consequences of one's actions are no longer regarded as an exclusively private matter."],
    ["Kollege", "Die entscheidende Frage ist somit, welche Verpflichtungen aus der wechselseitigen Abhängigkeit innerhalb einer Gesellschaft entstehen.", "The decisive question, therefore, is what obligations arise from mutual dependence within a society."]
  ], [
    ["die Verfügung über", "control over", "dee fer-fy-goong oo-ber"],
    ["die Entstehungsbedingung", "condition of origin", "dee ent-shtay-oongs-buh-ding-oong"],
    ["die Benachteiligung", "disadvantage", "dee buh-nakh-ty-lee-goong"],
    ["die Rahmenbedingung", "framework condition", "dee rah-men-buh-ding-oong"],
    ["wechselseitig", "mutual / reciprocal", "vek-zel-zite-ikh"]
  ], "What broader question does the colleague identify?", ["What obligations arise from mutual social dependence.", "Whether all private property should be abolished.", "Whether legal ownership is always morally sufficient."], 0, "Discuss whether wealth creates moral responsibilities beyond legal obligations and consider the roles of individuals and institutions."),

  makeDialogue("c2-15", "C2", "The Meaning of Justice", "Comparing competing philosophical principles", "Two legal philosophers debate how justice should be understood.", [
    ["Philosophin", "Gerechtigkeit wird häufig als Gleichbehandlung verstanden, doch eine identische Behandlung kann unter ungleichen Ausgangsbedingungen selbst ungerecht sein.", "Justice is often understood as equal treatment, yet identical treatment can itself be unjust under unequal starting conditions."],
    ["Kollege", "Das setzt voraus, dass wir zwischen formaler Gleichheit und tatsächlicher Gleichheit der Möglichkeiten unterscheiden.", "That presupposes that we distinguish between formal equality and actual equality of opportunity."],
    ["Philosophin", "Genau. Eine gerechte Ordnung muss unter Umständen unterschiedliche Unterstützung gewähren, um vergleichbare Handlungsmöglichkeiten zu schaffen.", "Exactly. A just order may sometimes need to provide different forms of support to create comparable opportunities."],
    ["Kollege", "Allerdings stellt sich die Frage, wer festlegt, welche Unterschiede relevant sind und welche Ausgleichsmaßnahmen angemessen erscheinen.", "However, the question arises as to who determines which differences are relevant and which compensatory measures are appropriate."],
    ["Philosophin", "Deshalb bedarf es öffentlicher Begründungsverfahren und institutioneller Kontrolle.", "That is why public processes of justification and institutional oversight are necessary."],
    ["Kollege", "Gerechtigkeit ist demnach weniger ein fertiger Zustand als ein fortlaufender Prozess begründeter Aushandlung.", "Justice is therefore less a finished state than an ongoing process of reasoned negotiation."],
    ["Philosophin", "Eine solche Perspektive verlangt, dass wir bestehende Regeln immer wieder auf ihre tatsächlichen Auswirkungen überprüfen.", "Such a perspective requires us to continually examine the actual effects of existing rules."],
    ["Kollege", "Erst dadurch kann Gleichheit mehr bedeuten als die bloße Anwendung derselben Vorschriften auf alle.", "Only in this way can equality mean more than merely applying the same rules to everyone."]
  ], [
    ["die Gleichbehandlung", "equal treatment", "dee glykh-buh-han-dloong"],
    ["die Ausgangsbedingung", "starting condition", "dee ows-gangs-buh-ding-oong"],
    ["die Handlungsmöglichkeit", "opportunity for action", "dee hand-loongs-muhkh-likh-kite"],
    ["die Ausgleichsmaßnahme", "compensatory measure", "dee ows-glykhz-mahs-nah-meh"],
    ["die Aushandlung", "negotiation", "dee ows-han-dloong"]
  ], "Why can identical treatment sometimes be unjust?", ["Because people may begin from unequal conditions.", "Because rules should never apply equally.", "Because public institutions should avoid reviewing decisions."], 0, "Compare formal equality and substantive equality. Explain how justice can be pursued when people begin from different circumstances."),

  makeDialogue("c2-16", "C2", "The Future of Journalism", "Examining trust and economic sustainability", "Two media executives discuss the challenges facing independent journalism.", [
    ["Chefredakteurin", "Unabhängiger Journalismus steht unter doppeltem Druck: wirtschaftliche Tragfähigkeit und öffentliche Glaubwürdigkeit müssen gleichzeitig gesichert werden.", "Independent journalism faces dual pressure: economic sustainability and public credibility must be secured simultaneously."],
    ["Kollege", "Digitale Werbemärkte haben die traditionellen Finanzierungsmodelle erheblich geschwächt.", "Digital advertising markets have considerably weakened traditional funding models."],
    ["Chefredakteurin", "Gleichzeitig erwarten viele Nutzer hochwertige Informationen, ohne bereit zu sein, für sie zu bezahlen.", "At the same time, many users expect high-quality information without being willing to pay for it."],
    ["Kollege", "Das erschwert Investitionen in aufwendige Recherchen und langfristige Berichterstattung.", "That makes it harder to invest in resource-intensive investigations and long-term reporting."],
    ["Chefredakteurin", "Allerdings wäre es gefährlich, wirtschaftlichen Erfolg zum alleinigen Maßstab journalistischer Qualität zu machen.", "However, it would be dangerous to make economic success the sole measure of journalistic quality."],
    ["Kollege", "Vielleicht liegt eine Lösung in vielfältigen Finanzierungsmodellen, die wirtschaftliche Unabhängigkeit und redaktionelle Freiheit verbinden.", "Perhaps a solution lies in diverse funding models that combine economic independence with editorial freedom."],
    ["Chefredakteurin", "Entscheidend ist, dass Geldgeber keinen unangemessenen Einfluss auf die inhaltliche Ausrichtung nehmen.", "What matters is that funders do not exert undue influence over editorial direction."],
    ["Kollege", "Vertrauen lässt sich letztlich nur durch nachvollziehbare Standards, transparente Korrekturen und konsequente Unabhängigkeit erhalten.", "Ultimately, trust can only be maintained through clear standards, transparent corrections and consistent independence."]
  ], [
    ["die Tragfähigkeit", "sustainability / viability", "dee trahg-fay-ikh-kite"],
    ["das Finanzierungsmodell", "funding model", "das fee-nan-tsee-roongs-mo-del"],
    ["aufwendig", "resource-intensive", "owf-ven-dikh"],
    ["die Ausrichtung", "orientation / direction", "dee ows-rikh-toong"],
    ["unangemessen", "inappropriate / undue", "oon-an-geh-mes-sen"]
  ], "What does the editor-in-chief say is essential for preserving trust?", ["Transparent standards, corrections and editorial independence.", "Increasing advertising regardless of content.", "Avoiding public scrutiny."], 0, "Discuss the future of independent journalism, considering funding, editorial freedom, public trust and accountability."),

  makeDialogue("c2-17", "C2", "The Philosophy of Progress", "Questioning linear models of development", "Two philosophers examine whether societies can meaningfully be described as progressing.", [
    ["Philosoph", "Der Fortschrittsbegriff suggeriert häufig eine lineare Bewegung hin zu immer besseren gesellschaftlichen Zuständen.", "The concept of progress often suggests a linear movement towards ever-better social conditions."],
    ["Kollegin", "Eine solche Vorstellung unterschätzt jedoch, dass Verbesserungen in einem Bereich mit Verlusten in einem anderen einhergehen können.", "Such an idea underestimates the fact that improvements in one area can be accompanied by losses in another."],
    ["Philosoph", "Technische Innovation etwa kann Lebensbedingungen verbessern und gleichzeitig neue Abhängigkeiten schaffen.", "Technological innovation, for example, can improve living conditions while creating new dependencies."],
    ["Kollegin", "Hinzu kommt, dass unterschiedliche Gruppen denselben Wandel sehr verschieden erleben.", "In addition, different groups experience the same transformation in very different ways."],
    ["Philosoph", "Fortschritt lässt sich daher nicht ohne eine Vorstellung davon bestimmen, welche Werte und Interessen maßgeblich sein sollen.", "Progress therefore cannot be defined without an understanding of which values and interests should be decisive."],
    ["Kollegin", "Vielleicht sollten wir weniger von einem einheitlichen Fortschritt sprechen und stärker nach den Bedingungen eines guten Zusammenlebens fragen.", "Perhaps we should speak less of a single unified notion of progress and ask more about the conditions for good coexistence."],
    ["Philosoph", "Das würde die Debatte von bloßer Leistungssteigerung auf Fragen der Gerechtigkeit und Lebensqualität verschieben.", "That would shift the debate from mere performance improvement towards questions of justice and quality of life."],
    ["Kollegin", "Fortschritt wäre dann kein Automatismus, sondern eine normativ begründete gesellschaftliche Entscheidung.", "Progress would then be not an automatic process but a socially determined choice grounded in values."]
  ], [
    ["der Fortschrittsbegriff", "concept of progress", "der fort-shrits-buh-grif"],
    ["linear", "linear", "lee-nee-ar"],
    ["einhergehen mit", "to be accompanied by", "ayn-her-geh-en mit"],
    ["maßgeblich", "decisive / significant", "mahs-geh-blikh"],
    ["normativ", "normative", "nor-ma-teef"]
  ], "What does the philosopher suggest is necessary to define progress?", ["A clear understanding of the values and interests involved.", "An exclusive focus on technological output.", "The assumption that every change is beneficial."], 0, "Discuss whether progress is an objective concept or a value-based judgement. Support your argument with examples."),

  makeDialogue("c2-18", "C2", "The Ethics of Environmental Intervention", "Considering responsibility for future generations", "Two environmental philosophers debate intervention in natural systems.", [
    ["Forscherin", "Der Schutz natürlicher Ökosysteme wirft die Frage auf, ob menschliche Eingriffe grundsätzlich vermieden oder unter bestimmten Bedingungen gezielt vorgenommen werden sollten.", "Protecting natural ecosystems raises the question of whether human intervention should generally be avoided or deliberately undertaken under certain conditions."],
    ["Kollege", "Eine strikte Vorstellung unberührter Natur lässt sich angesichts jahrhundertelanger menschlicher Einflussnahme kaum aufrechterhalten.", "A strict conception of untouched nature can hardly be maintained in view of centuries of human influence."],
    ["Forscherin", "Das bedeutet jedoch nicht, dass jede Form der Gestaltung ökologisch oder moralisch vertretbar wäre.", "That does not mean, however, that every form of intervention is ecologically or morally justifiable."],
    ["Kollege", "Gerade bei irreversiblen Eingriffen müssen Unsicherheit und mögliche Folgewirkungen besonders sorgfältig berücksichtigt werden.", "Particularly with irreversible interventions, uncertainty and possible subsequent effects must be considered especially carefully."],
    ["Forscherin", "Darüber hinaus stellt sich die Frage, wer die Verantwortung für Entscheidungen trägt, deren Folgen erst Jahrzehnte später sichtbar werden.", "Furthermore, the question arises as to who bears responsibility for decisions whose consequences may only become visible decades later."],
    ["Kollege", "Eine langfristige Perspektive verlangt, künftige Generationen nicht lediglich als abstrakte Interessen, sondern als moralisch relevante Betroffene zu betrachten.", "A long-term perspective requires us to regard future generations not merely as abstract interests but as morally relevant parties."],
    ["Forscherin", "Das spricht für vorsorgliche Verfahren, transparente Entscheidungsgrundlagen und eine breite gesellschaftliche Beteiligung.", "That argues for precautionary procedures, transparent decision-making foundations and broad social participation."],
    ["Kollege", "Verantwortung bedeutet hier auch, die Grenzen menschlicher Vorhersagefähigkeit anzuerkennen.", "Responsibility here also means recognising the limits of human predictive capacity."]
  ], [
    ["das Ökosystem", "ecosystem", "das eh-koh-zis-tem"],
    ["unberührt", "untouched", "oon-buh-roo-ert"],
    ["die Folgewirkung", "subsequent effect", "dee fol-geh-vir-koong"],
    ["vorsorglich", "precautionary", "for-zorg-likh"],
    ["die Vorhersagefähigkeit", "predictive capacity", "dee for-her-zah-geh-fay-ikh-kite"]
  ], "What does the researcher say must be recognised when making long-term environmental decisions?", ["The limits of human ability to predict consequences.", "The certainty of all ecological outcomes.", "The absence of responsibility towards future generations."], 0, "Discuss whether and when humans should intervene in natural systems. Consider uncertainty, responsibility and future generations."),

  makeDialogue("c2-19", "C2", "The Future of Human Rights", "Examining universal principles and cultural context", "Two legal scholars discuss the universality of human rights.", [
    ["Juristin", "Der Universalitätsanspruch der Menschenrechte steht regelmäßig im Spannungsverhältnis zu kulturellen und politischen Kontexten.", "The claim that human rights are universal regularly exists in tension with cultural and political contexts."],
    ["Kollege", "Kritiker verweisen darauf, dass bestimmte Normen historisch in konkreten politischen Traditionen entstanden sind.", "Critics point out that certain norms arose historically within specific political traditions."],
    ["Juristin", "Das ist als historische Beobachtung durchaus relevant, rechtfertigt aber nicht automatisch die Relativierung grundlegender Schutzrechte.", "That is certainly relevant as a historical observation, but it does not automatically justify relativising fundamental protective rights."],
    ["Kollege", "Andererseits müssen internationale Standards so ausgelegt werden, dass lokale Erfahrungen und unterschiedliche gesellschaftliche Bedingungen ernst genommen werden.", "On the other hand, international standards must be interpreted in a way that takes local experiences and different social conditions seriously."],
    ["Juristin", "Entscheidend ist, kulturelle Sensibilität nicht mit der Duldung von Unterdrückung gleichzusetzen.", "What matters is not equating cultural sensitivity with tolerating oppression."],
    ["Kollege", "Eine glaubwürdige Menschenrechtspolitik braucht deshalb sowohl universelle Grundsätze als auch faire Verfahren des interkulturellen Dialogs.", "A credible human rights policy therefore needs both universal principles and fair procedures for intercultural dialogue."],
    ["Juristin", "Dabei dürfen Betroffene nicht nur Gegenstand der Debatte sein, sondern müssen selbst als handelnde und sprechende Personen beteiligt werden.", "Those affected must not merely be the subject of debate but must themselves participate as acting and speaking individuals."],
    ["Kollege", "Erst eine solche Beteiligung kann verhindern, dass Universalismus als einseitige Durchsetzung fremder Vorstellungen wahrgenommen wird.", "Only such participation can prevent universalism from being perceived as the one-sided imposition of foreign ideas."]
  ], [
    ["der Universalitätsanspruch", "claim to universality", "der oo-nee-ver-za-lee-tehts-an-shprookh"],
    ["die Relativierung", "relativisation", "dee reh-la-tee-vee-roong"],
    ["die Unterdrückung", "oppression", "dee oon-ter-droo-koong"],
    ["interkulturell", "intercultural", "in-ter-kool-too-rel"],
    ["die Durchsetzung", "enforcement / imposition", "dee doorkh-zet-soong"]
  ], "What distinction does the jurist emphasise?", ["Cultural sensitivity must not be confused with tolerating oppression.", "Human rights should be interpreted only by one culture.", "Universal principles should be abandoned completely."], 0, "Discuss the universality of human rights and explain how universal principles can coexist with meaningful intercultural dialogue."),

  makeDialogue("c2-20", "C2", "The Limits of Artificial Intelligence", "Exploring responsibility and human judgement", "Two AI researchers debate whether increasingly capable systems can replace human judgement.", [
    ["Forscherin", "Die zunehmende Leistungsfähigkeit automatisierter Systeme verleitet dazu, ihre Ergebnisse als objektiver zu betrachten als menschliche Urteile.", "The increasing capabilities of automated systems can tempt us to regard their outputs as more objective than human judgements."],
    ["Kollege", "Dabei sind auch algorithmische Systeme Ausdruck menschlicher Entscheidungen, etwa hinsichtlich Datenauswahl, Zieldefinition und Bewertungsmaßstäben.", "Yet algorithmic systems are also expressions of human decisions, for example regarding data selection, goal definition and evaluation criteria."],
    ["Forscherin", "Ihre scheinbare Neutralität kann deshalb bestehende Vorannahmen besonders schwer erkennbar machen.", "Their apparent neutrality can therefore make existing assumptions particularly difficult to recognise."],
    ["Kollege", "Das spricht gegen eine unkritische Delegation folgenreicher Entscheidungen an automatisierte Verfahren.", "That argues against the uncritical delegation of consequential decisions to automated procedures."],
    ["Forscherin", "Gleichzeitig wäre es ebenso problematisch, menschliche Urteile grundsätzlich als überlegen anzusehen.", "At the same time, it would be equally problematic to regard human judgements as inherently superior."],
    ["Kollege", "Die entscheidende Frage ist daher, welche Entscheidungen automatisiert unterstützt werden können und wo menschliche Verantwortung unverzichtbar bleibt.", "The decisive question is therefore which decisions can be supported by automation and where human responsibility remains indispensable."],
    ["Forscherin", "Dafür benötigen wir nachvollziehbare Systeme, wirksame Beschwerdewege und eine klare Zuordnung von Verantwortung.", "For that, we need understandable systems, effective complaint mechanisms and clear allocation of responsibility."],
    ["Kollege", "Technologische Leistungsfähigkeit ersetzt schließlich nicht die gesellschaftliche Pflicht, Entscheidungen zu begründen und ihre Folgen zu verantworten.", "After all, technological capability does not replace society's duty to justify decisions and take responsibility for their consequences."]
  ], [
    ["die Vorannahme", "prior assumption", "dee for-an-nah-meh"],
    ["die Delegation", "delegation", "dee de-leh-gah-tsyon"],
    ["folgenreich", "consequential", "fol-gen-rykh"],
    ["die Zuordnung", "allocation", "dee tsoo-ord-noong"],
    ["unverzichtbar", "indispensable", "oon-fer-tsikh-bar"]
  ], "What does the researcher say is necessary when using automated decision systems?", ["Clear responsibility and effective ways to challenge decisions.", "Removing all human involvement.", "Treating automated outputs as inherently objective."], 0, "Debate the limits of AI decision-making. Discuss human responsibility, transparency and the role of independent review."),

  makeDialogue("c2-21", "C2", "The Sociology of Trust", "Understanding trust in complex institutions", "Two sociologists discuss why trust is difficult to maintain in modern societies.", [
    ["Soziologin", "In hochkomplexen Gesellschaften sind Menschen auf Institutionen angewiesen, deren Funktionsweise sie nur teilweise überblicken können.", "In highly complex societies, people depend on institutions whose functioning they can only partly understand."],
    ["Kollege", "Vertrauen entsteht daher nicht allein aus persönlicher Erfahrung, sondern auch aus der Erwartung verlässlicher Verfahren.", "Trust therefore arises not only from personal experience but also from the expectation of reliable procedures."],
    ["Soziologin", "Wenn Institutionen ihre Entscheidungen nicht nachvollziehbar begründen, kann selbst fachlich korrektes Handeln an Glaubwürdigkeit verlieren.", "When institutions fail to justify their decisions understandably, even technically correct actions can lose credibility."],
    ["Kollege", "Allerdings bedeutet Transparenz nicht, dass jede Entscheidung für alle unmittelbar verständlich sein muss.", "However, transparency does not mean that every decision must be immediately understandable to everyone."],
    ["Soziologin", "Entscheidend ist vielmehr, ob nachvollziehbare Informationen, überprüfbare Standards und wirksame Rechenschaftsmechanismen vorhanden sind.", "What matters instead is whether understandable information, verifiable standards and effective accountability mechanisms exist."],
    ["Kollege", "Vertrauen sollte also nicht als blinder Vorschuss verstanden werden, sondern als Ergebnis institutioneller Verlässlichkeit.", "Trust should therefore not be understood as blind credit but as the result of institutional reliability."],
    ["Soziologin", "Zugleich müssen Institutionen bereit sein, Fehler einzugestehen und ihre Verfahren bei Bedarf zu korrigieren.", "At the same time, institutions must be willing to acknowledge mistakes and correct their procedures when necessary."],
    ["Kollege", "Gerade die Fähigkeit zur Selbstkorrektur kann langfristig mehr Vertrauen schaffen als der Anspruch auf Unfehlbarkeit.", "The ability to self-correct can create more trust in the long term than a claim to infallibility."]
  ], [
    ["hochkomplex", "highly complex", "hoh-kom-plex"],
    ["die Verlässlichkeit", "reliability", "dee fer-less-likh-kite"],
    ["die Rechenschaft", "accountability", "dee rekh-en-shaft"],
    ["der Vorschuss", "advance / credit", "der for-shooss"],
    ["die Selbstkorrektur", "self-correction", "dee zelbst-kor-rek-toor"]
  ], "According to the sociologist, what can create long-term institutional trust?", ["The ability to acknowledge and correct mistakes.", "A claim that institutions never make errors.", "Keeping decision-making procedures secret."], 0, "Explain how trust in institutions develops and why accountability, transparency and self-correction matter."),

  makeDialogue("c2-22", "C2", "The Ethics of Consumption", "Questioning responsibility in global supply chains", "Two ethicists discuss consumer responsibility and global production.", [
    ["Ethikerin", "Konsumentscheidungen werden häufig als Ausdruck individueller Freiheit betrachtet, sind jedoch in globale Produktions- und Machtstrukturen eingebettet.", "Consumption decisions are often regarded as expressions of individual freedom, but they are embedded in global structures of production and power."],
    ["Kollege", "Daraus ergibt sich die Frage, in welchem Umfang Verbraucher für Bedingungen verantwortlich gemacht werden können, die sie kaum überblicken.", "This raises the question of the extent to which consumers can be held responsible for conditions they can barely oversee."],
    ["Ethikerin", "Eine moralische Bewertung muss berücksichtigen, welche Informationen verfügbar sind und welche realistischen Alternativen bestehen.", "A moral assessment must consider what information is available and what realistic alternatives exist."],
    ["Kollege", "Gleichzeitig wäre es zu einfach, individuelle Verantwortung vollständig auf Unternehmen und Regierungen abzuwälzen.", "At the same time, it would be too easy to shift all individual responsibility onto companies and governments."],
    ["Ethikerin", "Entscheidend ist eine abgestufte Verantwortungszuschreibung, die Einflussmöglichkeiten und Handlungsspielräume berücksichtigt.", "What matters is a differentiated allocation of responsibility that considers levels of influence and available choices."],
    ["Kollege", "Unternehmen tragen aufgrund ihrer Gestaltungsmacht eine besondere Verantwortung für Transparenz und menschenwürdige Produktionsbedingungen.", "Companies have a particular responsibility for transparency and decent production conditions because of their power to shape systems."],
    ["Ethikerin", "Politische Institutionen müssen wiederum sicherstellen, dass verantwortungsvolles Verhalten nicht allein vom Einkommen der Verbraucher abhängt.", "Political institutions must in turn ensure that responsible behaviour does not depend solely on consumers' income."],
    ["Kollege", "Eine gerechte Konsumordnung erfordert folglich Veränderungen auf individueller, unternehmerischer und politischer Ebene.", "A fair system of consumption consequently requires changes at individual, corporate and political levels."]
  ], [
    ["eingebettet", "embedded", "ayn-geh-bet-tet"],
    ["der Handlungsspielraum", "scope for action", "der hand-loongs-shpeel-rowm"],
    ["abstufen", "to differentiate / grade", "ap-shtoo-fen"],
    ["die Verantwortungszuschreibung", "allocation of responsibility", "dee fer-ant-vort-oongs-tsoo-shry-boong"],
    ["menschenwürdig", "humane / dignified", "men-shen-voer-dikh"]
  ], "What should determine how responsibility is allocated to consumers?", ["Available information and realistic alternatives.", "The number of products they purchase.", "Their ability to control global supply chains."], 0, "Discuss the ethics of consumption and explain how responsibility should be shared among consumers, companies and governments."),

  makeDialogue("c2-23", "C2", "The Future of Cities and Human Interaction", "Examining urban life beyond infrastructure", "Two urban theorists discuss the social meaning of public spaces.", [
    ["Stadtforscherin", "Die Qualität einer Stadt lässt sich nicht allein anhand ihrer Infrastruktur oder wirtschaftlichen Leistungsfähigkeit beurteilen.", "The quality of a city cannot be assessed solely through its infrastructure or economic performance."],
    ["Kollege", "Ebenso entscheidend ist, ob öffentliche Räume Begegnung ermöglichen und unterschiedliche Bevölkerungsgruppen sichtbar machen.", "Equally decisive is whether public spaces enable encounters and make different population groups visible."],
    ["Stadtforscherin", "Eine rein funktionale Stadtplanung kann dazu führen, dass soziale Beziehungen zugunsten effizienter Verkehrs- und Nutzungsstrukturen vernachlässigt werden.", "A purely functional approach to urban planning can lead to social relationships being neglected in favour of efficient transport and land-use structures."],
    ["Kollege", "Andererseits dürfen romantisierte Vorstellungen traditioneller Stadtviertel nicht darüber hinwegtäuschen, dass auch dort Ausgrenzung und Ungleichheit bestehen können.", "On the other hand, romanticised ideas of traditional neighbourhoods must not obscure the fact that exclusion and inequality can exist there too."],
    ["Stadtforscherin", "Die Herausforderung besteht darin, Räume zu schaffen, die zugänglich, sicher und zugleich offen für unterschiedliche Formen der Aneignung sind.", "The challenge is to create spaces that are accessible, safe and at the same time open to different forms of appropriation."],
    ["Kollege", "Dafür müssen Bewohner nicht nur als Nutzer, sondern als Mitgestaltende der Stadtentwicklung verstanden werden.", "For that, residents must be understood not merely as users but as co-creators of urban development."],
    ["Stadtforscherin", "Beteiligung darf allerdings nicht auf diejenigen beschränkt bleiben, die bereits über Zeit, Ressourcen und institutionelle Zugänge verfügen.", "Participation must not, however, be limited to those who already have time, resources and institutional access."],
    ["Kollege", "Eine lebenswerte Stadt entsteht letztlich durch das Zusammenspiel räumlicher Gestaltung und sozialer Gerechtigkeit.", "Ultimately, a liveable city emerges through the interaction of spatial design and social justice."]
  ], [
    ["die Leistungsfähigkeit", "performance / capacity", "dee ly-stoongs-fay-ikh-kite"],
    ["die Aneignung", "appropriation", "dee ayn-nah-meh"],
    ["zugänglich", "accessible", "tsoo-geng-likh"],
    ["mitgestalten", "to help shape", "mit-geh-shtal-ten"],
    ["das Zusammenspiel", "interaction", "das tsoo-zam-men-shpeel"]
  ], "What does the researcher say residents should be?", ["Co-creators of urban development.", "Passive users of public spaces.", "Observers without decision-making influence."], 0, "Discuss what makes a city liveable and how urban planning can encourage social interaction and inclusion."),

  makeDialogue("c2-24", "C2", "The Nature of Leadership", "Examining authority, responsibility and legitimacy", "Two senior advisers discuss the qualities of effective leadership.", [
    ["Beraterin", "Führung wird häufig mit Entscheidungsstärke gleichgesetzt, obwohl die Fähigkeit zur Selbstbegrenzung ebenso wesentlich sein kann.", "Leadership is often equated with decisiveness, although the ability to exercise self-restraint can be equally important."],
    ["Kollege", "Gerade in komplexen Organisationen besteht die Gefahr, dass persönliche Autorität mit institutioneller Legitimität verwechselt wird.", "In complex organisations in particular, there is a risk that personal authority will be confused with institutional legitimacy."],
    ["Beraterin", "Eine Führungskraft muss daher nicht nur Ziele formulieren, sondern auch nachvollziehbar begründen, wie Entscheidungen zustande kommen.", "A leader must therefore not only formulate goals but also explain clearly how decisions are reached."],
    ["Kollege", "Dazu gehört, Widerspruch zuzulassen und Verantwortung nicht ausschließlich nach unten weiterzureichen.", "That includes allowing disagreement and not passing responsibility exclusively downwards."],
    ["Beraterin", "Gleichzeitig darf Beteiligung nicht zu einer endlosen Verschiebung notwendiger Entscheidungen führen.", "At the same time, participation must not lead to endless postponement of necessary decisions."],
    ["Kollege", "Es geht also um ein ausgewogenes Verhältnis zwischen Orientierung, Beteiligung und Rechenschaft.", "So it is about a balanced relationship between direction, participation and accountability."],
    ["Beraterin", "Glaubwürdige Führung zeigt sich besonders dann, wenn schwierige Entscheidungen transparent getroffen und ihre Folgen nicht anderen angelastet werden.", "Credible leadership is demonstrated particularly when difficult decisions are made transparently and their consequences are not blamed on others."],
    ["Kollege", "Autorität entsteht letztlich nicht durch Position allein, sondern durch verantwortliches Handeln und das Vertrauen derjenigen, die davon betroffen sind.", "Ultimately, authority arises not through position alone but through responsible conduct and the trust of those affected."]
  ], [
    ["die Entscheidungsstärke", "decisiveness", "dee ent-shy-doongs-shtair-keh"],
    ["die Selbstbegrenzung", "self-restraint", "dee zelbst-buh-grents-oong"],
    ["die Legitimität", "legitimacy", "dee leh-gi-ti-mee-teht"],
    ["der Widerspruch", "disagreement / objection", "der vee-der-shprookh"],
    ["angelastet werden", "to be blamed on", "an-geh-last-et ver-den"]
  ], "What does the adviser say creates genuine authority?", ["Responsible conduct and the trust of affected people.", "Formal position alone.", "Avoiding disagreement."], 0, "Discuss the nature of effective leadership and explain how authority, accountability and participation should be balanced."),

  makeDialogue("c2-25", "C2", "The Meaning of Human Progress", "Synthesising competing visions of the future", "Two scholars bring together philosophical, economic and social perspectives on progress.", [
    ["Wissenschaftlerin", "Die Frage nach dem menschlichen Fortschritt lässt sich kaum beantworten, ohne zunächst zu klären, welche Vorstellung eines gelungenen Lebens wir zugrunde legen.", "The question of human progress can hardly be answered without first clarifying what conception of a fulfilled life we are starting from."],
    ["Kollege", "Das ist entscheidend, denn wirtschaftliche Kennzahlen, technologische Möglichkeiten und individuelle Zufriedenheit erfassen jeweils nur unterschiedliche Ausschnitte menschlicher Wirklichkeit.", "That is crucial because economic indicators, technological possibilities and individual satisfaction each capture only different aspects of human reality."],
    ["Wissenschaftlerin", "Zudem können Fortschritte auf einer Ebene mit Rückschritten auf einer anderen einhergehen, etwa wenn Produktivitätsgewinne auf Kosten sozialer Beziehungen erzielt werden.", "Moreover, progress at one level can be accompanied by setbacks at another, for example when productivity gains come at the expense of social relationships."],
    ["Kollege", "Eine umfassende Bewertung müsste daher ökologische Tragfähigkeit, soziale Gerechtigkeit und individuelle Entfaltung gleichermaßen berücksichtigen.", "A comprehensive assessment would therefore need to consider ecological sustainability, social justice and individual development equally."],
    ["Wissenschaftlerin", "Allerdings besteht die Gefahr, dass ein solcher Anspruch so weit gefasst wird, dass er politisch kaum noch handlungsleitend ist.", "There is, however, a risk that such an aspiration becomes so broadly defined that it can hardly guide political action."],
    ["Kollege", "Deshalb brauchen wir konkrete Maßstäbe, ohne die Vielschichtigkeit menschlichen Wohlergehens auf eine einzige Kennzahl zu reduzieren.", "That is why we need concrete criteria without reducing the complexity of human wellbeing to a single metric."],
    ["Wissenschaftlerin", "Vielleicht besteht Fortschritt gerade darin, die Fähigkeit einer Gesellschaft zu erweitern, mit Zielkonflikten bewusst und gerecht umzugehen.", "Perhaps progress consists precisely in expanding a society's ability to deal with competing objectives consciously and fairly."],
    ["Kollege", "Dann wäre Fortschritt weniger ein endgültiger Zustand als eine fortlaufende Aufgabe gemeinsamer Selbstverständigung und verantwortlicher Gestaltung.", "Progress would then be less a final state than an ongoing task of collective reflection and responsible shaping."]
  ], [
    ["die Vorstellung", "conception / idea", "dee for-shtel-loong"],
    ["der Rückschritt", "setback", "der rook-shrit"],
    ["die Tragfähigkeit", "sustainability / viability", "dee trahg-fay-ikh-kite"],
    ["die Entfaltung", "development / fulfilment", "dee ent-fal-toong"],
    ["die Selbstverständigung", "collective reflection", "dee zelbst-fer-shten-di-goong"]
  ], "What does the scholar suggest progress may ultimately involve?", ["Expanding society's ability to handle competing goals consciously and fairly.", "Maximising economic output regardless of social consequences.", "Finding one universal measurement for every aspect of life."], 0, "Present a nuanced argument about human progress. Integrate economic, environmental, social and philosophical perspectives.")
];


// ============================================================
// SHARED DATA HELPER
// ============================================================

function makeDialogue(
  id,
  level,
  title,
  subtitle,
  situation,
  lines,
  vocabulary,
  question,
  options,
  answer,
  speaking
) {
  return {
    id,
    level,
    title,
    subtitle,
    situation,
    lines: lines.map(([speaker, german, english], index) => ({
      id: `${id}-line-${index + 1}`,
      speaker,
      german,
      english
    })),
    vocabulary: vocabulary.map(([german, english, pronunciation]) => ({
      german,
      english,
      pronunciation
    })),
    question,
    options,
    answer,
    speaking
  };
}


// ============================================================
// COMPLETE CONVERSATION LIBRARY
// ============================================================

const allConversations = [
  ...conversationData,
  ...a2Conversations,
  ...b1Conversations,
  ...b2Conversations,
  ...c1Conversations,
  ...c2Conversations
];


// ============================================================
// DEUTSCHBRIDGE CONVERSATION COURSE COMPONENT
// ============================================================


const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const LEVEL_DESCRIPTIONS = {
  A1: "Beginner — everyday words and simple conversations.",
  A2: "Elementary — familiar situations and practical communication.",
  B1: "Intermediate — independent communication in everyday situations.",
  B2: "Upper intermediate — detailed discussions and professional communication.",
  C1: "Advanced — fluent, nuanced and sophisticated communication.",
  C2: "Proficiency — precise expression and complex discussions."
};

const PROGRESS_KEY = "deutschbridge-conversation-progress-v2";

export default function ConversationCourse() {
  const [selectedLevel, setSelectedLevel] = useState("A1");
  const [selectedId, setSelectedId] = useState("a1-01");
  const [activeTab, setActiveTab] = useState("dialogue");
  const [showTranslations, setShowTranslations] = useState(true);
  const [completedIds, setCompletedIds] = useState([]);
  const [completedOnly, setCompletedOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerChecked, setAnswerChecked] = useState(false);
  const [speechRate, setSpeechRate] = useState(0.9);
  const [speakingLine, setSpeakingLine] = useState(null);
  const [playingAll, setPlayingAll] = useState(false);

  const playbackToken = useRef(0);
  const mounted = useRef(false);

  const selectedConversation = allConversations.find(
    (item) => item.id === selectedId
  ) || allConversations[0];

  const levelConversations = useMemo(
    () => allConversations.filter((item) => item.level === selectedLevel),
    [selectedLevel]
  );

  const filteredConversations = useMemo(() => {
    const term = search.trim().toLowerCase();

    return levelConversations.filter((item) => {
      const matchesSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.subtitle.toLowerCase().includes(term) ||
        item.situation.toLowerCase().includes(term);

      const matchesCompleted =
        !completedOnly || completedIds.includes(item.id);

      return matchesSearch && matchesCompleted;
    });
  }, [levelConversations, search, completedOnly, completedIds]);

  useEffect(() => {
    mounted.current = true;

    try {
      const saved = localStorage.getItem(PROGRESS_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setCompletedIds(parsed);
        }
      }
    } catch (error) {
      console.warn("Could not load conversation progress:", error);
    }

    return () => {
      mounted.current = false;
      playbackToken.current += 1;

      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedIds));
    } catch (error) {
      console.warn("Could not save conversation progress:", error);
    }
  }, [completedIds]);

  useEffect(() => {
    const first = levelConversations[0];

    if (!levelConversations.some((item) => item.id === selectedId) && first) {
      stopAudio();
      setSelectedId(first.id);
      setSelectedAnswer(null);
      setAnswerChecked(false);
    }
  }, [selectedLevel]);

  useEffect(() => {
    setSelectedAnswer(null);
    setAnswerChecked(false);
  }, [selectedId]);

  function stopAudio() {
    playbackToken.current += 1;

    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    setSpeakingLine(null);
    setPlayingAll(false);
  }

  function speakGerman(text, lineId = "single") {
    if (
      typeof window === "undefined" ||
      !window.speechSynthesis ||
      !text
    ) {
      return;
    }

    stopAudio();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    const germanVoice = voices.find((voice) =>
      voice.lang.toLowerCase().startsWith("de")
    );

    if (germanVoice) {
      utterance.voice = germanVoice;
    }

    utterance.lang = "de-DE";
    utterance.rate = speechRate;
    utterance.pitch = 1;

    setSpeakingLine(lineId);

    utterance.onend = () => {
      setSpeakingLine(null);
    };

    utterance.onerror = () => {
      setSpeakingLine(null);
    };

    window.speechSynthesis.speak(utterance);
  }

  function playFullConversation() {
    if (
      typeof window === "undefined" ||
      !window.speechSynthesis ||
      !selectedConversation
    ) {
      return;
    }

    stopAudio();

    const token = playbackToken.current;
    const lines = selectedConversation.lines;
    let index = 0;

    setPlayingAll(true);

    const playNext = () => {
      if (
        token !== playbackToken.current ||
        !mounted.current ||
        index >= lines.length
      ) {
        if (token === playbackToken.current) {
          setPlayingAll(false);
          setSpeakingLine(null);
        }
        return;
      }

      const line = lines[index];

      const utterance = new SpeechSynthesisUtterance(line.german);
      const voices = window.speechSynthesis.getVoices();

      const germanVoice = voices.find((voice) =>
        voice.lang.toLowerCase().startsWith("de")
      );

      if (germanVoice) {
        utterance.voice = germanVoice;
      }

      utterance.lang = "de-DE";
      utterance.rate = speechRate;
      utterance.pitch = 1;

      setSpeakingLine(line.id);

      utterance.onend = () => {
        if (token !== playbackToken.current) return;

        index += 1;
        playNext();
      };

      utterance.onerror = () => {
        if (token !== playbackToken.current) return;

        index += 1;
        playNext();
      };

      window.speechSynthesis.speak(utterance);
    };

    playNext();
  }

  function toggleCompleted(id) {
    setCompletedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function selectConversation(item) {
    stopAudio();
    setSelectedId(item.id);
    setActiveTab("dialogue");
    setSelectedAnswer(null);
    setAnswerChecked(false);
  }

  function changeLevel(level) {
    stopAudio();
    setSelectedLevel(level);
    setSearch("");
    setCompletedOnly(false);
    setActiveTab("dialogue");
    setSelectedAnswer(null);
    setAnswerChecked(false);

    const first = allConversations.find((item) => item.level === level);

    if (first) {
      setSelectedId(first.id);
    }
  }

  function checkAnswer() {
    if (selectedAnswer === null) return;
    setAnswerChecked(true);
  }

  function resetListening() {
    setSelectedAnswer(null);
    setAnswerChecked(false);
  }

  const levelStats = LEVELS.map((level) => {
    const total = allConversations.filter(
      (item) => item.level === level
    ).length;

    const completed = allConversations.filter(
      (item) => item.level === level && completedIds.includes(item.id)
    ).length;

    return {
      level,
      total,
      completed,
      percentage: total ? Math.round((completed / total) * 100) : 0
    };
  });

  const overallCompleted = completedIds.length;
  const overallPercentage = Math.round(
    (overallCompleted / allConversations.length) * 100
  );

  const styles = {
    page: {
      width: "100%",
      minHeight: "100vh",
      background: "#f4f7fb",
      color: "#102a43",
      padding: "24px",
      boxSizing: "border-box",
      fontFamily: "Arial, Helvetica, sans-serif"
    },
    container: {
      maxWidth: "1450px",
      margin: "0 auto"
    },
    header: {
      background: "#102a43",
      color: "#fff",
      padding: "26px",
      borderRadius: "16px",
      marginBottom: "22px"
    },
    brand: {
      fontSize: "27px",
      fontWeight: "800",
      margin: "0 0 8px"
    },
    teal: {
      color: "#08a6a6"
    },
    muted: {
      color: "#64748b"
    },
    section: {
      background: "#fff",
      borderRadius: "14px",
      padding: "20px",
      marginBottom: "20px",
      boxShadow: "0 2px 10px rgba(16,42,67,0.05)"
    },
    levelGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))",
      gap: "12px"
    },
    levelButton: {
      padding: "16px",
      borderRadius: "12px",
      border: "2px solid #e2e8f0",
      cursor: "pointer",
      textAlign: "left",
      background: "#fff",
      color: "#102a43"
    },
    activeLevel: {
      border: "2px solid #08a6a6",
      background: "#e9fafa"
    },
    progressTrack: {
      width: "100%",
      height: "8px",
      borderRadius: "10px",
      background: "#e2e8f0",
      overflow: "hidden",
      marginTop: "10px"
    },
    progressFill: {
      height: "100%",
      background: "#08a6a6",
      borderRadius: "10px"
    },
    layout: {
      display: "grid",
      gridTemplateColumns: "minmax(260px,340px) minmax(0,1fr)",
      gap: "20px",
      alignItems: "start"
    },
    search: {
      width: "100%",
      padding: "12px",
      border: "1px solid #cbd5e1",
      borderRadius: "9px",
      boxSizing: "border-box",
      fontSize: "14px",
      marginBottom: "12px"
    },
    filterButton: {
      border: "1px solid #cbd5e1",
      padding: "9px 12px",
      borderRadius: "8px",
      background: "#fff",
      cursor: "pointer",
      marginBottom: "12px",
      width: "100%"
    },
    conversationList: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      maxHeight: "650px",
      overflowY: "auto"
    },
    conversationButton: {
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      padding: "13px",
      background: "#fff",
      cursor: "pointer",
      textAlign: "left",
      color: "#102a43"
    },
    activeConversation: {
      border: "2px solid #08a6a6",
      background: "#effcfc"
    },
    badge: {
      display: "inline-block",
      padding: "4px 8px",
      background: "#e6f7f7",
      color: "#087f83",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: "700"
    },
    button: {
      border: "none",
      background: "#08a6a6",
      color: "#fff",
      padding: "11px 15px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "700"
    },
    secondaryButton: {
      border: "1px solid #cbd5e1",
      background: "#fff",
      color: "#102a43",
      padding: "10px 14px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600"
    },
    tabs: {
      display: "flex",
      gap: "8px",
      flexWrap: "wrap",
      borderBottom: "1px solid #e2e8f0",
      paddingBottom: "12px",
      marginBottom: "18px"
    },
    tab: {
      border: "none",
      background: "#f1f5f9",
      padding: "10px 14px",
      borderRadius: "8px",
      cursor: "pointer",
      color: "#102a43",
      fontWeight: "600"
    },
    activeTab: {
      background: "#08a6a6",
      color: "#fff"
    },
    dialogueLine: {
      padding: "16px",
      border: "1px solid #e2e8f0",
      borderRadius: "11px",
      marginBottom: "12px",
      background: "#fff"
    },
    german: {
      fontSize: "16px",
      lineHeight: "1.7",
      fontWeight: "600",
      margin: "8px 0"
    },
    english: {
      fontSize: "14px",
      lineHeight: "1.6",
      color: "#64748b",
      margin: "7px 0"
    },
    vocabGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
      gap: "12px"
    },
    vocabCard: {
      padding: "16px",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      background: "#fff"
    },
    question: {
      fontSize: "18px",
      fontWeight: "700",
      lineHeight: "1.6",
      marginBottom: "18px"
    },
    option: {
      display: "block",
      padding: "13px",
      border: "1px solid #e2e8f0",
      borderRadius: "9px",
      marginBottom: "10px",
      cursor: "pointer"
    },
    footer: {
      color: "#64748b",
      fontSize: "12px",
      textAlign: "center",
      padding: "20px"
    }
  };

  const currentTabNames = [
    { id: "dialogue", label: "💬 Conversation" },
    { id: "vocabulary", label: "📚 Vocabulary" },
    { id: "speaking", label: "🎤 Speaking" },
    { id: "listening", label: "🎧 Listening" }
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <header style={styles.header}>
          <div style={styles.brand}>
            Deutsch<span style={styles.teal}>Bridge</span> Conversation Course
          </div>

          <p style={{ margin: "0 0 18px", color: "#dbeafe", lineHeight: 1.6 }}>
            Build confidence through realistic German conversations,
            vocabulary, listening and speaking practice.
          </p>

          <div style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
            <div>
              <strong style={{ fontSize: "24px" }}>
                {allConversations.length}
              </strong>
              <div style={{ fontSize: "12px", color: "#cbd5e1" }}>
                Conversations
              </div>
            </div>

            <div>
              <strong style={{ fontSize: "24px" }}>
                {overallCompleted}/{allConversations.length}
              </strong>
              <div style={{ fontSize: "12px", color: "#cbd5e1" }}>
                Completed
              </div>
            </div>

            <div>
              <strong style={{ fontSize: "24px" }}>
                {overallPercentage}%
              </strong>
              <div style={{ fontSize: "12px", color: "#cbd5e1" }}>
                Overall progress
              </div>
            </div>
          </div>

          <div style={{ ...styles.progressTrack, background: "#29465f" }}>
            <div
              style={{
                ...styles.progressFill,
                width: `${overallPercentage}%`
              }}
            />
          </div>
        </header>

        <section style={styles.section}>
          <h3 style={{ marginTop: 0 }}>Choose your German level</h3>

          <div style={styles.levelGrid}>
            {levelStats.map((item) => (
              <button
                key={item.level}
                onClick={() => changeLevel(item.level)}
                style={{
                  ...styles.levelButton,
                  ...(selectedLevel === item.level
                    ? styles.activeLevel
                    : {})
                }}
              >
                <div style={{ fontSize: "22px", fontWeight: "800" }}>
                  {item.level}
                </div>

                <div style={{ fontSize: "12px", marginTop: "5px" }}>
                  {item.completed}/{item.total} completed
                </div>

                <div style={styles.progressTrack}>
                  <div
                    style={{
                      ...styles.progressFill,
                      width: `${item.percentage}%`
                    }}
                  />
                </div>

                <div
                  style={{
                    fontSize: "11px",
                    color: "#64748b",
                    marginTop: "6px"
                  }}
                >
                  {item.percentage}% complete
                </div>
              </button>
            ))}
          </div>

          <p style={{ color: "#64748b", marginBottom: 0, fontSize: "13px" }}>
            {LEVEL_DESCRIPTIONS[selectedLevel]}
          </p>
        </section>

        <div style={styles.layout}>

          {/* LEFT: CONVERSATION LIBRARY */}

          <aside style={styles.section}>
            <h3 style={{ marginTop: 0 }}>
              {selectedLevel} Library
            </h3>

            <input
              type="search"
              placeholder="Search conversations..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              style={styles.search}
            />

            <button
              onClick={() => setCompletedOnly((value) => !value)}
              style={{
                ...styles.filterButton,
                background: completedOnly ? "#e6f7f7" : "#fff",
                borderColor: completedOnly ? "#08a6a6" : "#cbd5e1"
              }}
            >
              {completedOnly
                ? "✓ Showing completed only"
                : "Show completed only"}
            </button>

            <div
              style={{
                fontSize: "12px",
                color: "#64748b",
                marginBottom: "10px"
              }}
            >
              {filteredConversations.length} conversations found
            </div>

            <div style={styles.conversationList}>
              {filteredConversations.map((item, index) => {
                const isSelected = selectedId === item.id;
                const isCompleted = completedIds.includes(item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => selectConversation(item)}
                    style={{
                      ...styles.conversationButton,
                      ...(isSelected ? styles.activeConversation : {})
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "8px",
                        alignItems: "center"
                      }}
                    >
                      <span style={styles.badge}>
                        {selectedLevel} · {String(index + 1).padStart(2, "0")}
                      </span>

                      {isCompleted && (
                        <span style={{ color: "#08a6a6", fontSize: "12px" }}>
                          ✓ Done
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontWeight: "700",
                        marginTop: "9px",
                        lineHeight: 1.4
                      }}
                    >
                      {item.title}
                    </div>

                    <div
                      style={{
                        fontSize: "12px",
                        color: "#64748b",
                        marginTop: "5px",
                        lineHeight: 1.5
                      }}
                    >
                      {item.subtitle}
                    </div>
                  </button>
                );
              })}

              {filteredConversations.length === 0 && (
                <div
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "#64748b"
                  }}
                >
                  No conversations found.
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT: SELECTED CONVERSATION */}

          <main style={styles.section}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "center"
              }}
            >
              <div>
                <span style={styles.badge}>
                  {selectedConversation.level}
                </span>

                <h2 style={{ margin: "10px 0 5px" }}>
                  {selectedConversation.title}
                </h2>

                <p style={{ color: "#64748b", margin: 0 }}>
                  {selectedConversation.subtitle}
                </p>
              </div>

              <button
                onClick={() =>
                  toggleCompleted(selectedConversation.id)
                }
                style={{
                  ...styles.button,
                  background: completedIds.includes(selectedConversation.id)
                    ? "#15803d"
                    : "#08a6a6"
                }}
              >
                {completedIds.includes(selectedConversation.id)
                  ? "✓ Completed"
                  : "Mark as completed"}
              </button>
            </div>

            <div
              style={{
                padding: "14px",
                background: "#f1f5f9",
                borderRadius: "9px",
                marginTop: "18px",
                marginBottom: "18px",
                lineHeight: 1.6,
                fontSize: "14px"
              }}
            >
              <strong>Situation: </strong>
              {selectedConversation.situation}
            </div>

            <div style={styles.tabs}>
              {currentTabNames.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    stopAudio();
                    setActiveTab(tab.id);
                  }}
                  style={{
                    ...styles.tab,
                    ...(activeTab === tab.id ? styles.activeTab : {})
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* CONVERSATION TAB */}

            {activeTab === "dialogue" && (
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "18px"
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 5px" }}>
                      German Dialogue
                    </h3>

                    <span style={{ fontSize: "12px", color: "#64748b" }}>
                      Listen to individual lines or the complete conversation.
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <button
                      style={styles.secondaryButton}
                      onClick={() =>
                        setShowTranslations((value) => !value)
                      }
                    >
                      {showTranslations
                        ? "Hide translations"
                        : "Show translations"}
                    </button>

                    <button
                      style={styles.button}
                      onClick={playingAll
                        ? stopAudio
                        : playFullConversation}
                    >
                      {playingAll
                        ? "■ Stop audio"
                        : "▶ Play all"}
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "18px"
                  }}
                >
                  <label style={{ fontSize: "13px", fontWeight: "600" }}>
                    Audio speed
                  </label>

                  <select
                    value={speechRate}
                    onChange={(event) =>
                      setSpeechRate(Number(event.target.value))
                    }
                    style={{
                      padding: "8px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "7px"
                    }}
                  >
                    <option value="0.7">Slow — 0.7x</option>
                    <option value="0.8">0.8x</option>
                    <option value="0.9">Normal — 0.9x</option>
                    <option value="1">1.0x</option>
                    <option value="1.1">1.1x</option>
                    <option value="1.2">Fast — 1.2x</option>
                  </select>
                </div>

                {selectedConversation.lines.map((line, index) => (
                  <div
                    key={line.id}
                    style={{
                      ...styles.dialogueLine,
                      borderColor:
                        speakingLine === line.id ? "#08a6a6" : "#e2e8f0",
                      background:
                        speakingLine === line.id ? "#effcfc" : "#fff"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px"
                      }}
                    >
                      <div>
                        <span style={styles.badge}>
                          {index + 1}
                        </span>

                        <strong style={{ marginLeft: "9px" }}>
                          {line.speaker}
                        </strong>
                      </div>

                      <button
                        onClick={() =>
                          speakingLine === line.id
                            ? stopAudio()
                            : speakGerman(line.german, line.id)
                        }
                        style={{
                          ...styles.secondaryButton,
                          borderColor:
                            speakingLine === line.id ? "#08a6a6" : "#cbd5e1"
                        }}
                      >
                        {speakingLine === line.id ? "■ Stop" : "🔊 Listen"}
                      </button>
                    </div>

                    <p style={styles.german}>
                      {line.german}
                    </p>

                    {showTranslations && (
                      <p style={styles.english}>
                        {line.english}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* VOCABULARY TAB */}

            {activeTab === "vocabulary" && (
              <div>
                <h3>Important Vocabulary</h3>

                <p style={{ color: "#64748b", fontSize: "14px" }}>
                  Learn the important expressions used in this conversation.
                  Listen to each German word and practise its pronunciation.
                </p>

                <div style={styles.vocabGrid}>
                  {selectedConversation.vocabulary.map((word, index) => (
                    <div key={`${word.german}-${index}`} style={styles.vocabCard}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "8px"
                        }}
                      >
                        <strong style={{ fontSize: "17px" }}>
                          {word.german}
                        </strong>

                        <button
                          onClick={() =>
                            speakGerman(word.german, `vocab-${index}`)
                          }
                          style={styles.secondaryButton}
                        >
                          🔊
                        </button>
                      </div>

                      <p
                        style={{
                          color: "#08a6a6",
                          fontSize: "13px",
                          margin: "9px 0"
                        }}
                      >
                        {word.pronunciation}
                      </p>

                      <p style={{ margin: 0, color: "#64748b" }}>
                        {word.english}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SPEAKING TAB */}

            {activeTab === "speaking" && (
              <div>
                <h3>Speaking Practice</h3>

                <div
                  style={{
                    background: "#effcfc",
                    border: "1px solid #bce8e8",
                    borderRadius: "12px",
                    padding: "20px",
                    marginTop: "15px"
                  }}
                >
                  <div style={styles.badge}>
                    YOUR SPEAKING TASK
                  </div>

                  <h3 style={{ marginTop: "14px" }}>
                    {selectedConversation.title}
                  </h3>

                  <p style={{ lineHeight: 1.8 }}>
                    {selectedConversation.speaking}
                  </p>

                  <button
                    style={styles.button}
                    onClick={() =>
                      speakGerman(
                        selectedConversation.lines
                          .map((line) => line.german)
                          .join(" "),
                        "speaking-task"
                      )
                    }
                  >
                    🔊 Listen to conversation
                  </button>
                </div>

                <div
                  style={{
                    marginTop: "20px",
                    padding: "18px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px"
                  }}
                >
                  <h4 style={{ marginTop: 0 }}>
                    Speaking practice method
                  </h4>

                  <ol style={{ lineHeight: 2, paddingLeft: "22px" }}>
                    <li>Read the German conversation aloud.</li>
                    <li>Listen carefully to the pronunciation.</li>
                    <li>Repeat each line without looking at the English translation.</li>
                    <li>Practise the situation with a speaking partner.</li>
                    <li>Try to express the same ideas using your own words.</li>
                  </ol>
                </div>
              </div>
            )}

            {/* LISTENING TAB */}

            {activeTab === "listening" && (
              <div>
                <h3>Listening Comprehension</h3>

                <div
                  style={{
                    background: "#effcfc",
                    padding: "17px",
                    borderRadius: "10px",
                    marginBottom: "18px"
                  }}
                >
                  <p style={{ marginTop: 0 }}>
                    Listen to the German conversation before answering.
                  </p>

                  <button
                    style={styles.button}
                    onClick={playFullConversation}
                  >
                    ▶ Play listening passage
                  </button>
                </div>

                <div style={styles.question}>
                  {selectedConversation.question}
                </div>

                {selectedConversation.options.map((option, index) => {
                  const isCorrect = index === selectedConversation.answer;
                  const isSelected = selectedAnswer === index;

                  let background = "#fff";
                  let borderColor = "#e2e8f0";

                  if (answerChecked && isCorrect) {
                    background = "#dcfce7";
                    borderColor = "#16a34a";
                  } else if (answerChecked && isSelected && !isCorrect) {
                    background = "#fee2e2";
                    borderColor = "#dc2626";
                  } else if (isSelected) {
                    background = "#effcfc";
                    borderColor = "#08a6a6";
                  }

                  return (
                    <label
                      key={index}
                      style={{
                        ...styles.option,
                        background,
                        borderColor
                      }}
                    >
                      <input
                        type="radio"
                        name={`listening-${selectedConversation.id}`}
                        checked={isSelected}
                        disabled={answerChecked}
                        onChange={() => setSelectedAnswer(index)}
                        style={{ marginRight: "10px" }}
                      />

                      {option}
                    </label>
                  );
                })}

                {!answerChecked ? (
                  <button
                    onClick={checkAnswer}
                    disabled={selectedAnswer === null}
                    style={{
                      ...styles.button,
                      opacity: selectedAnswer === null ? 0.5 : 1,
                      cursor: selectedAnswer === null
                        ? "not-allowed"
                        : "pointer"
                    }}
                  >
                    Check answer
                  </button>
                ) : (
                  <div
                    style={{
                      padding: "16px",
                      marginTop: "15px",
                      borderRadius: "9px",
                      background:
                        selectedAnswer === selectedConversation.answer
                          ? "#dcfce7"
                          : "#fee2e2",
                      color:
                        selectedAnswer === selectedConversation.answer
                          ? "#166534"
                          : "#991b1b"
                    }}
                  >
                    <strong>
                      {selectedAnswer === selectedConversation.answer
                        ? "✓ Correct answer!"
                        : "✗ Not quite right."}
                    </strong>

                    <p style={{ marginBottom: 0 }}>
                      {selectedAnswer === selectedConversation.answer
                        ? "Excellent work. You understood the listening passage."
                        : `The correct answer is: ${
                            selectedConversation.options[
                              selectedConversation.answer
                            ]
                          }`}
                    </p>

                    <button
                      onClick={resetListening}
                      style={{
                        ...styles.secondaryButton,
                        marginTop: "12px"
                      }}
                    >
                      Try again
                    </button>
                  </div>
                )}
              </div>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "25px",
                paddingTop: "18px",
                borderTop: "1px solid #e2e8f0"
              }}
            >
              <button
                style={styles.secondaryButton}
                onClick={() => {
                  const index = levelConversations.findIndex(
                    (item) => item.id === selectedId
                  );

                  if (index > 0) {
                    selectConversation(levelConversations[index - 1]);
                  }
                }}
                disabled={
                  levelConversations.findIndex(
                    (item) => item.id === selectedId
                  ) === 0
                }
              >
                ← Previous
              </button>

              <button
                style={styles.button}
                onClick={() => {
                  const index = levelConversations.findIndex(
                    (item) => item.id === selectedId
                  );

                  if (index < levelConversations.length - 1) {
                    selectConversation(levelConversations[index + 1]);
                  }
                }}
                disabled={
                  levelConversations.findIndex(
                    (item) => item.id === selectedId
                  ) === levelConversations.length - 1
                }
              >
                Next conversation →
              </button>
            </div>
          </main>
        </div>

        <footer style={styles.footer}>
          DeutschBridge Conversation Course · A1–C2 · 140 conversations
        </footer>
      </div>
    </div>
  );
}