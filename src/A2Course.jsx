import { useEffect, useState } from 'react';
import './App.css';

/* =========================================================
   DEUTSCHBRIDGE — A2 COURSE
   8 SECTIONS | 16 LESSONS
========================================================= */

const A2_SECTIONS = [
  {
    id: 1,
    title: 'Everyday Life and Personal Experiences',
    icon: '🌅',
    lessons: [
      {
        title: 'Daily Routines and Habits',
        vocabulary: [
          ['aufstehen', 'to get up'],
          ['sich duschen', 'to take a shower'],
          ['sich anziehen', 'to get dressed'],
          ['das Frühstück', 'breakfast'],
          ['die Gewohnheit', 'habit'],
          ['normalerweise', 'normally'],
          ['pünktlich', 'punctual'],
          ['sich beeilen', 'to hurry'],
          ['der Feierabend', 'end of the working day'],
          ['sich entspannen', 'to relax']
        ],
        grammar: {
          title: 'Reflexive Verbs',
          explanation: 'Reflexive verbs describe actions that someone does to themselves. They are used with reflexive pronouns.',
          rules: [
            'Ich wasche mich. — I wash myself.',
            'Du wäschst dich. — You wash yourself.',
            'Er wäscht sich. — He washes himself.',
            'Wir waschen uns. — We wash ourselves.',
            'Ihr wascht euch. — You wash yourselves.',
            'Sie waschen sich. — They wash themselves.'
          ],
          examples: [
            ['Ich ziehe mich jeden Morgen an.', 'I get dressed every morning.'],
            ['Sie beeilt sich immer.', 'She always hurries.'],
            ['Wir entspannen uns am Abend.', 'We relax in the evening.']
          ]
        },
        dialogue: [
          ['Anna', 'Wann stehst du normalerweise auf?', 'When do you normally get up?'],
          ['Peter', 'Ich stehe normalerweise um sechs Uhr auf.', 'I normally get up at six.'],
          ['Anna', 'Was machst du danach?', 'What do you do afterwards?'],
          ['Peter', 'Ich dusche mich und frühstücke.', 'I shower and have breakfast.'],
          ['Anna', 'Wann gehst du zur Arbeit?', 'When do you go to work?'],
          ['Peter', 'Um halb acht.', 'At half past seven.']
        ],
        reading: {
          title: 'Mein Tagesablauf',
          text: [
            'Ich stehe jeden Morgen um sechs Uhr auf.',
            'Zuerst dusche ich mich und ziehe mich an.',
            'Danach frühstücke ich mit meiner Familie.',
            'Um halb acht fahre ich zur Arbeit.',
            'Am Abend komme ich nach Hause und entspanne mich.',
            'Normalerweise gehe ich um zehn Uhr schlafen.'
          ],
          questions: [
            ['Wann steht die Person auf?', 'Um sechs Uhr.'],
            ['Was macht die Person zuerst?', 'Sie duscht sich.'],
            ['Wann geht die Person schlafen?', 'Um zehn Uhr.']
          ]
        },
        listening: {
          text: 'Ich stehe jeden Morgen um sieben Uhr auf. Danach mache ich Frühstück und gehe zur Arbeit. Am Abend sehe ich fern und lese ein Buch.',
          questions: [
            ['Wann steht die Person auf?', ['Um sechs Uhr.', 'Um sieben Uhr.', 'Um acht Uhr.'], 1],
            ['Was macht die Person am Morgen?', ['Sie macht Frühstück.', 'Sie geht schwimmen.', 'Sie liest ein Buch.'], 0],
            ['Was macht die Person am Abend?', ['Sie arbeitet.', 'Sie sieht fern.', 'Sie fährt Auto.'], 1]
          ]
        },
        speaking: [
          'Wann stehst du normalerweise auf?',
          'Was machst du jeden Morgen?',
          'Wie sieht dein Tagesablauf aus?',
          'Was machst du am Wochenende?'
        ],
        writing: {
          prompt: 'Beschreibe deinen normalen Tagesablauf. Schreibe mindestens 8 Sätze.',
          model: 'Ich stehe jeden Morgen um sechs Uhr auf. Danach dusche ich mich und frühstücke. Um sieben Uhr fahre ich zur Arbeit. Am Nachmittag komme ich nach Hause. Am Abend esse ich mit meiner Familie und entspanne mich.'
        },
        quiz: [
          {
            question: 'Ich ___ mich jeden Morgen.',
            options: ['wasche', 'wascht', 'waschen'],
            answer: 0,
            explanation: 'With ich, the correct form is wasche.'
          },
          {
            question: 'What does "aufstehen" mean?',
            options: ['to get up', 'to sit down', 'to go shopping'],
            answer: 0,
            explanation: 'Aufstehen means to get up.'
          },
          {
            question: 'Er zieht ___ an.',
            options: ['mich', 'sich', 'uns'],
            answer: 1,
            explanation: 'Er uses the reflexive pronoun sich.'
          }
        ]
      },
      {
        title: 'Talking About Past Experiences',
        vocabulary: [
          ['gestern', 'yesterday'],
          ['letzte Woche', 'last week'],
          ['letztes Jahr', 'last year'],
          ['erleben', 'to experience'],
          ['besuchen', 'to visit'],
          ['unternehmen', 'to do / undertake'],
          ['vergessen', 'to forget'],
          ['besonders', 'especially'],
          ['die Erinnerung', 'memory'],
          ['die Erfahrung', 'experience']
        ],
        grammar: {
          title: 'The Perfekt Tense',
          explanation: 'The Perfekt is commonly used to talk about completed past events. It uses haben or sein plus a past participle.',
          rules: [
            'Ich habe gearbeitet. — I worked.',
            'Ich habe gegessen. — I ate.',
            'Ich bin gegangen. — I went.',
            'Ich bin gefahren. — I travelled.',
            'Most verbs use haben.',
            'Many movement and change-of-state verbs use sein.'
          ],
          examples: [
            ['Ich habe gestern meine Freunde besucht.', 'I visited my friends yesterday.'],
            ['Wir sind nach Berlin gefahren.', 'We travelled to Berlin.'],
            ['Sie hat einen Film gesehen.', 'She watched a film.']
          ]
        },
        dialogue: [
          ['Lisa', 'Was hast du gestern gemacht?', 'What did you do yesterday?'],
          ['Tom', 'Ich habe meine Freunde besucht.', 'I visited my friends.'],
          ['Lisa', 'Seid ihr ins Kino gegangen?', 'Did you go to the cinema?'],
          ['Tom', 'Nein, wir haben zu Hause gekocht.', 'No, we cooked at home.'],
          ['Lisa', 'Hat es dir gefallen?', 'Did you like it?'],
          ['Tom', 'Ja, es war sehr schön.', 'Yes, it was very nice.']
        ],
        reading: {
          title: 'Ein schönes Wochenende',
          text: [
            'Letztes Wochenende habe ich meine Familie besucht.',
            'Am Samstag sind wir zusammen in die Stadt gefahren.',
            'Wir haben in einem Restaurant gegessen.',
            'Am Sonntag haben wir einen langen Spaziergang gemacht.',
            'Das Wochenende war sehr schön.',
            'Ich habe viele schöne Erinnerungen gesammelt.'
          ],
          questions: [
            ['Wen hat die Person besucht?', 'Ihre Familie.'],
            ['Wohin sind sie gefahren?', 'In die Stadt.'],
            ['Was haben sie am Sonntag gemacht?', 'Einen Spaziergang.']
          ]
        },
        listening: {
          text: 'Gestern habe ich lange gearbeitet. Danach bin ich nach Hause gegangen und habe etwas gekocht. Am Abend habe ich einen Film gesehen.',
          questions: [
            ['Was hat die Person gestern gemacht?', ['Sie hat lange gearbeitet.', 'Sie hat Sport gemacht.', 'Sie hat eingekauft.'], 0],
            ['Wohin ist die Person danach gegangen?', ['Zum Bahnhof.', 'Nach Hause.', 'Ins Kino.'], 1],
            ['Was hat die Person am Abend gemacht?', ['Sie hat gelesen.', 'Sie hat telefoniert.', 'Sie hat einen Film gesehen.'], 2]
          ]
        },
        speaking: [
          'Was hast du gestern gemacht?',
          'Wohin bist du letztes Wochenende gegangen?',
          'Was hast du letztes Jahr erlebt?',
          'Welche schöne Erinnerung hast du?'
        ],
        writing: {
          prompt: 'Schreibe über dein letztes Wochenende. Verwende mindestens 8 Sätze im Perfekt.',
          model: 'Letztes Wochenende habe ich meine Freunde getroffen. Wir sind zusammen in ein Restaurant gegangen. Dort haben wir gegessen und viel gesprochen. Am Sonntag habe ich zu Hause entspannt. Es war ein schönes Wochenende.'
        },
        quiz: [
          {
            question: 'Ich ___ gestern gearbeitet.',
            options: ['habe', 'bin', 'hat'],
            answer: 0,
            explanation: 'Arbeiten forms the Perfekt with haben.'
          },
          {
            question: 'Wir ___ nach Hause gegangen.',
            options: ['haben', 'sind', 'seid'],
            answer: 1,
            explanation: 'Gehen uses sein in the Perfekt.'
          },
          {
            question: 'What is the past participle of machen?',
            options: ['gemacht', 'gemachen', 'gemachtt'],
            answer: 0,
            explanation: 'The correct past participle is gemacht.'
          }
        ]
      }
    ]
  },

  {
    id: 2,
    title: 'Travel, Holidays and Transportation',
    icon: '✈️',
    lessons: [
      {
        title: 'Planning a Holiday',
        vocabulary: [
          ['der Urlaub', 'holiday'],
          ['die Reise', 'journey'],
          ['das Reiseziel', 'destination'],
          ['die Unterkunft', 'accommodation'],
          ['buchen', 'to book'],
          ['die Reservierung', 'reservation'],
          ['die Sehenswürdigkeit', 'sight / attraction'],
          ['der Reisepass', 'passport'],
          ['der Koffer', 'suitcase'],
          ['die Reiseversicherung', 'travel insurance']
        ],
        grammar: {
          title: 'Comparative and Superlative',
          explanation: 'Comparatives compare two things. Superlatives express the highest degree.',
          rules: [
            'schnell — fast',
            'schneller — faster',
            'am schnellsten — fastest',
            'teuer — expensive',
            'teurer — more expensive',
            'am teuersten — most expensive'
          ],
          examples: [
            ['Der Zug ist schneller als der Bus.', 'The train is faster than the bus.'],
            ['Dieses Hotel ist günstiger.', 'This hotel is cheaper.'],
            ['Das ist das schönste Hotel.', 'That is the most beautiful hotel.']
          ]
        },
        dialogue: [
          ['Mia', 'Wohin möchtest du dieses Jahr reisen?', 'Where would you like to travel this year?'],
          ['Jonas', 'Ich möchte nach Österreich fahren.', 'I would like to travel to Austria.'],
          ['Mia', 'Wie lange möchtest du bleiben?', 'How long would you like to stay?'],
          ['Jonas', 'Ungefähr zwei Wochen.', 'About two weeks.'],
          ['Mia', 'Hast du schon ein Hotel gebucht?', 'Have you already booked a hotel?'],
          ['Jonas', 'Ja, ich habe ein kleines Hotel gebucht.', 'Yes, I have booked a small hotel.']
        ],
        reading: {
          title: 'Meine Urlaubsplanung',
          text: [
            'Im Sommer möchte ich nach Österreich reisen.',
            'Ich möchte die Berge besuchen und wandern gehen.',
            'Ich habe bereits ein Hotel im Internet gefunden.',
            'Das Hotel ist günstiger als die anderen Hotels.',
            'Ich werde zwei Wochen dort bleiben.',
            'Ich freue mich sehr auf die Reise.'
          ],
          questions: [
            ['Wohin möchte die Person reisen?', 'Nach Österreich.'],
            ['Was möchte die Person machen?', 'Wandern gehen.'],
            ['Wie lange möchte sie bleiben?', 'Zwei Wochen.']
          ]
        },
        listening: {
          text: 'Im August fahre ich nach Spanien. Ich habe ein Hotel am Strand gebucht. Ich möchte zehn Tage bleiben und viele Sehenswürdigkeiten besuchen.',
          questions: [
            ['Wann fährt die Person nach Spanien?', ['Im Juli.', 'Im August.', 'Im September.'], 1],
            ['Wo liegt das Hotel?', ['Am Strand.', 'Im Zentrum.', 'In den Bergen.'], 0],
            ['Wie lange bleibt die Person?', ['Eine Woche.', 'Zwei Wochen.', 'Zehn Tage.'], 2]
          ]
        },
        speaking: [
          'Wohin möchtest du im Urlaub reisen?',
          'Was machst du gern im Urlaub?',
          'Wie buchst du normalerweise ein Hotel?',
          'Was ist dir bei einer Reise wichtig?'
        ],
        writing: {
          prompt: 'Plane einen Urlaub und beschreibe dein Reiseziel, deine Unterkunft und deine Aktivitäten.',
          model: 'Im Sommer möchte ich nach Italien reisen. Ich möchte eine Woche in Rom bleiben. Ich werde ein Hotel im Stadtzentrum buchen. Ich möchte berühmte Sehenswürdigkeiten besuchen und italienisches Essen probieren.'
        },
        quiz: [
          {
            question: 'What does "die Unterkunft" mean?',
            options: ['Accommodation', 'Airport', 'Passport'],
            answer: 0,
            explanation: 'Unterkunft means accommodation.'
          },
          {
            question: 'Der Zug ist ___ als der Bus.',
            options: ['schnell', 'schneller', 'am schnellsten'],
            answer: 1,
            explanation: 'Schneller is the comparative form.'
          },
          {
            question: 'What does "buchen" mean?',
            options: ['to cancel', 'to book', 'to travel'],
            answer: 1,
            explanation: 'Buchen means to book.'
          }
        ]
      },
      {
        title: 'Transportation and Directions',
        vocabulary: [
          ['der Bahnhof', 'train station'],
          ['die Haltestelle', 'bus stop'],
          ['die Fahrkarte', 'ticket'],
          ['die Verspätung', 'delay'],
          ['umsteigen', 'to change trains'],
          ['die Verbindung', 'connection'],
          ['die Richtung', 'direction'],
          ['geradeaus', 'straight ahead'],
          ['abbiegen', 'to turn'],
          ['die Kreuzung', 'intersection']
        ],
        grammar: {
          title: 'Prepositions with Dative and Accusative',
          explanation: 'Some German prepositions change their case depending on whether they describe location or movement.',
          rules: [
            'Ich bin in dem Bahnhof. — I am in the station.',
            'Ich gehe in den Bahnhof. — I am going into the station.',
            'Location answers Wo? and uses the dative.',
            'Movement towards a destination answers Wohin? and uses the accusative.'
          ],
          examples: [
            ['Ich warte an der Haltestelle.', 'I am waiting at the bus stop.'],
            ['Ich gehe in den Supermarkt.', 'I am going into the supermarket.'],
            ['Das Auto steht vor dem Haus.', 'The car is in front of the house.']
          ]
        },
        dialogue: [
          ['Frau', 'Entschuldigung, wie komme ich zum Bahnhof?', 'Excuse me, how do I get to the station?'],
          ['Mann', 'Gehen Sie geradeaus und dann links.', 'Go straight ahead and then left.'],
          ['Frau', 'Ist es weit von hier?', 'Is it far from here?'],
          ['Mann', 'Nein, ungefähr fünf Minuten.', 'No, about five minutes.'],
          ['Frau', 'Vielen Dank für Ihre Hilfe.', 'Thank you very much for your help.'],
          ['Mann', 'Gern geschehen.', 'You are welcome.']
        ],
        reading: {
          title: 'Unterwegs in der Stadt',
          text: [
            'Heute muss ich mit dem Zug zur Arbeit fahren.',
            'Der Bahnhof ist nicht weit von meiner Wohnung entfernt.',
            'Normalerweise kaufe ich meine Fahrkarte online.',
            'Heute hat mein Zug leider zehn Minuten Verspätung.',
            'Ich muss in der nächsten Stadt umsteigen.',
            'Trotzdem komme ich pünktlich zur Arbeit.'
          ],
          questions: [
            ['Womit fährt die Person zur Arbeit?', 'Mit dem Zug.'],
            ['Wie kauft sie normalerweise ihre Fahrkarte?', 'Online.'],
            ['Wie lange hat der Zug Verspätung?', 'Zehn Minuten.']
          ]
        },
        listening: {
          text: 'Der Bus fährt um neun Uhr ab. Die Haltestelle ist direkt vor dem Supermarkt. Wenn Sie zum Bahnhof möchten, müssen Sie an der nächsten Kreuzung rechts abbiegen.',
          questions: [
            ['Wann fährt der Bus ab?', ['Um acht Uhr.', 'Um neun Uhr.', 'Um zehn Uhr.'], 1],
            ['Wo ist die Haltestelle?', ['Vor dem Supermarkt.', 'Neben dem Bahnhof.', 'Hinter der Schule.'], 0],
            ['Wohin muss man abbiegen?', ['Links.', 'Geradeaus.', 'Rechts.'], 2]
          ]
        },
        speaking: [
          'Wie kommst du normalerweise zur Arbeit?',
          'Wie kann man zum Bahnhof kommen?',
          'Benutzt du lieber den Bus oder den Zug?',
          'Was machst du bei einer Verspätung?'
        ],
        writing: {
          prompt: 'Beschreibe deinen Weg zur Arbeit oder zur Schule.',
          model: 'Ich fahre jeden Morgen mit dem Bus zur Arbeit. Die Bushaltestelle ist in der Nähe meiner Wohnung. Der Bus fährt um sieben Uhr ab. Die Fahrt dauert ungefähr zwanzig Minuten.'
        },
        quiz: [
          {
            question: 'What does "umsteigen" mean?',
            options: ['To change trains', 'To walk', 'To buy a ticket'],
            answer: 0,
            explanation: 'Umsteigen means to change trains or buses.'
          },
          {
            question: 'Ich gehe in ___ Bahnhof.',
            options: ['dem', 'den', 'der'],
            answer: 1,
            explanation: 'Movement into a place takes the accusative.'
          },
          {
            question: 'What does "geradeaus" mean?',
            options: ['Left', 'Right', 'Straight ahead'],
            answer: 2,
            explanation: 'Geradeaus means straight ahead.'
          }
        ]
      }
    ]
  },

  {
    id: 3,
    title: 'Health, Body and Appointments',
    icon: '🏥',
    lessons: [
      {
        title: 'At the Doctor',
        vocabulary: [
          ['der Arzt', 'doctor'],
          ['die Ärztin', 'female doctor'],
          ['der Termin', 'appointment'],
          ['die Untersuchung', 'examination'],
          ['die Schmerzen', 'pain'],
          ['das Fieber', 'fever'],
          ['der Husten', 'cough'],
          ['die Erkältung', 'cold'],
          ['das Medikament', 'medicine'],
          ['die Apotheke', 'pharmacy']
        ],
        grammar: {
          title: 'Modal Verbs in the Past',
          explanation: 'Modal verbs can be used in the past to describe what someone could, had to or wanted to do.',
          rules: [
            'können → konnte',
            'müssen → musste',
            'wollen → wollte',
            'dürfen → durfte',
            'sollen → sollte',
            'Ich musste zum Arzt gehen. — I had to go to the doctor.'
          ],
          examples: [
            ['Ich konnte gestern nicht arbeiten.', 'I could not work yesterday.'],
            ['Sie musste Medikamente nehmen.', 'She had to take medicine.'],
            ['Wir wollten einen Termin machen.', 'We wanted to make an appointment.']
          ]
        },
        dialogue: [
          ['Arzt', 'Was fehlt Ihnen?', 'What is wrong with you?'],
          ['Patient', 'Ich habe seit zwei Tagen Kopfschmerzen.', 'I have had a headache for two days.'],
          ['Arzt', 'Haben Sie auch Fieber?', 'Do you also have a fever?'],
          ['Patient', 'Ja, ein bisschen.', 'Yes, a little.'],
          ['Arzt', 'Sie müssen sich ausruhen.', 'You must rest.'],
          ['Patient', 'Vielen Dank, Herr Doktor.', 'Thank you very much, doctor.']
        ],
        reading: {
          title: 'Ein Besuch beim Arzt',
          text: [
            'Gestern hatte ich starke Kopfschmerzen.',
            'Deshalb habe ich einen Termin beim Arzt gemacht.',
            'Der Arzt hat mich untersucht.',
            'Er hat mir ein Medikament verschrieben.',
            'Ich musste viel Wasser trinken und mich ausruhen.',
            'Heute fühle ich mich schon besser.'
          ],
          questions: [
            ['Was hatte die Person?', 'Starke Kopfschmerzen.'],
            ['Was hat der Arzt verschrieben?', 'Ein Medikament.'],
            ['Wie fühlt sich die Person heute?', 'Besser.']
          ]
        },
        listening: {
          text: 'Guten Tag. Ich habe seit gestern starke Halsschmerzen. Ich habe auch Husten und fühle mich sehr müde. Kann ich heute einen Termin bekommen?',
          questions: [
            ['Seit wann hat die Person Halsschmerzen?', ['Seit gestern.', 'Seit einer Woche.', 'Seit einem Monat.'], 0],
            ['Was hat die Person noch?', ['Fieber und Bauchschmerzen.', 'Husten.', 'Rückenschmerzen.'], 1],
            ['Was möchte die Person bekommen?', ['Ein Medikament.', 'Einen Termin.', 'Eine Rechnung.'], 1]
          ]
        },
        speaking: [
          'Wie fühlst du dich heute?',
          'Was machst du, wenn du krank bist?',
          'Wann warst du zuletzt beim Arzt?',
          'Wie vereinbart man einen Arzttermin?'
        ],
        writing: {
          prompt: 'Schreibe eine kurze Nachricht, um einen Arzttermin zu vereinbaren.',
          model: 'Guten Tag, ich möchte gerne einen Termin vereinbaren. Ich habe seit zwei Tagen starke Kopfschmerzen. Haben Sie morgen einen freien Termin? Vielen Dank.'
        },
        quiz: [
          {
            question: 'What does "die Untersuchung" mean?',
            options: ['Examination', 'Appointment', 'Medicine'],
            answer: 0,
            explanation: 'Untersuchung means examination.'
          },
          {
            question: 'Ich ___ gestern zum Arzt gehen.',
            options: ['muss', 'musste', 'müssen'],
            answer: 1,
            explanation: 'Musste is the past form of müssen.'
          },
          {
            question: 'Where do you buy medicine?',
            options: ['In der Apotheke.', 'Im Bahnhof.', 'In der Schule.'],
            answer: 0,
            explanation: 'Medicine is bought at the pharmacy.'
          }
        ]
      },
      {
        title: 'Healthy Living and Exercise',
        vocabulary: [
          ['die Gesundheit', 'health'],
          ['die Ernährung', 'nutrition'],
          ['die Bewegung', 'physical activity'],
          ['die Ausgewogenheit', 'balance'],
          ['die Entspannung', 'relaxation'],
          ['regelmäßig', 'regularly'],
          ['ausreichend', 'sufficient'],
          ['vermeiden', 'to avoid'],
          ['die Gewohnheit', 'habit'],
          ['sich erholen', 'to recover']
        ],
        grammar: {
          title: 'Subordinate Clauses with weil and dass',
          explanation: 'Weil means because and dass means that. In both subordinate clauses, the conjugated verb moves to the end.',
          rules: [
            'Ich schlafe früh, weil ich müde bin.',
            'Ich denke, dass Sport wichtig ist.',
            'Weil ich krank bin, bleibe ich zu Hause.',
            'Dass du gesund bist, freut mich.'
          ],
          examples: [
            ['Ich mache Sport, weil ich gesund bleiben möchte.', 'I exercise because I want to stay healthy.'],
            ['Ich glaube, dass Bewegung wichtig ist.', 'I believe that exercise is important.'],
            ['Sie isst gesund, weil sie fit bleiben möchte.', 'She eats healthily because she wants to stay fit.']
          ]
        },
        dialogue: [
          ['Max', 'Wie bleibst du gesund?', 'How do you stay healthy?'],
          ['Sara', 'Ich mache regelmäßig Sport.', 'I exercise regularly.'],
          ['Max', 'Was isst du normalerweise?', 'What do you normally eat?'],
          ['Sara', 'Ich esse viel Gemüse und Obst.', 'I eat lots of vegetables and fruit.'],
          ['Max', 'Schläfst du auch genug?', 'Do you also sleep enough?'],
          ['Sara', 'Ja, ich schlafe ungefähr acht Stunden.', 'Yes, I sleep about eight hours.']
        ],
        reading: {
          title: 'Ein gesunder Lebensstil',
          text: [
            'Ein gesunder Lebensstil ist sehr wichtig.',
            'Man sollte regelmäßig Sport machen.',
            'Außerdem sollte man ausreichend Wasser trinken.',
            'Eine ausgewogene Ernährung hilft dem Körper.',
            'Auch genügend Schlaf ist wichtig.',
            'Man sollte Stress vermeiden und sich regelmäßig entspannen.'
          ],
          questions: [
            ['Was sollte man regelmäßig machen?', 'Sport.'],
            ['Was sollte man ausreichend trinken?', 'Wasser.'],
            ['Was sollte man vermeiden?', 'Stress.']
          ]
        },
        listening: {
          text: 'Ich gehe dreimal pro Woche ins Fitnessstudio. Außerdem esse ich viel Gemüse und trinke jeden Tag ausreichend Wasser. Am Wochenende gehe ich gerne spazieren.',
          questions: [
            ['Wie oft geht die Person ins Fitnessstudio?', ['Einmal pro Woche.', 'Zweimal pro Woche.', 'Dreimal pro Woche.'], 2],
            ['Was isst die Person?', ['Viel Gemüse.', 'Viel Fleisch.', 'Viele Süßigkeiten.'], 0],
            ['Was macht die Person am Wochenende?', ['Sie arbeitet.', 'Sie geht spazieren.', 'Sie schwimmt.'], 1]
          ]
        },
        speaking: [
          'Was machst du für deine Gesundheit?',
          'Wie oft treibst du Sport?',
          'Was bedeutet gesunde Ernährung für dich?',
          'Warum ist ausreichend Schlaf wichtig?'
        ],
        writing: {
          prompt: 'Schreibe über deinen Lebensstil und erkläre, wie du gesund bleibst.',
          model: 'Ich versuche, gesund zu leben. Ich mache dreimal pro Woche Sport. Außerdem esse ich viel Obst und Gemüse. Ich trinke ausreichend Wasser und schlafe ungefähr acht Stunden pro Nacht.'
        },
        quiz: [
          {
            question: 'Ich mache Sport, weil ich gesund ___ möchte.',
            options: ['bleiben', 'bleibt', 'bleibst'],
            answer: 0,
            explanation: 'The infinitive remains at the end after the modal verb möchte.'
          },
          {
            question: 'What does "ausreichend" mean?',
            options: ['Insufficient', 'Sufficient', 'Unhealthy'],
            answer: 1,
            explanation: 'Ausreichend means sufficient or enough.'
          },
          {
            question: 'In a weil clause, where does the conjugated verb go?',
            options: ['At the beginning', 'In second position', 'At the end'],
            answer: 2,
            explanation: 'The conjugated verb goes to the end of a weil clause.'
          }
        ]
      }
    ]
  },

  {
    id: 4,
    title: 'Work, Education and Future Plans',
    icon: '💼',
    lessons: [
      {
        title: 'Workplace and Professional Life',
        vocabulary: [
          ['der Arbeitsplatz', 'workplace'],
          ['der Kollege', 'colleague'],
          ['die Bewerbung', 'application'],
          ['das Vorstellungsgespräch', 'job interview'],
          ['die Erfahrung', 'experience'],
          ['die Verantwortung', 'responsibility'],
          ['die Aufgabe', 'task'],
          ['die Besprechung', 'meeting'],
          ['das Gehalt', 'salary'],
          ['die Arbeitszeit', 'working hours']
        ],
        grammar: {
          title: 'Subordinate Clauses with wenn',
          explanation: 'Wenn means when or if. It introduces a subordinate clause, so the conjugated verb moves to the end.',
          rules: [
            'Wenn ich Zeit habe, lerne ich Deutsch.',
            'Wenn es regnet, bleiben wir zu Hause.',
            'Ich helfe dir, wenn ich kann.',
            'Wenn ich frei bin, besuche ich meine Freunde.'
          ],
          examples: [
            ['Wenn ich Feierabend habe, gehe ich nach Hause.', 'When I finish work, I go home.'],
            ['Wenn ich krank bin, bleibe ich zu Hause.', 'If I am sick, I stay at home.'],
            ['Wenn ich Zeit habe, lese ich ein Buch.', 'When I have time, I read a book.']
          ]
        },
        dialogue: [
          ['Chef', 'Wie lange arbeiten Sie schon hier?', 'How long have you been working here?'],
          ['Mitarbeiter', 'Seit zwei Jahren.', 'For two years.'],
          ['Chef', 'Sind Sie mit Ihrer Arbeit zufrieden?', 'Are you satisfied with your work?'],
          ['Mitarbeiter', 'Ja, ich lerne jeden Tag etwas Neues.', 'Yes, I learn something new every day.'],
          ['Chef', 'Möchten Sie mehr Verantwortung übernehmen?', 'Would you like to take on more responsibility?'],
          ['Mitarbeiter', 'Ja, sehr gerne.', 'Yes, very much.']
        ],
        reading: {
          title: 'Mein Arbeitsplatz',
          text: [
            'Ich arbeite in einem internationalen Unternehmen.',
            'Meine Kollegen kommen aus verschiedenen Ländern.',
            'Jeden Morgen haben wir eine kurze Besprechung.',
            'Danach erledige ich meine täglichen Aufgaben.',
            'Meine Arbeit ist manchmal anstrengend, aber interessant.',
            'Ich möchte in Zukunft mehr Verantwortung übernehmen.'
          ],
          questions: [
            ['Wo arbeitet die Person?', 'In einem internationalen Unternehmen.'],
            ['Was machen die Mitarbeiter am Morgen?', 'Eine kurze Besprechung.'],
            ['Was möchte die Person in Zukunft?', 'Mehr Verantwortung übernehmen.']
          ]
        },
        listening: {
          text: 'Ich arbeite seit drei Jahren in einem Lager. Meine Aufgaben sind die Kontrolle von Waren, das Verpacken von Bestellungen und die Vorbereitung von Lieferungen.',
          questions: [
            ['Wo arbeitet die Person?', ['In einem Büro.', 'In einem Lager.', 'In einer Schule.'], 1],
            ['Wie lange arbeitet die Person dort?', ['Ein Jahr.', 'Zwei Jahre.', 'Drei Jahre.'], 2],
            ['Was macht die Person?', ['Kontrolliert Waren.', 'Behandelt Patienten.', 'Unterrichtet Kinder.'], 0]
          ]
        },
        speaking: [
          'Was machst du beruflich?',
          'Wie sieht ein normaler Arbeitstag aus?',
          'Was gefällt dir an deiner Arbeit?',
          'Welche Fähigkeiten sind für deinen Beruf wichtig?'
        ],
        writing: {
          prompt: 'Beschreibe deine Arbeit oder deinen Wunschberuf.',
          model: 'Ich arbeite in einem Unternehmen. Meine Aufgaben sind abwechslungsreich. Ich arbeite gerne mit anderen Menschen zusammen. In Zukunft möchte ich meine Fähigkeiten verbessern und mehr Verantwortung übernehmen.'
        },
        quiz: [
          {
            question: 'What does "die Bewerbung" mean?',
            options: ['Application', 'Salary', 'Meeting'],
            answer: 0,
            explanation: 'Bewerbung means application.'
          },
          {
            question: 'Wenn ich Zeit ___, lerne ich Deutsch.',
            options: ['habe', 'haben', 'hat'],
            answer: 0,
            explanation: 'Habe is the correct form for ich.'
          },
          {
            question: 'What does "das Gehalt" mean?',
            options: ['Workplace', 'Salary', 'Colleague'],
            answer: 1,
            explanation: 'Gehalt means salary.'
          }
        ]
      },
      {
        title: 'Education and Future Plans',
        vocabulary: [
          ['die Ausbildung', 'vocational training'],
          ['das Studium', 'university studies'],
          ['die Weiterbildung', 'further education'],
          ['der Abschluss', 'qualification'],
          ['das Ziel', 'goal'],
          ['die Fähigkeit', 'ability'],
          ['sich entscheiden', 'to decide'],
          ['die Möglichkeit', 'possibility'],
          ['die Zukunft', 'future'],
          ['erreichen', 'to achieve']
        ],
        grammar: {
          title: 'Infinitive Clauses with zu',
          explanation: 'Zu is used before the infinitive in many constructions. With separable verbs, zu goes between the prefix and the verb.',
          rules: [
            'Ich versuche, Deutsch zu lernen.',
            'Es ist wichtig, regelmäßig zu üben.',
            'Ich habe vor, nach Deutschland zu reisen.',
            'Ich hoffe, bald eine Arbeit zu finden.'
          ],
          examples: [
            ['Ich plane, nächstes Jahr umzuziehen.', 'I plan to move next year.'],
            ['Es ist wichtig, pünktlich zu sein.', 'It is important to be punctual.'],
            ['Ich habe vor, eine Ausbildung zu machen.', 'I intend to do vocational training.']
          ]
        },
        dialogue: [
          ['Nina', 'Was möchtest du in Zukunft machen?', 'What would you like to do in the future?'],
          ['Paul', 'Ich möchte eine Weiterbildung machen.', 'I would like to do further education.'],
          ['Nina', 'In welchem Bereich?', 'In which field?'],
          ['Paul', 'Ich interessiere mich für Informatik.', 'I am interested in information technology.'],
          ['Nina', 'Das klingt interessant.', 'That sounds interesting.'],
          ['Paul', 'Ja, ich möchte meine Fähigkeiten verbessern.', 'Yes, I want to improve my skills.']
        ],
        reading: {
          title: 'Meine Zukunftspläne',
          text: [
            'Ich möchte mich beruflich weiterentwickeln.',
            'Deshalb plane ich, eine Weiterbildung zu machen.',
            'Ich interessiere mich besonders für Technologie.',
            'Mein Ziel ist es, neue Fähigkeiten zu erwerben.',
            'Ich hoffe, in Zukunft eine bessere Stelle zu finden.',
            'Ich weiß, dass Lernen sehr wichtig ist.'
          ],
          questions: [
            ['Was möchte die Person machen?', 'Eine Weiterbildung.'],
            ['Wofür interessiert sie sich?', 'Für Technologie.'],
            ['Was ist ihr Ziel?', 'Neue Fähigkeiten zu erwerben.']
          ]
        },
        listening: {
          text: 'Nach meinem Abschluss möchte ich eine Weiterbildung machen. Ich interessiere mich für Computer und Technologie. Mein langfristiges Ziel ist es, in einem internationalen Unternehmen zu arbeiten.',
          questions: [
            ['Was möchte die Person nach dem Abschluss machen?', ['Eine Reise.', 'Eine Weiterbildung.', 'Einen Urlaub.'], 1],
            ['Wofür interessiert sich die Person?', ['Für Technologie.', 'Für Musik.', 'Für Sport.'], 0],
            ['Wo möchte die Person arbeiten?', ['In einer Schule.', 'In einem Krankenhaus.', 'In einem internationalen Unternehmen.'], 2]
          ]
        },
        speaking: [
          'Was sind deine beruflichen Ziele?',
          'Was möchtest du in Zukunft lernen?',
          'Warum ist Weiterbildung wichtig?',
          'Welche Fähigkeiten möchtest du verbessern?'
        ],
        writing: {
          prompt: 'Schreibe über deine Zukunftspläne und beruflichen Ziele.',
          model: 'In Zukunft möchte ich meine beruflichen Fähigkeiten verbessern. Ich plane, eine Weiterbildung zu machen. Besonders interessiere ich mich für Technologie. Mein Ziel ist es, in einem internationalen Unternehmen zu arbeiten.'
        },
        quiz: [
          {
            question: 'Ich versuche, Deutsch ___ lernen.',
            options: ['zu', 'an', 'mit'],
            answer: 0,
            explanation: 'The infinitive construction uses zu.'
          },
          {
            question: 'What does "die Weiterbildung" mean?',
            options: ['Holiday', 'Further education', 'Workplace'],
            answer: 1,
            explanation: 'Weiterbildung means further education.'
          },
          {
            question: 'What does "erreichen" mean?',
            options: ['To forget', 'To achieve', 'To leave'],
            answer: 1,
            explanation: 'Erreichen means to achieve or reach.'
          }
        ]
      }
    ]
  },

  {
    id: 5,
    title: 'Shopping, Food and Services',
    icon: '🛍️',
    lessons: [
      {
        title: 'Shopping and Customer Services',
        vocabulary: [
          ['das Geschäft', 'shop'],
          ['das Einkaufszentrum', 'shopping centre'],
          ['der Preis', 'price'],
          ['der Rabatt', 'discount'],
          ['die Rechnung', 'bill'],
          ['die Quittung', 'receipt'],
          ['umtauschen', 'to exchange'],
          ['zurückgeben', 'to return'],
          ['die Größe', 'size'],
          ['die Qualität', 'quality']
        ],
        grammar: {
          title: 'Adjective Endings',
          explanation: 'German adjectives change their endings depending on gender, case and whether an article is used.',
          rules: [
            'ein schöner Pullover — a beautiful sweater',
            'eine schöne Jacke — a beautiful jacket',
            'ein schönes Kleid — a beautiful dress',
            'der rote Mantel — the red coat',
            'die schwarze Hose — the black trousers'
          ],
          examples: [
            ['Ich suche einen günstigen Mantel.', 'I am looking for an inexpensive coat.'],
            ['Sie trägt eine blaue Jacke.', 'She is wearing a blue jacket.'],
            ['Das ist ein schönes Kleid.', 'That is a beautiful dress.']
          ]
        },
        dialogue: [
          ['Kunde', 'Entschuldigung, wie viel kostet diese Jacke?', 'Excuse me, how much does this jacket cost?'],
          ['Verkäufer', 'Sie kostet fünfzig Euro.', 'It costs fifty euros.'],
          ['Kunde', 'Gibt es einen Rabatt?', 'Is there a discount?'],
          ['Verkäufer', 'Ja, heute gibt es zehn Prozent Rabatt.', 'Yes, today there is a ten percent discount.'],
          ['Kunde', 'Kann ich sie anprobieren?', 'Can I try it on?'],
          ['Verkäufer', 'Natürlich. Die Umkleidekabine ist dort.', 'Of course. The changing room is over there.']
        ],
        reading: {
          title: 'Ein Einkaufstag',
          text: [
            'Am Samstag gehe ich gerne einkaufen.',
            'Ich besuche oft das Einkaufszentrum in meiner Stadt.',
            'Dort gibt es viele verschiedene Geschäfte.',
            'Ich vergleiche immer die Preise, bevor ich etwas kaufe.',
            'Manchmal finde ich gute Rabatte.',
            'Wenn etwas nicht passt, kann ich es umtauschen.'
          ],
          questions: [
            ['Wann geht die Person einkaufen?', 'Am Samstag.'],
            ['Was vergleicht die Person?', 'Die Preise.'],
            ['Was kann sie machen, wenn etwas nicht passt?', 'Es umtauschen.']
          ]
        },
        listening: {
          text: 'Diese Schuhe kosten normalerweise achtzig Euro. Heute gibt es einen Rabatt von zwanzig Prozent. Sie können mit Bargeld oder Karte bezahlen.',
          questions: [
            ['Wie viel kosten die Schuhe normalerweise?', ['Sechzig Euro.', 'Achtzig Euro.', 'Hundert Euro.'], 1],
            ['Wie hoch ist der Rabatt?', ['Zehn Prozent.', 'Fünfzehn Prozent.', 'Zwanzig Prozent.'], 2],
            ['Wie kann man bezahlen?', ['Nur mit Bargeld.', 'Mit Bargeld oder Karte.', 'Nur mit Karte.'], 1]
          ]
        },
        speaking: [
          'Wo kaufst du normalerweise Kleidung?',
          'Wie wichtig ist dir der Preis?',
          'Hast du schon einmal etwas umgetauscht?',
          'Bezahlst du lieber bar oder mit Karte?'
        ],
        writing: {
          prompt: 'Schreibe einen kurzen Dialog zwischen einem Kunden und einem Verkäufer.',
          model: 'Kunde: Guten Tag. Ich suche eine Jacke. Verkäufer: Welche Größe brauchen Sie? Kunde: Größe M, bitte. Verkäufer: Hier ist eine blaue Jacke. Kunde: Wie viel kostet sie? Verkäufer: Sie kostet vierzig Euro.'
        },
        quiz: [
          {
            question: 'What does "umtauschen" mean?',
            options: ['To exchange', 'To buy', 'To sell'],
            answer: 0,
            explanation: 'Umtauschen means to exchange.'
          },
          {
            question: 'Ich suche einen ___ Mantel.',
            options: ['günstig', 'günstigen', 'günstige'],
            answer: 1,
            explanation: 'The masculine accusative adjective ending here is -en.'
          },
          {
            question: 'What does "die Quittung" mean?',
            options: ['Receipt', 'Discount', 'Size'],
            answer: 0,
            explanation: 'Quittung means receipt.'
          }
        ]
      },
      {
        title: 'Food, Restaurants and Ordering',
        vocabulary: [
          ['die Speisekarte', 'menu'],
          ['die Bestellung', 'order'],
          ['das Gericht', 'dish'],
          ['die Vorspeise', 'starter'],
          ['die Hauptspeise', 'main course'],
          ['die Nachspeise', 'dessert'],
          ['die Rechnung', 'bill'],
          ['vegetarisch', 'vegetarian'],
          ['würzig', 'spicy'],
          ['empfehlen', 'to recommend']
        ],
        grammar: {
          title: 'Dative and Accusative Review',
          explanation: 'Some sentences contain both a direct object in the accusative and an indirect object in the dative.',
          rules: [
            'Ich gebe dem Kellner das Geld.',
            'Dem Kellner is dative.',
            'Das Geld is accusative.',
            'Ich kaufe meiner Mutter einen Kuchen.',
            'Meiner Mutter is dative.',
            'Einen Kuchen is accusative.'
          ],
          examples: [
            ['Der Kellner bringt mir die Speisekarte.', 'The waiter brings me the menu.'],
            ['Ich bestelle einen Kaffee.', 'I order a coffee.'],
            ['Sie gibt dem Kind einen Apfel.', 'She gives the child an apple.']
          ]
        },
        dialogue: [
          ['Kellner', 'Guten Abend. Haben Sie schon gewählt?', 'Good evening. Have you chosen already?'],
          ['Gast', 'Ja, ich hätte gern eine Suppe.', 'Yes, I would like a soup.'],
          ['Kellner', 'Und was möchten Sie als Hauptgericht?', 'And what would you like as a main course?'],
          ['Gast', 'Ich nehme das Hähnchen mit Reis.', 'I will take the chicken with rice.'],
          ['Kellner', 'Möchten Sie etwas trinken?', 'Would you like something to drink?'],
          ['Gast', 'Ein Glas Wasser, bitte.', 'A glass of water, please.']
        ],
        reading: {
          title: 'Im Restaurant',
          text: [
            'Am Freitagabend gehe ich gerne mit Freunden essen.',
            'Wir suchen oft ein neues Restaurant.',
            'Ich lese zuerst die Speisekarte.',
            'Normalerweise bestelle ich ein Hauptgericht und ein Getränk.',
            'Manchmal probiere ich auch eine Nachspeise.',
            'Nach dem Essen bitten wir um die Rechnung.'
          ],
          questions: [
            ['Wann geht die Person essen?', 'Am Freitagabend.'],
            ['Was liest die Person zuerst?', 'Die Speisekarte.'],
            ['Worum bitten sie nach dem Essen?', 'Um die Rechnung.']
          ]
        },
        listening: {
          text: 'Guten Abend. Heute empfehlen wir unser Fischgericht mit Kartoffeln. Als Vorspeise gibt es eine Gemüsesuppe. Unsere Nachspeise des Tages ist ein Schokoladenkuchen.',
          questions: [
            ['Was wird als Hauptgericht empfohlen?', ['Fisch mit Kartoffeln.', 'Hähnchen mit Reis.', 'Nudeln mit Käse.'], 0],
            ['Welche Vorspeise gibt es?', ['Salat.', 'Gemüsesuppe.', 'Brot.'], 1],
            ['Was ist die Nachspeise?', ['Eis.', 'Obstsalat.', 'Schokoladenkuchen.'], 2]
          ]
        },
        speaking: [
          'Was isst du gerne im Restaurant?',
          'Welches Gericht kannst du empfehlen?',
          'Wie bestellst du Essen auf Deutsch?',
          'Was ist dein Lieblingsessen?'
        ],
        writing: {
          prompt: 'Schreibe eine Restaurantbewertung. Beschreibe das Essen, den Service und die Atmosphäre.',
          model: 'Ich war gestern in einem neuen Restaurant. Das Essen war sehr lecker und der Service war freundlich. Besonders gut hat mir das Fischgericht gefallen. Die Preise waren angemessen. Ich kann dieses Restaurant empfehlen.'
        },
        quiz: [
          {
            question: 'What does "die Speisekarte" mean?',
            options: ['Menu', 'Bill', 'Kitchen'],
            answer: 0,
            explanation: 'Speisekarte means menu.'
          },
          {
            question: 'Ich bestelle ___ Kaffee.',
            options: ['einen', 'einem', 'ein'],
            answer: 0,
            explanation: 'Kaffee is masculine and is the accusative object.'
          },
          {
            question: 'What does "empfehlen" mean?',
            options: ['To order', 'To recommend', 'To pay'],
            answer: 1,
            explanation: 'Empfehlen means to recommend.'
          }
        ]
      }
    ]
  },

  {
    id: 6,
    title: 'Housing, Environment and Daily Responsibilities',
    icon: '🏡',
    lessons: [
      {
        title: 'Housing and Household Responsibilities',
        vocabulary: [
          ['die Wohnung', 'apartment'],
          ['das Gebäude', 'building'],
          ['der Vermieter', 'landlord'],
          ['die Miete', 'rent'],
          ['die Nebenkosten', 'additional costs'],
          ['der Haushalt', 'household'],
          ['die Reinigung', 'cleaning'],
          ['aufräumen', 'to tidy up'],
          ['die Heizung', 'heating'],
          ['der Umzug', 'move / relocation']
        ],
        grammar: {
          title: 'Two-Way Prepositions',
          explanation: 'Two-way prepositions can take either the dative or accusative case.',
          rules: [
            'in, an, auf, unter, über, vor, hinter, neben, zwischen',
            'Location: Die Lampe hängt über dem Tisch.',
            'Movement: Ich hänge die Lampe über den Tisch.',
            'Wo? usually takes dative.',
            'Wohin? usually takes accusative.'
          ],
          examples: [
            ['Das Buch liegt auf dem Tisch.', 'The book is lying on the table.'],
            ['Ich lege das Buch auf den Tisch.', 'I put the book onto the table.'],
            ['Der Stuhl steht neben dem Fenster.', 'The chair is next to the window.']
          ]
        },
        dialogue: [
          ['Mieter', 'Wie hoch ist die monatliche Miete?', 'How much is the monthly rent?'],
          ['Vermieter', 'Die Miete beträgt sechshundert Euro.', 'The rent is six hundred euros.'],
          ['Mieter', 'Sind die Nebenkosten inklusive?', 'Are additional costs included?'],
          ['Vermieter', 'Ja, die Heizung und das Wasser sind inklusive.', 'Yes, heating and water are included.'],
          ['Mieter', 'Wann kann ich die Wohnung besichtigen?', 'When can I view the apartment?'],
          ['Vermieter', 'Morgen Nachmittag.', 'Tomorrow afternoon.']
        ],
        reading: {
          title: 'Meine neue Wohnung',
          text: [
            'Letzten Monat bin ich in eine neue Wohnung gezogen.',
            'Die Wohnung hat zwei Schlafzimmer und ein großes Wohnzimmer.',
            'Die Küche ist modern und das Badezimmer ist sauber.',
            'Die Miete ist nicht besonders hoch.',
            'Ich muss mich noch um einige Möbel kümmern.',
            'Ich fühle mich in meiner neuen Wohnung sehr wohl.'
          ],
          questions: [
            ['Wann ist die Person umgezogen?', 'Letzten Monat.'],
            ['Wie viele Schlafzimmer hat die Wohnung?', 'Zwei.'],
            ['Worum muss sich die Person noch kümmern?', 'Um einige Möbel.']
          ]
        },
        listening: {
          text: 'Die Wohnung befindet sich im zweiten Stock. Sie hat drei Zimmer, eine Küche und ein Badezimmer. Die monatliche Miete beträgt siebenhundert Euro.',
          questions: [
            ['Wo befindet sich die Wohnung?', ['Im Erdgeschoss.', 'Im ersten Stock.', 'Im zweiten Stock.'], 2],
            ['Wie viele Zimmer hat sie?', ['Zwei.', 'Drei.', 'Vier.'], 1],
            ['Wie hoch ist die Miete?', ['Sechshundert Euro.', 'Siebenhundert Euro.', 'Achthundert Euro.'], 1]
          ]
        },
        speaking: [
          'Wie sieht deine Wohnung aus?',
          'Welche Aufgaben machst du zu Hause?',
          'Was ist dir bei einer Wohnung wichtig?',
          'Möchtest du in Zukunft umziehen?'
        ],
        writing: {
          prompt: 'Beschreibe deine Wohnung oder dein ideales Zuhause.',
          model: 'Meine Wohnung ist nicht sehr groß, aber gemütlich. Sie hat zwei Schlafzimmer, eine Küche und ein Wohnzimmer. Besonders gefällt mir das große Fenster. In Zukunft möchte ich vielleicht eine größere Wohnung finden.'
        },
        quiz: [
          {
            question: 'What does "die Miete" mean?',
            options: ['Rent', 'Furniture', 'Heating'],
            answer: 0,
            explanation: 'Miete means rent.'
          },
          {
            question: 'Das Buch liegt auf ___ Tisch.',
            options: ['den', 'dem', 'der'],
            answer: 1,
            explanation: 'A location uses the dative case.'
          },
          {
            question: 'What does "aufräumen" mean?',
            options: ['To move house', 'To tidy up', 'To rent'],
            answer: 1,
            explanation: 'Aufräumen means to tidy up.'
          }
        ]
      },
      {
        title: 'Environment and Daily Responsibilities',
        vocabulary: [
          ['die Umwelt', 'environment'],
          ['die Verschmutzung', 'pollution'],
          ['der Müll', 'rubbish'],
          ['die Mülltrennung', 'waste separation'],
          ['recyceln', 'to recycle'],
          ['die Energie', 'energy'],
          ['der Strom', 'electricity'],
          ['sparen', 'to save'],
          ['die Verantwortung', 'responsibility'],
          ['nachhaltig', 'sustainable']
        ],
        grammar: {
          title: 'Relative Clauses',
          explanation: 'Relative clauses give additional information about a person or thing. The relative pronoun agrees with the noun and the verb goes to the end.',
          rules: [
            'Der Mann, der hier wohnt, ist nett.',
            'Die Frau, die dort arbeitet, ist meine Lehrerin.',
            'Das Buch, das ich lese, ist interessant.',
            'Die Leute, die hier wohnen, sind freundlich.'
          ],
          examples: [
            ['Das ist der Mann, der mir geholfen hat.', 'That is the man who helped me.'],
            ['Ich kenne die Frau, die Deutsch unterrichtet.', 'I know the woman who teaches German.'],
            ['Das ist das Haus, das wir kaufen möchten.', 'That is the house that we want to buy.']
          ]
        },
        dialogue: [
          ['Anna', 'Was machst du für die Umwelt?', 'What do you do for the environment?'],
          ['Ben', 'Ich trenne meinen Müll und recycle Papier.', 'I separate my rubbish and recycle paper.'],
          ['Anna', 'Benutzt du öffentliche Verkehrsmittel?', 'Do you use public transport?'],
          ['Ben', 'Ja, ich fahre oft mit dem Bus.', 'Yes, I often travel by bus.'],
          ['Anna', 'Das ist eine gute Idee.', 'That is a good idea.'],
          ['Ben', 'Wir alle sollten Verantwortung übernehmen.', 'We should all take responsibility.']
        ],
        reading: {
          title: 'Umweltschutz im Alltag',
          text: [
            'Der Umweltschutz ist eine wichtige Aufgabe.',
            'Jeder Mensch kann etwas für die Umwelt tun.',
            'Man sollte Wasser und Energie sparen.',
            'Außerdem sollte man Müll richtig trennen.',
            'Viele Menschen benutzen öffentliche Verkehrsmittel.',
            'Kleine Veränderungen können einen großen Unterschied machen.'
          ],
          questions: [
            ['Was sollte man sparen?', 'Wasser und Energie.'],
            ['Was sollte man richtig trennen?', 'Den Müll.'],
            ['Was benutzen viele Menschen?', 'Öffentliche Verkehrsmittel.']
          ]
        },
        listening: {
          text: 'Unsere Schule organisiert am Samstag eine Aktion für die Umwelt. Wir sammeln Müll im Park und pflanzen neue Bäume. Alle Bewohner können mitmachen.',
          questions: [
            ['Wann findet die Aktion statt?', ['Am Freitag.', 'Am Samstag.', 'Am Sonntag.'], 1],
            ['Was sammeln die Teilnehmer?', ['Papier.', 'Kleidung.', 'Müll.'], 2],
            ['Was pflanzen sie?', ['Blumen.', 'Neue Bäume.', 'Gemüse.'], 1]
          ]
        },
        speaking: [
          'Was machst du für die Umwelt?',
          'Wie kannst du Energie sparen?',
          'Warum ist Recycling wichtig?',
          'Welche Umweltprobleme gibt es in deiner Stadt?'
        ],
        writing: {
          prompt: 'Schreibe einen kurzen Text darüber, wie man die Umwelt schützen kann.',
          model: 'Wir sollten alle die Umwelt schützen. Man kann Wasser und Strom sparen. Außerdem sollte man Müll trennen und recyceln. Es ist auch gut, öffentliche Verkehrsmittel zu benutzen. Jeder kleine Beitrag ist wichtig.'
        },
        quiz: [
          {
            question: 'What does "nachhaltig" mean?',
            options: ['Expensive', 'Sustainable', 'Dangerous'],
            answer: 1,
            explanation: 'Nachhaltig means sustainable.'
          },
          {
            question: 'In a relative clause, where does the verb go?',
            options: ['At the beginning', 'In second position', 'At the end'],
            answer: 2,
            explanation: 'The conjugated verb goes to the end.'
          },
          {
            question: 'What does "Mülltrennung" mean?',
            options: ['Waste separation', 'Energy saving', 'Public transport'],
            answer: 0,
            explanation: 'Mülltrennung means waste separation.'
          }
        ]
      }
    ]
  },

  {
    id: 7,
    title: 'Media, Technology and Communication',
    icon: '💻',
    lessons: [
      {
        title: 'Technology and Digital Life',
        vocabulary: [
          ['der Computer', 'computer'],
          ['das Gerät', 'device'],
          ['die Anwendung', 'application'],
          ['die Datei', 'file'],
          ['herunterladen', 'to download'],
          ['hochladen', 'to upload'],
          ['die Verbindung', 'connection'],
          ['das Passwort', 'password'],
          ['die Sicherheit', 'security'],
          ['die Webseite', 'website']
        ],
        grammar: {
          title: 'Indirect Questions',
          explanation: 'Indirect questions are more polite and are introduced by words such as ob, wann, wo and wie. The conjugated verb goes to the end.',
          rules: [
            'Ich weiß nicht, ob er kommt.',
            'Kannst du mir sagen, wann der Zug fährt?',
            'Ich möchte wissen, wo du wohnst.',
            'Weißt du, wie das funktioniert?'
          ],
          examples: [
            ['Ich weiß nicht, ob die Webseite funktioniert.', 'I do not know whether the website works.'],
            ['Kannst du mir sagen, wie das Gerät funktioniert?', 'Can you tell me how the device works?'],
            ['Ich möchte wissen, wann du online bist.', 'I would like to know when you are online.']
          ]
        },
        dialogue: [
          ['Mark', 'Funktioniert dein Computer wieder?', 'Is your computer working again?'],
          ['Julia', 'Ja, ich habe das Problem gelöst.', 'Yes, I solved the problem.'],
          ['Mark', 'Was war das Problem?', 'What was the problem?'],
          ['Julia', 'Die Internetverbindung war zu langsam.', 'The internet connection was too slow.'],
          ['Mark', 'Hast du den Router neu gestartet?', 'Did you restart the router?'],
          ['Julia', 'Ja, danach hat alles funktioniert.', 'Yes, afterwards everything worked.']
        ],
        reading: {
          title: 'Technologie im Alltag',
          text: [
            'Technologie spielt heute eine wichtige Rolle.',
            'Viele Menschen benutzen täglich Computer und Smartphones.',
            'Wir können Informationen schnell im Internet finden.',
            'Auch die Kommunikation ist einfacher geworden.',
            'Trotzdem muss man auf die Sicherheit seiner Daten achten.',
            'Ein sicheres Passwort ist besonders wichtig.'
          ],
          questions: [
            ['Was spielt heute eine wichtige Rolle?', 'Technologie.'],
            ['Wo finden wir schnell Informationen?', 'Im Internet.'],
            ['Worauf muss man achten?', 'Auf die Sicherheit der Daten.']
          ]
        },
        listening: {
          text: 'Bitte laden Sie die neue Anwendung herunter. Öffnen Sie danach die Datei und geben Sie Ihr Passwort ein. Wenn Sie Probleme haben, kontaktieren Sie unseren Kundenservice.',
          questions: [
            ['Was soll man herunterladen?', ['Eine Datei.', 'Eine Anwendung.', 'Ein Passwort.'], 1],
            ['Was soll man danach öffnen?', ['Die Datei.', 'Die Webseite.', 'Den Computer.'], 0],
            ['Wen soll man bei Problemen kontaktieren?', ['Den Lehrer.', 'Den Kundenservice.', 'Den Chef.'], 1]
          ]
        },
        speaking: [
          'Welche technischen Geräte benutzt du täglich?',
          'Wie oft benutzt du das Internet?',
          'Welche Anwendungen sind für dich wichtig?',
          'Wie schützt du deine persönlichen Daten?'
        ],
        writing: {
          prompt: 'Beschreibe, wie du Technologie in deinem Alltag benutzt.',
          model: 'Ich benutze jeden Tag mein Smartphone und meinen Computer. Ich kommuniziere mit Freunden und suche Informationen im Internet. Für meine Arbeit benutze ich verschiedene Anwendungen. Ich achte auch auf sichere Passwörter.'
        },
        quiz: [
          {
            question: 'What does "herunterladen" mean?',
            options: ['To upload', 'To download', 'To delete'],
            answer: 1,
            explanation: 'Herunterladen means to download.'
          },
          {
            question: 'Ich weiß nicht, ob er ___.',
            options: ['kommt', 'kommen', 'kommst'],
            answer: 0,
            explanation: 'Er kommt is the correct verb form.'
          },
          {
            question: 'What does "das Passwort" mean?',
            options: ['Password', 'Website', 'Connection'],
            answer: 0,
            explanation: 'Passwort means password.'
          }
        ]
      },
      {
        title: 'Social Media and Communication',
        vocabulary: [
          ['die sozialen Medien', 'social media'],
          ['die Nachricht', 'message'],
          ['die Unterhaltung', 'conversation'],
          ['teilen', 'to share'],
          ['veröffentlichen', 'to publish'],
          ['der Beitrag', 'post'],
          ['der Kommentar', 'comment'],
          ['die Privatsphäre', 'privacy'],
          ['die Meinung', 'opinion'],
          ['kommunizieren', 'to communicate']
        ],
        grammar: {
          title: 'Future Tense with werden',
          explanation: 'The future tense is formed with werden and an infinitive at the end of the sentence.',
          rules: [
            'Ich werde morgen lernen.',
            'Du wirst später anrufen.',
            'Er wird nach Deutschland reisen.',
            'Wir werden gemeinsam arbeiten.',
            'Sie werden das Projekt beenden.'
          ],
          examples: [
            ['Ich werde dir eine Nachricht schicken.', 'I will send you a message.'],
            ['Wir werden morgen telefonieren.', 'We will speak on the phone tomorrow.'],
            ['Sie wird einen neuen Beitrag veröffentlichen.', 'She will publish a new post.']
          ]
        },
        dialogue: [
          ['Lena', 'Benutzt du oft soziale Medien?', 'Do you often use social media?'],
          ['David', 'Ja, aber nicht den ganzen Tag.', 'Yes, but not all day.'],
          ['Lena', 'Was machst du dort?', 'What do you do there?'],
          ['David', 'Ich teile manchmal Fotos und Nachrichten.', 'I sometimes share photos and messages.'],
          ['Lena', 'Achtest du auf deine Privatsphäre?', 'Do you pay attention to your privacy?'],
          ['David', 'Ja, ich veröffentliche nicht alles.', 'Yes, I do not publish everything.']
        ],
        reading: {
          title: 'Soziale Medien',
          text: [
            'Soziale Medien sind für viele Menschen wichtig.',
            'Man kann dort Nachrichten und Fotos teilen.',
            'Viele Menschen kommunizieren täglich online.',
            'Allerdings sollte man vorsichtig mit persönlichen Informationen sein.',
            'Nicht jeder Beitrag muss öffentlich sein.',
            'Die Privatsphäre sollte immer geschützt werden.'
          ],
          questions: [
            ['Was kann man in sozialen Medien teilen?', 'Nachrichten und Fotos.'],
            ['Womit sollte man vorsichtig sein?', 'Mit persönlichen Informationen.'],
            ['Was sollte geschützt werden?', 'Die Privatsphäre.']
          ]
        },
        listening: {
          text: 'Morgen werde ich einen neuen Beitrag veröffentlichen. Ich werde auch einige Fotos teilen. Meine Freunde werden wahrscheinlich Kommentare schreiben.',
          questions: [
            ['Was wird die Person morgen veröffentlichen?', ['Einen neuen Beitrag.', 'Ein Video.', 'Eine Webseite.'], 0],
            ['Was wird sie teilen?', ['Musik.', 'Fotos.', 'Dokumente.'], 1],
            ['Was werden die Freunde schreiben?', ['Nachrichten.', 'E-Mails.', 'Kommentare.'], 2]
          ]
        },
        speaking: [
          'Welche sozialen Medien benutzt du?',
          'Was sind die Vorteile sozialer Medien?',
          'Welche Nachteile gibt es?',
          'Wie schützt du deine Privatsphäre online?'
        ],
        writing: {
          prompt: 'Schreibe deine Meinung über soziale Medien.',
          model: 'Soziale Medien haben viele Vorteile. Man kann mit Freunden kommunizieren und Informationen teilen. Allerdings gibt es auch Nachteile. Manche Menschen verbringen zu viel Zeit online. Deshalb sollte man soziale Medien bewusst benutzen.'
        },
        quiz: [
          {
            question: 'What does "die Privatsphäre" mean?',
            options: ['Privacy', 'Conversation', 'Comment'],
            answer: 0,
            explanation: 'Privatsphäre means privacy.'
          },
          {
            question: 'Ich ___ morgen Deutsch lernen.',
            options: ['werde', 'wirst', 'wird'],
            answer: 0,
            explanation: 'Ich uses werde.'
          },
          {
            question: 'Where does the infinitive go in the future tense?',
            options: ['At the beginning', 'At the end', 'In second position'],
            answer: 1,
            explanation: 'The infinitive goes to the end.'
          }
        ]
      }
    ]
  },

  {
    id: 8,
    title: 'Past Experiences, Opinions and Social Life',
    icon: '🗣️',
    lessons: [
      {
        title: 'Sharing Opinions and Experiences',
        vocabulary: [
          ['die Meinung', 'opinion'],
          ['die Erfahrung', 'experience'],
          ['zustimmen', 'to agree'],
          ['widersprechen', 'to disagree'],
          ['die Diskussion', 'discussion'],
          ['überzeugen', 'to convince'],
          ['wahrscheinlich', 'probably'],
          ['vielleicht', 'perhaps'],
          ['meiner Meinung nach', 'in my opinion'],
          ['der Grund', 'reason']
        ],
        grammar: {
          title: 'Subordinate Clauses with obwohl',
          explanation: 'Obwohl means although. It introduces a subordinate clause and sends the conjugated verb to the end.',
          rules: [
            'Obwohl ich müde bin, lerne ich Deutsch.',
            'Ich gehe spazieren, obwohl es regnet.',
            'Obwohl er wenig Zeit hat, hilft er mir.',
            'Obwohl das Essen teuer ist, schmeckt es gut.'
          ],
          examples: [
            ['Obwohl ich krank bin, gehe ich zum Arzt.', 'Although I am sick, I go to the doctor.'],
            ['Ich lerne Deutsch, obwohl es manchmal schwierig ist.', 'I learn German although it is sometimes difficult.'],
            ['Obwohl sie müde ist, arbeitet sie weiter.', 'Although she is tired, she continues working.']
          ]
        },
        dialogue: [
          ['Anna', 'Was hältst du von Online-Unterricht?', 'What do you think about online lessons?'],
          ['Ben', 'Meiner Meinung nach ist er sehr praktisch.', 'In my opinion, it is very practical.'],
          ['Anna', 'Warum denkst du das?', 'Why do you think that?'],
          ['Ben', 'Weil man von überall lernen kann.', 'Because you can learn from anywhere.'],
          ['Anna', 'Da stimme ich dir zu.', 'I agree with you.'],
          ['Ben', 'Allerdings braucht man eine gute Internetverbindung.', 'However, you need a good internet connection.']
        ],
        reading: {
          title: 'Meine Meinung zum Online-Lernen',
          text: [
            'Online-Lernen ist heute sehr beliebt.',
            'Meiner Meinung nach bietet es viele Vorteile.',
            'Man kann von zu Hause aus lernen.',
            'Außerdem kann man seine Lernzeit flexibel planen.',
            'Allerdings braucht man viel Selbstdisziplin.',
            'Regelmäßiges Üben ist wichtig, wenn man Fortschritte machen möchte.'
          ],
          questions: [
            ['Was bietet Online-Lernen?', 'Viele Vorteile.'],
            ['Wo kann man lernen?', 'Von zu Hause aus.'],
            ['Was braucht man für Online-Lernen?', 'Viel Selbstdisziplin.']
          ]
        },
        listening: {
          text: 'Ich finde das Leben in einer großen Stadt interessant. Es gibt viele Arbeitsmöglichkeiten und Freizeitangebote. Obwohl die Mieten oft teuer sind, möchte ich gerne in einer Großstadt leben.',
          questions: [
            ['Wie findet die Person das Leben in einer großen Stadt?', ['Langweilig.', 'Interessant.', 'Schwierig.'], 1],
            ['Was gibt es in der Stadt?', ['Viele Arbeitsmöglichkeiten.', 'Keine Geschäfte.', 'Wenige Verkehrsmittel.'], 0],
            ['Warum ist das Leben dort manchmal schwierig?', ['Wegen des Wetters.', 'Wegen der teuren Mieten.', 'Wegen der Schulen.'], 1]
          ]
        },
        speaking: [
          'Was hältst du vom Online-Lernen?',
          'Was ist deine Meinung zum Leben in einer Großstadt?',
          'Welche Erfahrungen haben dich verändert?',
          'Womit bist du besonders zufrieden?'
        ],
        writing: {
          prompt: 'Schreibe deine Meinung zu einem Thema deiner Wahl. Begründe deine Meinung.',
          model: 'Meiner Meinung nach ist Bildung sehr wichtig. Obwohl Lernen manchmal schwierig ist, sollte jeder Mensch neue Dinge lernen. Bildung bietet bessere Möglichkeiten im Leben. Deshalb versuche ich, jeden Tag etwas Neues zu lernen.'
        },
        quiz: [
          {
            question: 'What does "meiner Meinung nach" mean?',
            options: ['In my opinion', 'In my experience', 'In my future'],
            answer: 0,
            explanation: 'Meiner Meinung nach means in my opinion.'
          },
          {
            question: 'Obwohl ich müde ___, lerne ich.',
            options: ['bin', 'ist', 'bist'],
            answer: 0,
            explanation: 'Ich uses bin.'
          },
          {
            question: 'Where does the verb go after obwohl?',
            options: ['At the beginning', 'In second position', 'At the end'],
            answer: 2,
            explanation: 'The conjugated verb goes to the end.'
          }
        ]
      },
      {
        title: 'Social Life and Making Plans',
        vocabulary: [
          ['die Einladung', 'invitation'],
          ['die Feier', 'celebration'],
          ['das Treffen', 'meeting'],
          ['die Veranstaltung', 'event'],
          ['teilnehmen', 'to participate'],
          ['absagen', 'to cancel'],
          ['verschieben', 'to postpone'],
          ['sich verabreden', 'to arrange to meet'],
          ['die Gelegenheit', 'opportunity'],
          ['gemeinsam', 'together']
        ],
        grammar: {
          title: 'Mixed Grammar Review',
          explanation: 'This lesson reviews important A2 structures, including Perfekt, subordinate clauses, modal verbs and prepositions.',
          rules: [
            'Ich habe gestern meine Freunde getroffen.',
            'Ich bleibe zu Hause, weil ich krank bin.',
            'Wenn ich Zeit habe, besuche ich dich.',
            'Ich muss heute arbeiten.',
            'Ich gehe in den Supermarkt.',
            'Das Buch liegt auf dem Tisch.'
          ],
          examples: [
            ['Wir haben gemeinsam gefeiert.', 'We celebrated together.'],
            ['Ich kann leider nicht kommen, weil ich arbeiten muss.', 'Unfortunately, I cannot come because I have to work.'],
            ['Wenn du möchtest, können wir uns morgen treffen.', 'If you like, we can meet tomorrow.']
          ]
        },
        dialogue: [
          ['Maria', 'Möchtest du am Samstag zu meiner Feier kommen?', 'Would you like to come to my celebration on Saturday?'],
          ['Ali', 'Sehr gerne! Wann beginnt die Feier?', 'Very gladly! When does the celebration begin?'],
          ['Maria', 'Um sieben Uhr abends.', 'At seven in the evening.'],
          ['Ali', 'Soll ich etwas mitbringen?', 'Should I bring something?'],
          ['Maria', 'Du kannst gerne etwas zu trinken mitbringen.', 'You can bring something to drink.'],
          ['Ali', 'Super! Ich freue mich darauf.', 'Great! I am looking forward to it.']
        ],
        reading: {
          title: 'Ein Treffen mit Freunden',
          text: [
            'Am Wochenende treffe ich mich gerne mit Freunden.',
            'Letzten Samstag haben wir gemeinsam gefeiert.',
            'Wir haben Musik gehört und viel gesprochen.',
            'Ein Freund hat leckeres Essen mitgebracht.',
            'Obwohl es spät geworden ist, hatten wir viel Spaß.',
            'Ich freue mich schon auf unser nächstes Treffen.'
          ],
          questions: [
            ['Wann trifft sich die Person mit Freunden?', 'Am Wochenende.'],
            ['Was haben sie gemeinsam gemacht?', 'Musik gehört und gesprochen.'],
            ['Was hat ein Freund mitgebracht?', 'Leckeres Essen.']
          ]
        },
        listening: {
          text: 'Hallo Lisa, ich kann morgen leider nicht zu unserem Treffen kommen. Ich muss länger arbeiten. Können wir unser Treffen auf Freitag verschieben? Bitte gib mir Bescheid.',
          questions: [
            ['Warum kann die Person nicht kommen?', ['Sie ist krank.', 'Sie muss länger arbeiten.', 'Sie verreist.'], 1],
            ['Auf welchen Tag möchte sie das Treffen verschieben?', ['Donnerstag.', 'Freitag.', 'Samstag.'], 1],
            ['Was soll Lisa machen?', ['Bescheid geben.', 'Anrufen.', 'Eine Einladung schreiben.'], 0]
          ]
        },
        speaking: [
          'Wie verbringst du deine Freizeit?',
          'Wie verabredest du dich mit Freunden?',
          'Welche Veranstaltungen besuchst du gerne?',
          'Wie reagierst du, wenn jemand eine Einladung absagt?'
        ],
        writing: {
          prompt: 'Schreibe eine Einladung an einen Freund oder eine Freundin.',
          model: 'Hallo! Ich möchte dich am Samstag zu meiner Geburtstagsfeier einladen. Die Feier beginnt um 18 Uhr bei mir zu Hause. Wir werden zusammen essen, Musik hören und Spaß haben. Ich hoffe, du kannst kommen. Viele Grüße!'
        },
        quiz: [
          {
            question: 'What does "die Einladung" mean?',
            options: ['Invitation', 'Celebration', 'Meeting'],
            answer: 0,
            explanation: 'Einladung means invitation.'
          },
          {
            question: 'What does "verschieben" mean?',
            options: ['To participate', 'To postpone', 'To invite'],
            answer: 1,
            explanation: 'Verschieben means to postpone.'
          },
          {
            question: 'Ich freue mich ___ unser Treffen.',
            options: ['auf', 'mit', 'bei'],
            answer: 0,
            explanation: 'Sich freuen auf is used for something expected in the future.'
          }
        ]
      }
    ]
  }
];

/* =========================================================
   STORAGE
========================================================= */

const A2_STORAGE = {
  completed: 'deutschbridge-a2-completed',
  sections: 'deutschbridge-a2-sections',
  writing: 'deutschbridge-a2-writing'
};

function readStorage(key, fallback) {
  try {
    if (typeof window === 'undefined') return fallback;

    const value = window.localStorage.getItem(key);

    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error('A2 storage read error:', error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    if (typeof window === 'undefined') return;

    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('A2 storage write error:', error);
  }
}

/* =========================================================
   GERMAN AUDIO
========================================================= */

function A2AudioButton({ text, speed = 0.85, label = 'Listen' }) {
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const available =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    setSupported(available);
  }, []);

  const speak = () => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      setSupported(false);
      return;
    }

    if (!text) return;

    try {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.lang = 'de-DE';
      utterance.rate = speed;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();

      const germanVoice =
        voices.find(voice => voice.lang.toLowerCase() === 'de-de') ||
        voices.find(voice => voice.lang.toLowerCase().startsWith('de'));

      if (germanVoice) {
        utterance.voice = germanVoice;
      }

      utterance.onstart = () => setPlaying(true);
      utterance.onend = () => setPlaying(false);
      utterance.onerror = () => setPlaying(false);

      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('German audio error:', error);
      setPlaying(false);
    }
  };

  if (!supported) {
    return (
      <span style={styles.audioUnavailable}>
        Audio unavailable
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={speak}
      style={styles.audioButton}
      aria-label={`Play German audio: ${text}`}
      title="Listen to German pronunciation"
    >
      {playing ? '🔊 Playing...' : `🔊 ${label}`}
    </button>
  );
}

function GermanText({ children, speed = 0.85 }) {
  return (
    <span style={styles.germanText}>
      <span>{children}</span>
      <A2AudioButton text={children} speed={speed} />
    </span>
  );
}

/* =========================================================
   PROGRESS BAR
========================================================= */

function ProgressBar({ value }) {
  return (
    <div style={styles.progressBackground}>
      <div
        style={{
          ...styles.progressFill,
          width: `${Math.min(100, Math.max(0, value))}%`
        }}
      />
    </div>
  );
}

/* =========================================================
   MAIN COURSE COMPONENT
========================================================= */

export default function A2Course() {
  const [view, setView] = useState('overview');
  const [sectionIndex, setSectionIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [tab, setTab] = useState('vocabulary');

  const [completedLessons, setCompletedLessons] = useState(
    () => readStorage(A2_STORAGE.completed, [])
  );

  const [completedSections, setCompletedSections] = useState(
    () => readStorage(A2_STORAGE.sections, [])
  );

  const [writingAnswers, setWritingAnswers] = useState(
    () => readStorage(A2_STORAGE.writing, {})
  );

  const [quizAnswers, setQuizAnswers] = useState({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [showAssessmentResults, setShowAssessmentResults] = useState(false);

  const [listeningAnswers, setListeningAnswers] = useState({});
  const [showListeningResults, setShowListeningResults] = useState(false);

  const [audioSpeed, setAudioSpeed] = useState(0.85);

  const section = A2_SECTIONS[sectionIndex];
  const lesson = section?.lessons[lessonIndex];

  const totalLessons = A2_SECTIONS.reduce(
    (total, item) => total + item.lessons.length,
    0
  );

  const progress = Math.round(
    (completedLessons.length / totalLessons) * 100
  );

  useEffect(() => {
    writeStorage(A2_STORAGE.completed, completedLessons);
  }, [completedLessons]);

  useEffect(() => {
    writeStorage(A2_STORAGE.sections, completedSections);
  }, [completedSections]);

  useEffect(() => {
    writeStorage(A2_STORAGE.writing, writingAnswers);
  }, [writingAnswers]);

  useEffect(() => {
    return () => {
      if (
        typeof window !== 'undefined' &&
        'speechSynthesis' in window
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const lessonKey = `${section?.id}-${lessonIndex}`;

  const isLessonCompleted = key => completedLessons.includes(key);

  const markLessonComplete = key => {
    setCompletedLessons(previous =>
      previous.includes(key) ? previous : [...previous, key]
    );
  };

  const updateWriting = value => {
    setWritingAnswers(previous => ({
      ...previous,
      [lessonKey]: value
    }));
  };

  const openLesson = (sIndex, lIndex) => {
    setSectionIndex(sIndex);
    setLessonIndex(lIndex);
    setTab('vocabulary');
    setQuizAnswers({});
    setShowQuizResults(false);
    setListeningAnswers({});
    setShowListeningResults(false);
    setView('lesson');
  };

  const openSection = index => {
    setSectionIndex(index);
    setView('section');
  };

  const goToNextLesson = () => {
    markLessonComplete(lessonKey);

    if (lessonIndex < section.lessons.length - 1) {
      openLesson(sectionIndex, lessonIndex + 1);
      return;
    }

    setView('section');
  };

  const goToPreviousLesson = () => {
    if (lessonIndex > 0) {
      openLesson(sectionIndex, lessonIndex - 1);
    } else {
      setView('section');
    }
  };

  const calculateQuizScore = () => {
    return lesson.quiz.reduce((score, question, index) => {
      return score + (
        quizAnswers[index] === question.answer ? 1 : 0
      );
    }, 0);
  };

  const calculateListeningScore = () => {
    return lesson.listening.questions.reduce((score, question, index) => {
      return score + (
        listeningAnswers[index] === question[2] ? 1 : 0
      );
    }, 0);
  };

  const assessmentQuestions = section
    ? section.lessons.flatMap((item, lessonNumber) =>
        item.quiz.map((question, questionNumber) => ({
          ...question,
          id: `${lessonNumber}-${questionNumber}`
        }))
      )
    : [];

  const calculateAssessmentScore = () => {
    return assessmentQuestions.reduce((score, question) => {
      return score + (
        assessmentAnswers[question.id] === question.answer ? 1 : 0
      );
    }, 0);
  };

  const finishAssessment = () => {
    const score = calculateAssessmentScore();
    const percentage = Math.round(
      (score / assessmentQuestions.length) * 100
    );

    if (percentage >= 70) {
      setCompletedSections(previous =>
        previous.includes(section.id)
          ? previous
          : [...previous, section.id]
      );

      setCompletedLessons(previous => {
        const updated = [...previous];

        section.lessons.forEach((_, index) => {
          const key = `${section.id}-${index}`;

          if (!updated.includes(key)) {
            updated.push(key);
          }
        });

        return updated;
      });
    }

    setShowAssessmentResults(true);
  };

  /* =======================================================
     OVERVIEW
  ======================================================= */

  const renderOverview = () => (
    <div style={styles.page}>
      <div style={styles.hero}>
        <div style={{ fontSize: '42px' }}>🇩🇪</div>

        <h1 style={styles.heroTitle}>DeutschBridge A2</h1>

        <p style={styles.heroText}>
          Elementary German — Build confidence in everyday communication.
        </p>

        <div style={styles.progressCard}>
          <div style={styles.flexBetween}>
            <strong>Your A2 Progress</strong>
            <strong>{progress}%</strong>
          </div>

          <ProgressBar value={progress} />

          <small>
            {completedLessons.length} of {totalLessons} lessons completed
          </small>
        </div>
      </div>

      <div style={styles.card}>
        <h3>🎧 Audio Settings</h3>

        <label>
          German pronunciation speed:{' '}
          <select
            value={audioSpeed}
            onChange={event => setAudioSpeed(Number(event.target.value))}
            style={styles.select}
          >
            <option value="0.65">Slow</option>
            <option value="0.85">Normal</option>
            <option value="1">Natural</option>
            <option value="1.15">Fast</option>
          </select>
        </label>
      </div>

      <h2 style={styles.sectionHeading}>A2 Learning Sections</h2>

      <div style={styles.sectionGrid}>
        {A2_SECTIONS.map((item, index) => {
          const sectionLessons = item.lessons.length;

          const completed = item.lessons.filter(
            (_, lessonNumber) =>
              completedLessons.includes(`${item.id}-${lessonNumber}`)
          ).length;

          const percentage = Math.round(
            (completed / sectionLessons) * 100
          );

          return (
            <div key={item.id} style={styles.sectionCard}>
              <div style={{ fontSize: '32px' }}>{item.icon}</div>

              <h3>
                Section {item.id}: {item.title}
              </h3>

              <ProgressBar value={percentage} />

              <small>
                {completed}/{sectionLessons} lessons completed
              </small>

              {completedSections.includes(item.id) && (
                <p style={styles.successText}>✓ Assessment passed</p>
              )}

              <button
                type="button"
                style={styles.primaryButton}
                onClick={() => openSection(index)}
              >
                Open Section
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  /* =======================================================
     SECTION OVERVIEW
  ======================================================= */

  const renderSection = () => (
    <div style={styles.page}>
      <button
        type="button"
        style={styles.backButton}
        onClick={() => setView('overview')}
      >
        ← Back to A2 Overview
      </button>

      <div style={styles.card}>
        <h1>
          {section.icon} Section {section.id}
        </h1>

        <h2>{section.title}</h2>

        <p>
          Complete both lessons and take the section assessment.
        </p>

        {section.lessons.map((item, index) => {
          const key = `${section.id}-${index}`;
          const completed = isLessonCompleted(key);

          return (
            <div key={key} style={styles.lessonCard}>
              <div>
                <h3>
                  Lesson {index + 1}: {item.title}
                </h3>

                <span style={completed ? styles.successText : styles.muted}>
                  {completed ? '✓ Completed' : 'Not completed'}
                </span>
              </div>

              <button
                type="button"
                style={styles.primaryButton}
                onClick={() => openLesson(sectionIndex, index)}
              >
                {completed ? 'Review Lesson' : 'Start Lesson'}
              </button>
            </div>
          );
        })}

        <button
          type="button"
          style={styles.assessmentButton}
          onClick={() => {
            setAssessmentAnswers({});
            setShowAssessmentResults(false);
            setView('assessment');
          }}
        >
          📝 Start Section Assessment
        </button>
      </div>
    </div>
  );

  /* =======================================================
     LESSON TABS
  ======================================================= */

  const tabs = [
    ['vocabulary', '📚 Vocabulary'],
    ['grammar', '📖 Grammar'],
    ['dialogue', '💬 Dialogue'],
    ['reading', '📕 Reading'],
    ['listening', '🎧 Listening'],
    ['speaking', '🗣️ Speaking'],
    ['writing', '✍️ Writing'],
    ['quiz', '📝 Quiz']
  ];

  const renderVocabulary = () => (
    <div style={styles.card}>
      <h2>📚 Vocabulary</h2>

      <p>Learn these words and listen to their German pronunciation.</p>

      {lesson.vocabulary.map(([word, meaning], index) => (
        <div key={index} style={styles.vocabularyRow}>
          <div>
            <strong>
              <GermanText speed={audioSpeed}>{word}</GermanText>
            </strong>

            <div style={styles.translation}>{meaning}</div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderGrammar = () => (
    <div style={styles.card}>
      <h2>📖 {lesson.grammar.title}</h2>

      <p>{lesson.grammar.explanation}</p>

      <h3>Grammar Rules</h3>

      {lesson.grammar.rules.map((rule, index) => {
        const parts = rule.split('—');

        return (
          <div key={index} style={styles.grammarRule}>
            <GermanText speed={audioSpeed}>
              {parts[0].trim()}
            </GermanText>

            {parts[1] && (
              <span style={styles.translation}>
                {parts[1].trim()}
              </span>
            )}
          </div>
        );
      })}

      <h3>Examples</h3>

      {lesson.grammar.examples.map(([german, english], index) => (
        <div key={index} style={styles.exampleCard}>
          <GermanText speed={audioSpeed}>{german}</GermanText>
          <div style={styles.translation}>{english}</div>
        </div>
      ))}
    </div>
  );

  const renderDialogue = () => (
    <div style={styles.card}>
      <h2>💬 Dialogue Practice</h2>

      {lesson.dialogue.map(([speaker, german, english], index) => (
        <div key={index} style={styles.dialogueRow}>
          <strong>{speaker}</strong>

          <div>
            <GermanText speed={audioSpeed}>{german}</GermanText>
            <div style={styles.translation}>{english}</div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderReading = () => (
    <div style={styles.card}>
      <h2>📕 {lesson.reading.title}</h2>

      <div style={styles.readingBox}>
        {lesson.reading.text.map((sentence, index) => (
          <p key={index}>
            <GermanText speed={audioSpeed}>{sentence}</GermanText>
          </p>
        ))}
      </div>

      <h3>Reading Comprehension</h3>

      {lesson.reading.questions.map(([question, answer], index) => (
        <div key={index} style={styles.questionCard}>
          <strong>
            <GermanText speed={audioSpeed}>{question}</GermanText>
          </strong>

          <p style={styles.translation}>
            Answer: {answer}
          </p>
        </div>
      ))}
    </div>
  );

  const renderListening = () => (
    <div style={styles.card}>
      <h2>🎧 Listening Practice</h2>

      <p>Listen carefully to the German passage.</p>

      <div style={styles.readingBox}>
        <GermanText speed={audioSpeed}>
          {lesson.listening.text}
        </GermanText>

        <div style={styles.audioControls}>
          <A2AudioButton
            text={lesson.listening.text}
            speed={0.85}
            label="Normal Speed"
          />

          <A2AudioButton
            text={lesson.listening.text}
            speed={0.65}
            label="Slow Speed"
          />
        </div>
      </div>

      <h3>Listening Questions</h3>

      {lesson.listening.questions.map((item, index) => {
        const [question, options, answer] = item;

        return (
          <div key={index} style={styles.questionCard}>
            <strong>
              {index + 1}. <GermanText speed={audioSpeed}>{question}</GermanText>
            </strong>

            {options.map((option, optionIndex) => (
              <label key={optionIndex} style={styles.option}>
                <input
                  type="radio"
                  name={`listening-${index}`}
                  checked={listeningAnswers[index] === optionIndex}
                  onChange={() => {
                    setListeningAnswers(previous => ({
                      ...previous,
                      [index]: optionIndex
                    }));

                    setShowListeningResults(false);
                  }}
                />

                {option}
              </label>
            ))}

            {showListeningResults && (
              <p style={
                listeningAnswers[index] === answer
                  ? styles.successText
                  : styles.errorText
              }>
                {listeningAnswers[index] === answer
                  ? '✓ Correct!'
                  : `✗ Correct answer: ${options[answer]}`}
              </p>
            )}
          </div>
        );
      })}

      <button
        type="button"
        style={styles.primaryButton}
        onClick={() => setShowListeningResults(true)}
      >
        Check Listening Answers
      </button>

      {showListeningResults && (
        <h3>
          Listening Score: {calculateListeningScore()} / {lesson.listening.questions.length}
        </h3>
      )}
    </div>
  );

  const renderSpeaking = () => (
    <div style={styles.card}>
      <h2>🗣️ Speaking Practice</h2>

      <p>Listen to each question and answer aloud in German.</p>

      {lesson.speaking.map((prompt, index) => (
        <div key={index} style={styles.questionCard}>
          <strong>Question {index + 1}</strong>

          <p>
            <GermanText speed={audioSpeed}>{prompt}</GermanText>
          </p>

          <textarea
            placeholder="Write your spoken answer here if you want to practise..."
            style={styles.textarea}
            rows={3}
          />
        </div>
      ))}
    </div>
  );

  const renderWriting = () => (
    <div style={styles.card}>
      <h2>✍️ Writing Practice</h2>

      <div style={styles.readingBox}>
        <strong>Your writing task:</strong>

        <p>
          <GermanText speed={audioSpeed}>
            {lesson.writing.prompt}
          </GermanText>
        </p>
      </div>

      <textarea
        value={writingAnswers[lessonKey] || ''}
        onChange={event => updateWriting(event.target.value)}
        placeholder="Write your German answer here..."
        rows={10}
        style={styles.textarea}
      />

      <p style={styles.successText}>
        ✓ Your writing is saved automatically.
      </p>

      <h3>Example Answer</h3>

      <div style={styles.exampleCard}>
        <GermanText speed={audioSpeed}>
          {lesson.writing.model}
        </GermanText>

        <div style={styles.audioControls}>
          <A2AudioButton
            text={lesson.writing.model}
            speed={0.85}
            label="Normal Speed"
          />

          <A2AudioButton
            text={lesson.writing.model}
            speed={0.65}
            label="Slow Speed"
          />
        </div>
      </div>
    </div>
  );

  const renderQuiz = () => (
    <div style={styles.card}>
      <h2>📝 Lesson Quiz</h2>

      <p>Choose the correct answer for each question.</p>

      {lesson.quiz.map((question, index) => (
        <div key={index} style={styles.questionCard}>
          <strong>
            {index + 1}. {question.question}
          </strong>

          {question.options.map((option, optionIndex) => (
            <label key={optionIndex} style={styles.option}>
              <input
                type="radio"
                name={`quiz-${index}`}
                checked={quizAnswers[index] === optionIndex}
                onChange={() => {
                  setQuizAnswers(previous => ({
                    ...previous,
                    [index]: optionIndex
                  }));

                  setShowQuizResults(false);
                }}
              />

              {option}
            </label>
          ))}

          {showQuizResults && (
            <div>
              <p style={
                quizAnswers[index] === question.answer
                  ? styles.successText
                  : styles.errorText
              }>
                {quizAnswers[index] === question.answer
                  ? '✓ Correct!'
                  : `✗ Correct answer: ${question.options[question.answer]}`}
              </p>

              <small>{question.explanation}</small>
            </div>
          )}
        </div>
      ))}

      <button
        type="button"
        style={styles.primaryButton}
        onClick={() => setShowQuizResults(true)}
        disabled={Object.keys(quizAnswers).length !== lesson.quiz.length}
      >
        Check My Answers
      </button>

      {showQuizResults && (
        <div style={styles.resultCard}>
          <h3>
            Your Score: {calculateQuizScore()} / {lesson.quiz.length}
          </h3>

          <p>
            {Math.round(
              (calculateQuizScore() / lesson.quiz.length) * 100
            ) >= 70
              ? 'Excellent work! You have passed this lesson quiz.'
              : 'Keep practising. Review the lesson and try again.'}
          </p>
        </div>
      )}
    </div>
  );

  const renderLessonContent = () => {
    switch (tab) {
      case 'vocabulary':
        return renderVocabulary();

      case 'grammar':
        return renderGrammar();

      case 'dialogue':
        return renderDialogue();

      case 'reading':
        return renderReading();

      case 'listening':
        return renderListening();

      case 'speaking':
        return renderSpeaking();

      case 'writing':
        return renderWriting();

      case 'quiz':
        return renderQuiz();

      default:
        return renderVocabulary();
    }
  };

  /* =======================================================
     LESSON VIEW
  ======================================================= */

  const renderLesson = () => (
    <div style={styles.page}>
      <button
        type="button"
        style={styles.backButton}
        onClick={() => setView('section')}
      >
        ← Back to Section
      </button>

      <div style={styles.card}>
        <p style={styles.muted}>
          Section {section.id} — Lesson {lessonIndex + 1}
        </p>

        <h1>{lesson.title}</h1>

        <div style={styles.tabContainer}>
          {tabs.map(([value, label]) => (
            <button
              type="button"
              key={value}
              onClick={() => setTab(value)}
              style={{
                ...styles.tabButton,
                ...(tab === value ? styles.activeTab : {})
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {renderLessonContent()}

      <div style={styles.navigationRow}>
        <button
          type="button"
          style={styles.secondaryButton}
          onClick={goToPreviousLesson}
        >
          ← Previous
        </button>

        <button
          type="button"
          style={styles.primaryButton}
          onClick={goToNextLesson}
        >
          {lessonIndex === section.lessons.length - 1
            ? 'Finish Lessons'
            : 'Complete & Next →'}
        </button>
      </div>
    </div>
  );

  /* =======================================================
     SECTION ASSESSMENT
  ======================================================= */

  const renderAssessment = () => {
    const score = calculateAssessmentScore();

    const percentage = Math.round(
      (score / assessmentQuestions.length) * 100
    );

    return (
      <div style={styles.page}>
        <button
          type="button"
          style={styles.backButton}
          onClick={() => setView('section')}
        >
          ← Back to Section
        </button>

        <div style={styles.card}>
          <h1>📝 Section {section.id} Assessment</h1>

          <p>{section.title}</p>

          <p>
            Answer all questions. You need at least 70% to pass.
          </p>

          {assessmentQuestions.map((question, index) => (
            <div key={question.id} style={styles.questionCard}>
              <strong>
                {index + 1}. {question.question}
              </strong>

              {question.options.map((option, optionIndex) => (
                <label key={optionIndex} style={styles.option}>
                  <input
                    type="radio"
                    name={`assessment-${question.id}`}
                    checked={assessmentAnswers[question.id] === optionIndex}
                    onChange={() => {
                      setAssessmentAnswers(previous => ({
                        ...previous,
                        [question.id]: optionIndex
                      }));

                      setShowAssessmentResults(false);
                    }}
                  />

                  {option}
                </label>
              ))}

              {showAssessmentResults && (
                <p style={
                  assessmentAnswers[question.id] === question.answer
                    ? styles.successText
                    : styles.errorText
                }>
                  {assessmentAnswers[question.id] === question.answer
                    ? '✓ Correct'
                    : `✗ Correct answer: ${question.options[question.answer]}`}
                </p>
              )}
            </div>
          ))}

          {!showAssessmentResults && (
            <button
              type="button"
              style={styles.assessmentButton}
              disabled={
                Object.keys(assessmentAnswers).length !== assessmentQuestions.length
              }
              onClick={finishAssessment}
            >
              Submit Assessment
            </button>
          )}

          {showAssessmentResults && (
            <div style={styles.resultCard}>
              <h2>Your Result</h2>

              <h1>{percentage}%</h1>

              <p>
                {score} out of {assessmentQuestions.length} correct answers.
              </p>

              {percentage >= 70 ? (
                <p style={styles.successText}>
                  🎉 Congratulations! You passed this section.
                </p>
              ) : (
                <p style={styles.errorText}>
                  You need 70% to pass. Review your lessons and try again.
                </p>
              )}

              <button
                type="button"
                style={styles.primaryButton}
                onClick={() => setView('section')}
              >
                Return to Section
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  /* =======================================================
     MAIN RENDER
  ======================================================= */

  return (
    <div style={styles.course}>
      {view === 'overview' && renderOverview()}
      {view === 'section' && renderSection()}
      {view === 'lesson' && renderLesson()}
      {view === 'assessment' && renderAssessment()}
    </div>
  );
}

/* =========================================================
   COMPONENT STYLES
========================================================= */

const styles = {
  course: {
    width: '100%',
    color: '#102a43',
    fontFamily: 'inherit'
  },

  page: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '20px'
  },

  hero: {
    background: 'linear-gradient(135deg, #102a43, #087f8c)',
    color: '#ffffff',
    padding: '35px',
    borderRadius: '18px',
    marginBottom: '25px'
  },

  heroTitle: {
    fontSize: '32px',
    margin: '10px 0'
  },

  heroText: {
    lineHeight: 1.6
  },

  progressCard: {
    background: 'rgba(255,255,255,0.12)',
    padding: '18px',
    borderRadius: '12px',
    marginTop: '20px'
  },

  progressBackground: {
    height: '9px',
    background: '#e5e7eb',
    borderRadius: '20px',
    overflow: 'hidden',
    margin: '12px 0'
  },

  progressFill: {
    height: '100%',
    background: '#08a6a6',
    borderRadius: '20px',
    transition: 'width 0.3s ease'
  },

  flexBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px'
  },

  card: {
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '14px',
    padding: '22px',
    marginBottom: '22px',
    boxShadow: '0 3px 12px rgba(0,0,0,0.04)'
  },

  sectionHeading: {
    marginTop: '30px',
    marginBottom: '18px'
  },

  sectionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '18px'
  },

  sectionCard: {
    background: '#ffffff',
    padding: '20px',
    border: '1px solid #e5e7eb',
    borderRadius: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },

  lessonCard: {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '16px',
    marginTop: '14px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '15px',
    flexWrap: 'wrap'
  },

  primaryButton: {
    background: '#087f8c',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '11px 17px',
    cursor: 'pointer',
    fontWeight: '600',
    marginTop: '10px'
  },

  secondaryButton: {
    background: '#e5e7eb',
    color: '#102a43',
    border: 'none',
    borderRadius: '8px',
    padding: '11px 17px',
    cursor: 'pointer'
  },

  assessmentButton: {
    background: '#102a43',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '13px 20px',
    cursor: 'pointer',
    fontWeight: '600',
    marginTop: '20px'
  },

  backButton: {
    background: 'transparent',
    color: '#087f8c',
    border: 'none',
    padding: '10px 0',
    cursor: 'pointer',
    fontWeight: '600',
    marginBottom: '15px'
  },

  tabContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '20px'
  },

  tabButton: {
    border: '1px solid #d1d5db',
    background: '#ffffff',
    color: '#102a43',
    padding: '10px 13px',
    borderRadius: '8px',
    cursor: 'pointer'
  },

  activeTab: {
    background: '#087f8c',
    color: '#ffffff',
    borderColor: '#087f8c'
  },

  vocabularyRow: {
    padding: '13px',
    borderBottom: '1px solid #e5e7eb'
  },

  germanText: {
    display: 'inline-flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    lineHeight: 1.8
  },

  translation: {
    color: '#64748b',
    fontSize: '14px',
    marginTop: '5px'
  },

  audioButton: {
    background: '#e6f7f7',
    color: '#087f8c',
    border: '1px solid #b7e5e5',
    borderRadius: '20px',
    padding: '5px 10px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600'
  },

  audioUnavailable: {
    color: '#b45309',
    fontSize: '12px'
  },

  grammarRule: {
    padding: '12px',
    marginBottom: '8px',
    background: '#f8fafc',
    borderRadius: '8px'
  },

  exampleCard: {
    padding: '14px',
    marginTop: '10px',
    background: '#f0fdfa',
    borderRadius: '9px',
    borderLeft: '4px solid #08a6a6'
  },

  dialogueRow: {
    display: 'grid',
    gridTemplateColumns: '100px 1fr',
    gap: '12px',
    padding: '15px 0',
    borderBottom: '1px solid #e5e7eb'
  },

  readingBox: {
    background: '#f0fdfa',
    padding: '18px',
    borderRadius: '10px',
    lineHeight: 1.9,
    margin: '15px 0'
  },

  questionCard: {
    padding: '16px',
    background: '#f8fafc',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    margin: '14px 0'
  },

  option: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '9px 5px',
    cursor: 'pointer'
  },

  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '13px',
    border: '1px solid #cbd5e1',
    borderRadius: '9px',
    fontFamily: 'inherit',
    fontSize: '15px',
    lineHeight: 1.6,
    marginTop: '12px',
    resize: 'vertical'
  },

  audioControls: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '14px'
  },

  navigationRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    margin: '20px 0',
    flexWrap: 'wrap'
  },

  resultCard: {
    background: '#f0fdfa',
    border: '1px solid #99d9d4',
    borderRadius: '12px',
    padding: '20px',
    marginTop: '20px'
  },

  successText: {
    color: '#15803d',
    fontWeight: '600'
  },

  errorText: {
    color: '#dc2626',
    fontWeight: '600'
  },

  muted: {
    color: '#64748b'
  },

  select: {
    padding: '8px',
    border: '1px solid #cbd5e1',
    borderRadius: '7px',
    marginLeft: '8px'
  }
};