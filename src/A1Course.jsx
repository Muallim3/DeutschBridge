import { useEffect, useState, useCallback } from 'react';
import './App.css';

const courseSections = [
  {
    id: 1,
    title: 'Greetings and Introductions',
    subtitle: 'Begrüßungen und Vorstellungen',
    description: 'Learn how to greet people, introduce yourself and exchange basic personal information.',
    lessons: [
      {
        title: 'Greetings and Farewells',
        vocabulary: [
          ['Hallo', 'Hello', 'HAH-loh'],
          ['Guten Morgen', 'Good morning', 'GOO-ten MOR-gen'],
          ['Guten Tag', 'Good day', 'GOO-ten TAHK'],
          ['Guten Abend', 'Good evening', 'GOO-ten AH-bent'],
          ['Gute Nacht', 'Good night', 'GOO-teh NAKHT'],
          ['Tschüss', 'Bye', 'CHOOSS'],
          ['Auf Wiedersehen', 'Goodbye', 'owf VEE-der-zay-en'],
          ['Bis bald', 'See you soon', 'bis balt']
        ],
        grammar: 'German greetings depend on the time of day and the level of formality. Use Guten Tag in formal situations and Hallo in informal situations.',
        examples: [
          ['Guten Morgen!', 'Good morning!'],
          ['Hallo, wie geht es dir?', 'Hello, how are you?'],
          ['Auf Wiedersehen!', 'Goodbye!']
        ],
        dialogue: [
          ['Anna', 'Guten Morgen!'],
          ['Ali', 'Guten Morgen! Wie geht es dir?'],
          ['Anna', 'Mir geht es gut, danke. Und dir?'],
          ['Ali', 'Auch gut, danke!']
        ],
        listening: 'Guten Morgen! Mein Name ist Anna. Wie heißt du?',
        listeningQuestion: 'What is the speaker asking?',
        listeningOptions: [
          'Where do you live?',
          'What is your name?',
          'How old are you?'
        ],
        listeningAnswer: 1,
        speaking: [
          'Say Guten Morgen clearly.',
          'Practise saying Hallo, wie geht es dir?',
          'Say goodbye using Auf Wiedersehen.'
        ],
        writing: 'Write three different German greetings and two ways to say goodbye.',
        quiz: [
          {
            q: 'What does Guten Morgen mean?',
            options: ['Good night', 'Good morning', 'Goodbye'],
            answer: 1
          },
          {
            q: 'Which expression means goodbye?',
            options: ['Tschüss', 'Danke', 'Bitte'],
            answer: 0
          },
          {
            q: 'What does Hallo mean?',
            options: ['Hello', 'Please', 'Sorry'],
            answer: 0
          }
        ]
      },
      {
        title: 'Introducing Yourself',
        vocabulary: [
          ['Ich', 'I', 'ikh'],
          ['heißen', 'to be called', 'HIGH-sen'],
          ['Name', 'name', 'NAH-meh'],
          ['kommen', 'to come', 'KOM-men'],
          ['aus', 'from', 'ows'],
          ['wohnen', 'to live', 'VOH-nen'],
          ['Deutschland', 'Germany', 'DOYTCH-lant'],
          ['freut mich', 'nice to meet you', 'froyt mikh']
        ],
        grammar: 'Use Ich heiße to say your name. Use Ich komme aus to say where you come from. Use Ich wohne in to say where you live.',
        examples: [
          ['Ich heiße Ali.', 'My name is Ali.'],
          ['Ich komme aus Ghana.', 'I come from Ghana.'],
          ['Ich wohne in Malta.', 'I live in Malta.'],
          ['Freut mich!', 'Nice to meet you!']
        ],
        dialogue: [
          ['Anna', 'Hallo! Wie heißt du?'],
          ['Ali', 'Ich heiße Ali. Und du?'],
          ['Anna', 'Ich heiße Anna. Woher kommst du?'],
          ['Ali', 'Ich komme aus Ghana.'],
          ['Anna', 'Freut mich!'],
          ['Ali', 'Freut mich auch!']
        ],
        listening: 'Hallo! Ich heiße Peter. Ich komme aus Deutschland und wohne in Berlin.',
        listeningQuestion: 'Where does Peter live?',
        listeningOptions: ['Hamburg', 'Berlin', 'München'],
        listeningAnswer: 1,
        speaking: [
          'Introduce yourself in German.',
          'Say your name and country.',
          'Say where you currently live.'
        ],
        writing: 'Write a short introduction containing your name, country and current city.',
        quiz: [
          {
            q: 'How do you say My name is Anna?',
            options: ['Ich bin Anna', 'Ich heiße Anna', 'Ich komme Anna'],
            answer: 1
          },
          {
            q: 'What does Ich komme aus Ghana mean?',
            options: ['I live in Ghana', 'I work in Ghana', 'I come from Ghana'],
            answer: 2
          },
          {
            q: 'How do you say Nice to meet you?',
            options: ['Freut mich', 'Gute Nacht', 'Bis bald'],
            answer: 0
          }
        ]
      }
    ],
    assessment: [
      ['What does Guten Abend mean?', ['Good evening', 'Good morning', 'Good night'], 0],
      ['How do you say My name is Ali?', ['Ich komme Ali', 'Ich heiße Ali', 'Ich wohne Ali'], 1],
      ['What does Ich wohne in Malta mean?', ['I come from Malta', 'I work in Malta', 'I live in Malta'], 2],
      ['What does Tschüss mean?', ['Hello', 'Goodbye', 'Thank you'], 1],
      ['What does Freut mich mean?', ['Nice to meet you', 'Good night', 'See you soon'], 0]
    ]
  },
  {
    id: 2,
    title: 'Personal Information and Numbers',
    subtitle: 'Persönliche Informationen und Zahlen',
    description: 'Learn numbers, age, telephone numbers, addresses and basic personal details.',
    lessons: [
      {
        title: 'Numbers and Age',
        vocabulary: [
          ['eins', 'one', 'ines'],
          ['zwei', 'two', 'tsvai'],
          ['drei', 'three', 'dry'],
          ['vier', 'four', 'feer'],
          ['fünf', 'five', 'fewnf'],
          ['sechs', 'six', 'zeks'],
          ['sieben', 'seven', 'ZEE-ben'],
          ['acht', 'eight', 'akht'],
          ['neun', 'nine', 'noyn'],
          ['zehn', 'ten', 'tsayn'],
          ['Wie alt?', 'How old?', 'vee alt'],
          ['Jahre', 'years', 'YAH-reh']
        ],
        grammar: 'Use Ich bin ... Jahre alt to say your age. German numbers from 13 to 19 generally combine the unit and zehn.',
        examples: [
          ['Ich bin 25 Jahre alt.', 'I am 25 years old.'],
          ['Wie alt bist du?', 'How old are you?'],
          ['Ich bin 30 Jahre alt.', 'I am 30 years old.']
        ],
        dialogue: [
          ['Anna', 'Wie alt bist du?'],
          ['Ali', 'Ich bin 28 Jahre alt.'],
          ['Anna', 'Und wie alt ist dein Bruder?'],
          ['Ali', 'Er ist 22 Jahre alt.']
        ],
        listening: 'Ich bin 24 Jahre alt.',
        listeningQuestion: 'How old is the speaker?',
        listeningOptions: ['Twenty-four', 'Twenty-two', 'Thirty-four'],
        listeningAnswer: 0,
        speaking: [
          'Count from one to ten in German.',
          'Say your age in German.',
          'Ask someone Wie alt bist du?'
        ],
        writing: 'Write the numbers one to ten in German. Then write your age as a sentence.',
        quiz: [
          { q: 'How do you say five?', options: ['Vier', 'Fünf', 'Sechs'], answer: 1 },
          { q: 'What does zehn mean?', options: ['Ten', 'Seven', 'Eight'], answer: 0 },
          { q: 'How do you say I am 20 years old?', options: ['Ich bin 20 Jahre alt', 'Ich habe 20 Jahre', 'Ich heiße 20'], answer: 0 }
        ]
      },
      {
        title: 'Telephone Numbers and Addresses',
        vocabulary: [
          ['Telefonnummer', 'telephone number', 'teh-leh-FOHN-noom-mer'],
          ['Adresse', 'address', 'ah-DRES-seh'],
          ['Straße', 'street', 'SHTRAH-seh'],
          ['Hausnummer', 'house number', 'HOWS-noom-mer'],
          ['Postleitzahl', 'postcode', 'POST-lyts-tsahl'],
          ['Telefon', 'telephone', 'teh-leh-FOHN'],
          ['buchstabieren', 'to spell', 'book-SHTAH-bee-ren'],
          ['bitte', 'please', 'BIT-teh']
        ],
        grammar: 'Use Wie ist deine Telefonnummer? to ask for an informal telephone number. Use Wie ist Ihre Adresse? in a formal situation.',
        examples: [
          ['Wie ist deine Telefonnummer?', 'What is your telephone number?'],
          ['Meine Telefonnummer ist ...', 'My telephone number is ...'],
          ['Wie ist Ihre Adresse?', 'What is your address?']
        ],
        dialogue: [
          ['Anna', 'Wie ist deine Telefonnummer?'],
          ['Ali', 'Meine Nummer ist 123456.'],
          ['Anna', 'Kannst du das bitte wiederholen?'],
          ['Ali', 'Ja, natürlich.']
        ],
        listening: 'Meine Telefonnummer ist 123456.',
        listeningQuestion: 'What information does the speaker give?',
        listeningOptions: ['An address', 'A telephone number', 'An age'],
        listeningAnswer: 1,
        speaking: [
          'Say your telephone number digit by digit.',
          'Practise asking for someone’s address.',
          'Spell your first name in German.'
        ],
        writing: 'Write a short dialogue asking someone for their telephone number and address.',
        quiz: [
          { q: 'What does Telefonnummer mean?', options: ['Telephone number', 'Street', 'Age'], answer: 0 },
          { q: 'What does Straße mean?', options: ['House', 'Street', 'Telephone'], answer: 1 },
          { q: 'What does bitte mean?', options: ['Please', 'Goodbye', 'Yesterday'], answer: 0 }
        ]
      }
    ],
    assessment: [
      ['What does drei mean?', ['Two', 'Three', 'Four'], 1],
      ['How do you say your age?', ['Ich bin ... Jahre alt', 'Ich heiße ... alt', 'Ich komme ... alt'], 0],
      ['What does Adresse mean?', ['Telephone', 'Address', 'Number'], 1],
      ['What does Straße mean?', ['Street', 'Country', 'City'], 0],
      ['What does Telefonnummer mean?', ['Age', 'Telephone number', 'Postcode'], 1]
    ]
  },
  {
    id: 3,
    title: 'Family and Relationships',
    subtitle: 'Familie und Beziehungen',
    description: 'Talk about your family, relationships and the people close to you.',
    lessons: [
      {
        title: 'Family Members',
        vocabulary: [
          ['die Familie', 'family', 'dee fah-MEE-lee-eh'],
          ['der Vater', 'father', 'fah-ter'],
          ['die Mutter', 'mother', 'MOOT-ter'],
          ['der Bruder', 'brother', 'BROO-der'],
          ['die Schwester', 'sister', 'SHVES-ter'],
          ['die Eltern', 'parents', 'EL-tern'],
          ['der Sohn', 'son', 'zohn'],
          ['die Tochter', 'daughter', 'TOKH-ter'],
          ['das Kind', 'child', 'kint'],
          ['die Kinder', 'children', 'KIN-der']
        ],
        grammar: 'German nouns have grammatical genders: masculine der, feminine die and neuter das. Learn each new noun together with its article.',
        examples: [
          ['Das ist meine Mutter.', 'This is my mother.'],
          ['Ich habe einen Bruder.', 'I have a brother.'],
          ['Meine Eltern wohnen in Ghana.', 'My parents live in Ghana.']
        ],
        dialogue: [
          ['Anna', 'Hast du Geschwister?'],
          ['Ali', 'Ja, ich habe einen Bruder und eine Schwester.'],
          ['Anna', 'Wie heißt deine Schwester?'],
          ['Ali', 'Sie heißt Amina.']
        ],
        listening: 'Ich habe zwei Brüder und eine Schwester.',
        listeningQuestion: 'How many brothers does the speaker have?',
        listeningOptions: ['One', 'Two', 'Three'],
        listeningAnswer: 1,
        speaking: [
          'Introduce your mother and father.',
          'Talk about your brothers and sisters.',
          'Say how many people are in your family.'
        ],
        writing: 'Write five sentences about your family.',
        quiz: [
          { q: 'What does Mutter mean?', options: ['Father', 'Mother', 'Sister'], answer: 1 },
          { q: 'What does Bruder mean?', options: ['Brother', 'Son', 'Child'], answer: 0 },
          { q: 'Which article belongs to Familie?', options: ['der', 'das', 'die'], answer: 2 }
        ]
      },
      {
        title: 'Describing Your Family',
        vocabulary: [
          ['groß', 'big / tall', 'grohs'],
          ['klein', 'small', 'klyn'],
          ['nett', 'nice', 'net'],
          ['freundlich', 'friendly', 'FROYNT-likh'],
          ['alt', 'old', 'alt'],
          ['jung', 'young', 'yoong'],
          ['verheiratet', 'married', 'fer-HIGH-rah-tet'],
          ['ledig', 'single', 'LAY-dikh']
        ],
        grammar: 'Adjectives are used to describe people. For example: Meine Familie ist groß means My family is big.',
        examples: [
          ['Mein Vater ist freundlich.', 'My father is friendly.'],
          ['Meine Schwester ist jung.', 'My sister is young.'],
          ['Ich bin verheiratet.', 'I am married.']
        ],
        dialogue: [
          ['Anna', 'Wie ist deine Familie?'],
          ['Ali', 'Meine Familie ist groß und freundlich.'],
          ['Anna', 'Ist dein Bruder verheiratet?'],
          ['Ali', 'Nein, er ist ledig.']
        ],
        listening: 'Meine Schwester ist jung und sehr freundlich.',
        listeningQuestion: 'How does the speaker describe the sister?',
        listeningOptions: ['Old and quiet', 'Young and friendly', 'Tall and serious'],
        listeningAnswer: 1,
        speaking: [
          'Describe one family member.',
          'Say whether you are married or single.',
          'Describe your family using two adjectives.'
        ],
        writing: 'Write a short paragraph describing two members of your family.',
        quiz: [
          { q: 'What does freundlich mean?', options: ['Friendly', 'Old', 'Small'], answer: 0 },
          { q: 'What does verheiratet mean?', options: ['Single', 'Married', 'Young'], answer: 1 },
          { q: 'What is the opposite of groß?', options: ['nett', 'klein', 'jung'], answer: 1 }
        ]
      }
    ],
    assessment: [
      ['What does Vater mean?', ['Mother', 'Father', 'Brother'], 1],
      ['What does Schwester mean?', ['Sister', 'Daughter', 'Mother'], 0],
      ['What does freundlich mean?', ['Small', 'Friendly', 'Old'], 1],
      ['What does ledig mean?', ['Married', 'Single', 'Young'], 1],
      ['Which article belongs to Kind?', ['der', 'die', 'das'], 2]
    ]
  },
  {
    id: 4,
    title: 'Daily Routine and Time',
    subtitle: 'Tagesablauf und Uhrzeit',
    description: 'Talk about everyday activities, days of the week and telling the time.',
    lessons: [
      {
        title: 'Daily Activities',
        vocabulary: [
          ['aufstehen', 'to get up', 'OWF-shtay-en'],
          ['frühstücken', 'to have breakfast', 'FREW-shtook-en'],
          ['arbeiten', 'to work', 'AR-bye-ten'],
          ['lernen', 'to learn', 'LER-nen'],
          ['essen', 'to eat', 'ES-sen'],
          ['trinken', 'to drink', 'TRINK-en'],
          ['schlafen', 'to sleep', 'SHLAH-fen'],
          ['nach Hause', 'home', 'nakh HOW-zeh'],
          ['morgens', 'in the morning', 'MOR-gens'],
          ['abends', 'in the evening', 'AH-bents']
        ],
        grammar: 'Regular German verbs change their endings depending on the subject. For example: ich arbeite, du arbeitest, er arbeitet.',
        examples: [
          ['Ich stehe um sieben Uhr auf.', 'I get up at seven o’clock.'],
          ['Ich arbeite am Morgen.', 'I work in the morning.'],
          ['Abends lerne ich Deutsch.', 'In the evening I learn German.']
        ],
        dialogue: [
          ['Anna', 'Was machst du morgens?'],
          ['Ali', 'Ich stehe um sechs Uhr auf.'],
          ['Anna', 'Und was machst du danach?'],
          ['Ali', 'Ich frühstücke und gehe zur Arbeit.']
        ],
        listening: 'Ich stehe jeden Morgen um sechs Uhr auf und frühstücke um sieben Uhr.',
        listeningQuestion: 'What time does the speaker get up?',
        listeningOptions: ['Five o’clock', 'Six o’clock', 'Seven o’clock'],
        listeningAnswer: 1,
        speaking: [
          'Describe your morning routine.',
          'Say what you do in the evening.',
          'Talk about your working or studying day.'
        ],
        writing: 'Write six sentences about your typical daily routine.',
        quiz: [
          { q: 'What does schlafen mean?', options: ['To eat', 'To sleep', 'To work'], answer: 1 },
          { q: 'What does frühstücken mean?', options: ['To have breakfast', 'To sleep', 'To study'], answer: 0 },
          { q: 'What does arbeiten mean?', options: ['To work', 'To drink', 'To go'], answer: 0 }
        ]
      },
      {
        title: 'Days, Months and Time',
        vocabulary: [
          ['Montag', 'Monday', 'MOHN-tahk'],
          ['Dienstag', 'Tuesday', 'DEENS-tahk'],
          ['Mittwoch', 'Wednesday', 'MIT-vokh'],
          ['Donnerstag', 'Thursday', 'DON-ers-tahk'],
          ['Freitag', 'Friday', 'FRY-tahk'],
          ['Samstag', 'Saturday', 'ZAHMS-tahk'],
          ['Sonntag', 'Sunday', 'ZON-tahk'],
          ['heute', 'today', 'HOY-teh'],
          ['morgen', 'tomorrow', 'MOR-gen'],
          ['gestern', 'yesterday', 'GES-tern'],
          ['die Uhr', "o'clock / clock", 'dee oor']
        ],
        grammar: 'Use am with days of the week: am Montag. Use um with clock times: um acht Uhr. Use im with months: im Januar.',
        examples: [
          ['Heute ist Montag.', 'Today is Monday.'],
          ['Ich arbeite am Freitag.', 'I work on Friday.'],
          ['Der Kurs beginnt um neun Uhr.', 'The course starts at nine o’clock.']
        ],
        dialogue: [
          ['Anna', 'Welcher Tag ist heute?'],
          ['Ali', 'Heute ist Mittwoch.'],
          ['Anna', 'Wann beginnt der Kurs?'],
          ['Ali', 'Um neun Uhr.']
        ],
        listening: 'Heute ist Freitag. Morgen ist Samstag.',
        listeningQuestion: 'What day is tomorrow?',
        listeningOptions: ['Thursday', 'Saturday', 'Sunday'],
        listeningAnswer: 1,
        speaking: [
          'Say the seven days of the week.',
          'Say what day it is today.',
          'Tell someone what time you wake up.'
        ],
        writing: 'Write the seven days of the week and describe your plans for two days.',
        quiz: [
          { q: 'What does Montag mean?', options: ['Monday', 'Tuesday', 'Sunday'], answer: 0 },
          { q: 'Which word means tomorrow?', options: ['gestern', 'heute', 'morgen'], answer: 2 },
          { q: 'Which preposition is used with clock times?', options: ['am', 'um', 'im'], answer: 1 }
        ]
      }
    ],
    assessment: [
      ['What does aufstehen mean?', ['To get up', 'To eat', 'To sleep'], 0],
      ['What does Freitag mean?', ['Monday', 'Friday', 'Sunday'], 1],
      ['How do you say today?', ['morgen', 'gestern', 'heute'], 2],
      ['Which expression means at eight o’clock?', ['am acht Uhr', 'um acht Uhr', 'im acht Uhr'], 1],
      ['What does arbeiten mean?', ['To work', 'To drink', 'To learn'], 0]
    ]
  },
  {
    id: 5,
    title: 'Food, Drinks and Shopping',
    subtitle: 'Essen, Trinken und Einkaufen',
    description: 'Learn food vocabulary, order in restaurants and shop for everyday items.',
    lessons: [
      {
        title: 'Food and Drinks',
        vocabulary: [
          ['das Brot', 'bread', 'broht'],
          ['das Wasser', 'water', 'VAH-ser'],
          ['der Kaffee', 'coffee', 'kah-FAY'],
          ['der Tee', 'tea', 'tay'],
          ['die Milch', 'milk', 'milkh'],
          ['der Apfel', 'apple', 'AP-fel'],
          ['das Fleisch', 'meat', 'flysh'],
          ['der Fisch', 'fish', 'fish'],
          ['der Reis', 'rice', 'ryce'],
          ['das Gemüse', 'vegetables', 'geh-MEW-zeh'],
          ['essen', 'to eat', 'ES-sen'],
          ['trinken', 'to drink', 'TRINK-en']
        ],
        grammar: 'Use Ich esse to say I eat and Ich trinke to say I drink. Use Ich möchte to politely express what you would like.',
        examples: [
          ['Ich möchte einen Kaffee.', 'I would like a coffee.'],
          ['Ich trinke Wasser.', 'I drink water.'],
          ['Ich esse gern Reis.', 'I like eating rice.']
        ],
        dialogue: [
          ['Kellner', 'Was möchten Sie trinken?'],
          ['Ali', 'Ich möchte Wasser, bitte.'],
          ['Kellner', 'Möchten Sie auch etwas essen?'],
          ['Ali', 'Ja, ich möchte Reis und Fisch.']
        ],
        listening: 'Ich möchte einen Kaffee und ein Glas Wasser.',
        listeningQuestion: 'What does the speaker want to drink?',
        listeningOptions: ['Tea and milk', 'Coffee and water', 'Juice and coffee'],
        listeningAnswer: 1,
        speaking: [
          'Order a drink in German.',
          'Say which foods you like.',
          'Ask someone what they would like to eat.'
        ],
        writing: 'Write a short restaurant conversation ordering food and drinks.',
        quiz: [
          { q: 'What does Brot mean?', options: ['Bread', 'Milk', 'Water'], answer: 0 },
          { q: 'How do you say I would like coffee?', options: ['Ich bin Kaffee', 'Ich möchte Kaffee', 'Ich heiße Kaffee'], answer: 1 },
          { q: 'What does trinken mean?', options: ['To eat', 'To drink', 'To cook'], answer: 1 }
        ]
      },
      {
        title: 'Shopping and Prices',
        vocabulary: [
          ['kaufen', 'to buy', 'KOW-fen'],
          ['bezahlen', 'to pay', 'beh-TSAH-len'],
          ['kosten', 'to cost', 'KOS-ten'],
          ['teuer', 'expensive', 'TOY-er'],
          ['billig', 'cheap', 'BIL-likh'],
          ['der Preis', 'price', 'pryce'],
          ['das Geld', 'money', 'gelt'],
          ['der Supermarkt', 'supermarket', 'ZOO-per-markt']
        ],
        grammar: 'Use Wie viel kostet das? to ask how much something costs. Use Das kostet ... Euro to state a price.',
        examples: [
          ['Wie viel kostet das?', 'How much does that cost?'],
          ['Das kostet zehn Euro.', 'That costs ten euros.'],
          ['Ich möchte mit Karte bezahlen.', 'I would like to pay by card.']
        ],
        dialogue: [
          ['Kunde', 'Guten Tag. Wie viel kostet das?'],
          ['Verkäufer', 'Das kostet zehn Euro.'],
          ['Kunde', 'Kann ich mit Karte bezahlen?'],
          ['Verkäufer', 'Ja, natürlich.']
        ],
        listening: 'Das Brot kostet zwei Euro und fünfzig Cent.',
        listeningQuestion: 'How much does the bread cost?',
        listeningOptions: ['Two euros', 'Two euros and fifty cents', 'Five euros'],
        listeningAnswer: 1,
        speaking: [
          'Ask how much an item costs.',
          'Practise saying prices in euros.',
          'Ask whether you can pay by card.'
        ],
        writing: 'Write a shopping dialogue asking for the price of three items.',
        quiz: [
          { q: 'What does teuer mean?', options: ['Cheap', 'Expensive', 'Free'], answer: 1 },
          { q: 'What does kaufen mean?', options: ['To buy', 'To sell', 'To pay'], answer: 0 },
          { q: 'How do you ask How much does that cost?', options: ['Wie heißt das?', 'Wie viel kostet das?', 'Wo wohnst du?'], answer: 1 }
        ]
      }
    ],
    assessment: [
      ['What does Brot mean?', ['Bread', 'Milk', 'Water'], 0],
      ['What does teuer mean?', ['Cheap', 'Expensive', 'Free'], 1],
      ['What does bezahlen mean?', ['To pay', 'To eat', 'To sleep'], 0],
      ['How do you say I would like water?', ['Ich bin Wasser', 'Ich möchte Wasser', 'Ich heiße Wasser'], 1],
      ['What does Supermarkt mean?', ['Restaurant', 'Supermarket', 'School'], 1]
    ]
  },
  {
    id: 6,
    title: 'Home and Places',
    subtitle: 'Wohnung und Orte',
    description: 'Describe your home, rooms, furniture and places in your town.',
    lessons: [
      {
        title: 'House and Rooms',
        vocabulary: [
          ['das Haus', 'house', 'hows'],
          ['die Wohnung', 'apartment', 'VOH-noong'],
          ['das Zimmer', 'room', 'TSIM-mer'],
          ['das Schlafzimmer', 'bedroom', 'SHLAHF-tsim-mer'],
          ['das Wohnzimmer', 'living room', 'VOHN-tsim-mer'],
          ['die Küche', 'kitchen', 'KEW-kheh'],
          ['das Badezimmer', 'bathroom', 'BAH-deh-tsim-mer'],
          ['die Tür', 'door', 'tewr'],
          ['das Fenster', 'window', 'FEN-ster'],
          ['der Tisch', 'table', 'tish'],
          ['der Stuhl', 'chair', 'shtool']
        ],
        grammar: 'Use Es gibt to say there is or there are. For example: In meiner Wohnung gibt es zwei Zimmer.',
        examples: [
          ['Das ist mein Haus.', 'That is my house.'],
          ['Meine Wohnung hat drei Zimmer.', 'My apartment has three rooms.'],
          ['Die Küche ist groß.', 'The kitchen is big.']
        ],
        dialogue: [
          ['Anna', 'Wie ist deine Wohnung?'],
          ['Ali', 'Meine Wohnung ist klein, aber schön.'],
          ['Anna', 'Wie viele Zimmer gibt es?'],
          ['Ali', 'Es gibt drei Zimmer.']
        ],
        listening: 'Meine Wohnung hat zwei Schlafzimmer, eine Küche und ein Badezimmer.',
        listeningQuestion: 'How many bedrooms are there?',
        listeningOptions: ['One', 'Two', 'Three'],
        listeningAnswer: 1,
        speaking: [
          'Describe your home.',
          'Name five rooms or objects in a house.',
          'Say how many rooms your home has.'
        ],
        writing: 'Write five sentences describing your home.',
        quiz: [
          { q: 'What does Küche mean?', options: ['Kitchen', 'Bedroom', 'Bathroom'], answer: 0 },
          { q: 'What does Fenster mean?', options: ['Door', 'Window', 'Table'], answer: 1 },
          { q: 'What does Wohnung mean?', options: ['Apartment', 'Garden', 'School'], answer: 0 }
        ]
      },
      {
        title: 'Places in Town',
        vocabulary: [
          ['die Schule', 'school', 'SHOO-leh'],
          ['das Krankenhaus', 'hospital', 'KRANK-en-hows'],
          ['der Bahnhof', 'train station', 'BAHN-hohf'],
          ['der Flughafen', 'airport', 'FLOOG-hah-fen'],
          ['die Bank', 'bank', 'bank'],
          ['die Apotheke', 'pharmacy', 'ah-poh-TAY-keh'],
          ['der Supermarkt', 'supermarket', 'ZOO-per-markt'],
          ['das Restaurant', 'restaurant', 'res-toh-RAHN'],
          ['die Straße', 'street', 'SHTRAH-seh'],
          ['hier', 'here', 'heer'],
          ['dort', 'there', 'dort']
        ],
        grammar: 'Use Wo ist ...? to ask where something is. Use links for left, rechts for right and geradeaus for straight ahead.',
        examples: [
          ['Wo ist der Bahnhof?', 'Where is the train station?'],
          ['Die Bank ist dort.', 'The bank is there.'],
          ['Gehen Sie geradeaus.', 'Go straight ahead.']
        ],
        dialogue: [
          ['Ali', 'Entschuldigung, wo ist die Apotheke?'],
          ['Anna', 'Gehen Sie geradeaus und dann links.'],
          ['Ali', 'Vielen Dank!'],
          ['Anna', 'Bitte schön!']
        ],
        listening: 'Die Apotheke ist neben dem Krankenhaus.',
        listeningQuestion: 'Where is the pharmacy?',
        listeningOptions: ['Next to the hospital', 'At the airport', 'Near the school'],
        listeningAnswer: 0,
        speaking: [
          'Ask where the train station is.',
          'Give simple directions.',
          'Name five places in your town.'
        ],
        writing: 'Write directions from your home to a nearby shop.',
        quiz: [
          { q: 'What does Bahnhof mean?', options: ['Airport', 'Train station', 'Hospital'], answer: 1 },
          { q: 'What does links mean?', options: ['Right', 'Straight', 'Left'], answer: 2 },
          { q: 'What does Krankenhaus mean?', options: ['Hospital', 'School', 'Bank'], answer: 0 }
        ]
      }
    ],
    assessment: [
      ['What does Schlafzimmer mean?', ['Kitchen', 'Bedroom', 'Bathroom'], 1],
      ['What does Bahnhof mean?', ['Train station', 'Airport', 'Bank'], 0],
      ['What does geradeaus mean?', ['Left', 'Right', 'Straight ahead'], 2],
      ['What does Fenster mean?', ['Window', 'Door', 'Chair'], 0],
      ['How do you ask Where is the bank?', ['Wo ist die Bank?', 'Wie heißt die Bank?', 'Was kostet die Bank?'], 0]
    ]
  },
  {
    id: 7,
    title: 'Work, Study and Hobbies',
    subtitle: 'Arbeit, Studium und Hobbys',
    description: 'Talk about your job, studies, languages and free-time activities.',
    lessons: [
      {
        title: 'Jobs and Professions',
        vocabulary: [
          ['der Lehrer', 'male teacher', 'LAY-rer'],
          ['die Lehrerin', 'female teacher', 'LAY-reh-rin'],
          ['der Arzt', 'male doctor', 'artst'],
          ['die Ärztin', 'female doctor', 'EHR-tsin'],
          ['der Verkäufer', 'salesperson', 'fer-KOY-fer'],
          ['der Fahrer', 'driver', 'FAH-rer'],
          ['der Koch', 'cook', 'kokh'],
          ['der Ingenieur', 'engineer', 'in-zheh-NYUR'],
          ['der Student', 'male student', 'shtoo-DENT'],
          ['die Arbeit', 'work', 'AR-bite'],
          ['der Beruf', 'profession', 'beh-ROOF']
        ],
        grammar: 'Use Ich bin von Beruf ... to describe your profession. Use Ich arbeite als ... to say what job you do.',
        examples: [
          ['Ich bin IT-Techniker.', 'I am an IT technician.'],
          ['Ich arbeite als Verkäufer.', 'I work as a salesperson.'],
          ['Was bist du von Beruf?', 'What is your profession?']
        ],
        dialogue: [
          ['Anna', 'Was bist du von Beruf?'],
          ['Ali', 'Ich bin IT-Techniker.'],
          ['Anna', 'Wo arbeitest du?'],
          ['Ali', 'Ich arbeite in einem Unternehmen.']
        ],
        listening: 'Ich bin Lehrer und arbeite in einer Schule.',
        listeningQuestion: 'Where does the speaker work?',
        listeningOptions: ['In a hospital', 'In a school', 'In a bank'],
        listeningAnswer: 1,
        speaking: [
          'Describe your current job.',
          'Ask someone about their profession.',
          'Say where you work or study.'
        ],
        writing: 'Write a paragraph about your job or studies.',
        quiz: [
          { q: 'What does Lehrer mean?', options: ['Teacher', 'Doctor', 'Driver'], answer: 0 },
          { q: 'What does Beruf mean?', options: ['Hobby', 'Profession', 'School'], answer: 1 },
          { q: 'How do you say I work as a teacher?', options: ['Ich arbeite als Lehrer', 'Ich bin Schule', 'Ich komme Lehrer'], answer: 0 }
        ]
      },
      {
        title: 'Hobbies and Free Time',
        vocabulary: [
          ['lesen', 'to read', 'LAY-zen'],
          ['schwimmen', 'to swim', 'SHVIM-men'],
          ['tanzen', 'to dance', 'TAN-tsen'],
          ['kochen', 'to cook', 'KOKH-en'],
          ['reisen', 'to travel', 'RY-zen'],
          ['Musik hören', 'to listen to music', 'moo-ZEEK HUR-en'],
          ['Fußball spielen', 'to play football', 'FOOS-bal SHPEE-len'],
          ['Sport machen', 'to do sport', 'SHPORT MAKH-en'],
          ['gern', 'gladly / like doing', 'gern'],
          ['das Hobby', 'hobby', 'HOB-ee']
        ],
        grammar: 'Use gern after a verb to express that you enjoy doing something. For example: Ich lese gern means I like reading.',
        examples: [
          ['Ich lese gern.', 'I like reading.'],
          ['Ich spiele gern Fußball.', 'I like playing football.'],
          ['Ich höre gern Musik.', 'I like listening to music.']
        ],
        dialogue: [
          ['Anna', 'Was machst du gern in deiner Freizeit?'],
          ['Ali', 'Ich höre gern Musik und lese Bücher.'],
          ['Anna', 'Spielst du auch Sport?'],
          ['Ali', 'Ja, ich spiele gern Fußball.']
        ],
        listening: 'In meiner Freizeit schwimme ich gern und höre Musik.',
        listeningQuestion: 'Which activities does the speaker enjoy?',
        listeningOptions: ['Swimming and listening to music', 'Cooking and reading', 'Dancing and travelling'],
        listeningAnswer: 0,
        speaking: [
          'Talk about your favourite hobby.',
          'Say three things you enjoy doing.',
          'Ask someone about their free time.'
        ],
        writing: 'Write a paragraph about what you do in your free time.',
        quiz: [
          { q: 'What does lesen mean?', options: ['To read', 'To write', 'To swim'], answer: 0 },
          { q: 'What does reisen mean?', options: ['To cook', 'To travel', 'To dance'], answer: 1 },
          { q: 'What does gern express?', options: ['Dislike', 'Enjoyment', 'Time'], answer: 1 }
        ]
      }
    ],
    assessment: [
      ['What does Lehrer mean?', ['Teacher', 'Doctor', 'Driver'], 0],
      ['What does lesen mean?', ['To dance', 'To read', 'To cook'], 1],
      ['What does Beruf mean?', ['Profession', 'Family', 'Food'], 0],
      ['How do you say I like music?', ['Ich bin Musik', 'Ich höre gern Musik', 'Ich komme Musik'], 1],
      ['What does reisen mean?', ['To travel', 'To swim', 'To sleep'], 0]
    ]
  },
  {
    id: 8,
    title: 'Travel, Weather and Everyday Communication',
    subtitle: 'Reisen, Wetter und Kommunikation',
    description: 'Prepare for everyday situations involving transport, travel, weather and basic conversations.',
    lessons: [
      {
        title: 'Travel and Transport',
        vocabulary: [
          ['der Zug', 'train', 'tsoog'],
          ['der Bus', 'bus', 'boos'],
          ['das Auto', 'car', 'OW-toh'],
          ['das Flugzeug', 'airplane', 'FLOOK-tsoyk'],
          ['das Ticket', 'ticket', 'TIK-et'],
          ['die Fahrkarte', 'travel ticket', 'FAHR-kar-teh'],
          ['fahren', 'to travel / drive', 'FAH-ren'],
          ['ankommen', 'to arrive', 'AN-kom-men'],
          ['abfahren', 'to depart', 'AP-fah-ren'],
          ['der Bahnhof', 'train station', 'BAHN-hohf']
        ],
        grammar: 'Use Ich fahre mit dem Bus to say I travel by bus. German uses mit + dative for transport expressions.',
        examples: [
          ['Ich fahre mit dem Bus.', 'I travel by bus.'],
          ['Ich fahre mit dem Zug.', 'I travel by train.'],
          ['Wann fährt der Zug ab?', 'When does the train depart?']
        ],
        dialogue: [
          ['Ali', 'Entschuldigung, wo kann ich ein Ticket kaufen?'],
          ['Mitarbeiter', 'Am Fahrkartenschalter.'],
          ['Ali', 'Wann fährt der Zug ab?'],
          ['Mitarbeiter', 'Um zehn Uhr.']
        ],
        listening: 'Der Bus fährt um acht Uhr ab.',
        listeningQuestion: 'When does the bus depart?',
        listeningOptions: ['Seven o’clock', 'Eight o’clock', 'Nine o’clock'],
        listeningAnswer: 1,
        speaking: [
          'Ask for a bus ticket.',
          'Ask when a train departs.',
          'Say how you travel to work.'
        ],
        writing: 'Write a short conversation at a train station.',
        quiz: [
          { q: 'What does Zug mean?', options: ['Train', 'Bus', 'Car'], answer: 0 },
          { q: 'What does Ticket mean?', options: ['House', 'Ticket', 'Food'], answer: 1 },
          { q: 'How do you say by bus?', options: ['mit dem Zug', 'mit dem Bus', 'mit dem Auto'], answer: 1 }
        ]
      },
      {
        title: 'Weather and Everyday Communication',
        vocabulary: [
          ['das Wetter', 'weather', 'VET-ter'],
          ['die Sonne', 'sun', 'ZON-neh'],
          ['der Regen', 'rain', 'RAY-gen'],
          ['der Schnee', 'snow', 'SHNAY'],
          ['warm', 'warm', 'varm'],
          ['kalt', 'cold', 'kalt'],
          ['heiß', 'hot', 'hाइस'],
          ['windig', 'windy', 'VIN-dikh'],
          ['die Hilfe', 'help', 'HIL-feh'],
          ['Entschuldigung', 'excuse me / sorry', 'ent-SHOOL-dee-goong'],
          ['Danke', 'thank you', 'DAN-keh'],
          ['kein Problem', 'no problem', 'kine pro-BLAYM']
        ],
        grammar: 'Use Wie ist das Wetter? to ask about the weather. Use Es ist ... to describe conditions. Use Können Sie mir helfen? to ask for help politely.',
        examples: [
          ['Das Wetter ist schön.', 'The weather is nice.'],
          ['Es ist kalt.', 'It is cold.'],
          ['Es regnet.', 'It is raining.'],
          ['Können Sie mir helfen?', 'Can you help me?']
        ],
        dialogue: [
          ['Anna', 'Wie ist das Wetter heute?'],
          ['Ali', 'Es ist sonnig und warm.'],
          ['Anna', 'Sehr schön!'],
          ['Ali', 'Ja, das Wetter ist wunderbar.']
        ],
        listening: 'Heute ist es kalt und windig. Es regnet auch.',
        listeningQuestion: 'What is the weather like?',
        listeningOptions: ['Sunny and hot', 'Cold, windy and rainy', 'Warm and sunny'],
        listeningAnswer: 1,
        speaking: [
          'Describe the weather today.',
          'Ask someone for help politely.',
          'Practise saying thank you and you are welcome.'
        ],
        writing: 'Write five sentences about the weather and a short conversation asking someone for help.',
        quiz: [
          { q: 'What does Regen mean?', options: ['Sun', 'Rain', 'Snow'], answer: 1 },
          { q: 'What does kalt mean?', options: ['Cold', 'Warm', 'Hot'], answer: 0 },
          { q: 'How do you say Can you help me?', options: ['Wie heißt du?', 'Können Sie mir helfen?', 'Wo ist das?'], answer: 1 }
        ]
      }
    ],
    assessment: [
      ['What does Zug mean?', ['Train', 'Bus', 'Car'], 0],
      ['What does Regen mean?', ['Sun', 'Rain', 'Snow'], 1],
      ['What does kalt mean?', ['Hot', 'Warm', 'Cold'], 2],
      ['What does Entschuldigung mean?', ['Excuse me / sorry', 'Goodbye', 'Good morning'], 0],
      ['How do you ask Can you help me?', ['Wie alt bist du?', 'Können Sie mir helfen?', 'Wie heißt du?'], 1]
    ]
  }
];

const a1ExamPractice = [
  { skill: 'Hören', english: 'Listening', instruction: 'Listen to the short announcement. Choose the correct answer.', text: 'Achtung! Der Zug nach Berlin fährt heute von Gleis drei. Die Abfahrt ist um zehn Uhr fünfzehn.', question: 'From which platform does the train leave?', options: ['Gleis zwei', 'Gleis drei', 'Gleis vier'], answer: 1, explanation: 'The announcement says: von Gleis drei.' },
  { skill: 'Hören', english: 'Listening', instruction: 'Listen to the message and identify the appointment time.', text: 'Guten Tag, hier ist die Praxis Müller. Ihr Termin ist am Dienstag um halb elf. Bitte bringen Sie Ihre Versicherungskarte mit.', question: 'When is the appointment?', options: ['Tuesday at 10:30', 'Thursday at 11:30', 'Tuesday at 11:00'], answer: 0, explanation: 'Halb elf means 10:30 in German.' },
  { skill: 'Lesen', english: 'Reading', instruction: 'Read the notice and answer the question.', text: 'Bäckerei Schmidt: Montag bis Freitag 7:00–18:00 Uhr. Samstag 7:00–13:00 Uhr. Sonntag geschlossen.', question: 'Is the bakery open on Sunday?', options: ['Yes, until 13:00', 'Yes, all day', 'No, it is closed'], answer: 2, explanation: 'Sonntag geschlossen means closed on Sunday.' },
  { skill: 'Lesen', english: 'Reading', instruction: 'Read the message and choose the correct answer.', text: 'Hallo Sara, ich kann heute leider nicht kommen. Ich bin krank. Können wir uns morgen treffen? Liebe Grüße, Nina', question: 'Why can Nina not come today?', options: ['She is working', 'She is ill', 'She is travelling'], answer: 1, explanation: 'Ich bin krank means I am ill.' },
  { skill: 'Schreiben', english: 'Writing', instruction: 'Write a short message (about 30 words). Include a greeting, explain that you cannot attend, give a reason and suggest another day.', prompt: 'You have an appointment with a friend today, but you are sick. Write a message to your friend.', checklist: ['A suitable greeting', 'A clear reason (for example: Ich bin krank.)', 'An apology or polite phrase', 'A suggestion for another day', 'A suitable closing'] },
  { skill: 'Sprechen', english: 'Speaking', instruction: 'Practise introducing yourself aloud. Use the prompts and record yourself if your device supports recording.', prompts: ['Wie heißen Sie?', 'Woher kommen Sie?', 'Wo wohnen Sie?', 'Welche Sprachen sprechen Sie?', 'Was sind Sie von Beruf?'], model: 'Guten Tag. Ich heiße Ali. Ich komme aus Ghana und wohne in Malta. Ich spreche Englisch und ein bisschen Deutsch. Ich arbeite als Lagerassistent.' },
  { skill: 'Sprechen', english: 'Speaking', instruction: 'Make a polite request. Read the situation, then say a suitable question in German.', situation: 'You are in a café. You want a cup of coffee and a bottle of water. Ask politely.', prompts: ['Ich möchte einen Kaffee, bitte.', 'Und ein Wasser, bitte.', 'Was kostet das?'], model: 'Guten Tag. Ich möchte einen Kaffee und ein Wasser, bitte. Was kostet das?' }
];

const styles = {
  page: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px 15px 50px',
    color: '#243b53'
  },
  hero: {
    background: 'linear-gradient(135deg, #102a43, #087e83)',
    borderRadius: '20px',
    padding: '30px',
    color: 'white',
    marginBottom: '25px'
  },
  panel: {
    background: '#ffffff',
    border: '1px solid #e5edf3',
    borderRadius: '16px',
    padding: '22px',
    marginBottom: '18px',
    boxShadow: '0 4px 15px rgba(16,42,67,0.04)'
  },
  button: {
    background: '#08a6a6',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    padding: '12px 19px',
    fontWeight: '700',
    cursor: 'pointer',
    margin: '5px'
  },
  secondary: {
    background: '#edf5f7',
    color: '#102a43',
    border: '1px solid #d6e5eb',
    borderRadius: '10px',
    padding: '11px 17px',
    fontWeight: '700',
    cursor: 'pointer',
    margin: '5px'
  },
  input: {
    width: '100%',
    minHeight: '110px',
    padding: '13px',
    border: '1px solid #d7e2ea',
    borderRadius: '10px',
    font: 'inherit',
    boxSizing: 'border-box',
    resize: 'vertical'
  }
};

const safeReadArray = key => {
  try {
    if (typeof window === 'undefined') return [];
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const safeReadText = key => {
  try {
    if (typeof window === 'undefined') return '';
    return window.localStorage.getItem(key) || '';
  } catch {
    return '';
  }
};

const safeWrite = (key, value) => {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
      return true;
    }
  } catch (error) {
    console.error('Unable to save DeutschBridge data:', error);
  }
  return false;
};

/* =========================================================
   A1 COURSE COMPONENT
========================================================= */

export default function A1Course() {
  const [view, setView] = useState('overview');
  const [sectionIndex, setSectionIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [lessonTab, setLessonTab] = useState('guide');

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = window.localStorage.getItem('deutschbridge-a1-completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [writingAnswer, setWritingAnswer] = useState('');
  const [writingSaved, setWritingSaved] = useState(false);
  const [audioStatus, setAudioStatus] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState(false);
  const [vocabularySearch, setVocabularySearch] = useState('');
  const [savedWords, setSavedWords] = useState(() => safeReadArray('deutschbridge-a1-saved-words'));
  const [masteredWords, setMasteredWords] = useState(() => safeReadArray('deutschbridge-a1-mastered-words'));
  const [listeningChoice, setListeningChoice] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [examAnswers, setExamAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState({});
  const [examWriting, setExamWriting] = useState('');

  const currentSection = courseSections[sectionIndex];
  const currentLesson = currentSection?.lessons?.[lessonIndex];

  const totalLessons = courseSections.reduce(
    (total, section) => total + (section.lessons?.length || 0),
    0
  );

  const progress = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  const lessonKey = `${sectionIndex}-${lessonIndex}`;
  const completed = completedLessons.includes(lessonKey);

  const vocabulary = currentLesson?.vocabulary || [];
  const examples = currentLesson?.examples || [];
  const dialogue = currentLesson?.dialogue || [];

  const tabs = [
    ['guide', 'Lesson guide'],
    ['vocabulary', 'Vocabulary'],
    ['grammar', 'Grammar'],
    ['sentences', 'Sentence building'],
    ['conversation', 'Conversation'],
    ['reading', 'Reading'],
    ['listening', 'Listening'],
    ['speaking', 'Speaking'],
    ['writing', 'Writing'],
    ['assessment', 'Lesson quiz'],
    ['goethe', 'Goethe A1 practice']
  ];

  useEffect(() => {
    safeWrite('deutschbridge-a1-completed', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    safeWrite('deutschbridge-a1-saved-words', JSON.stringify(savedWords));
  }, [savedWords]);

  useEffect(() => {
    safeWrite('deutschbridge-a1-mastered-words', JSON.stringify(masteredWords));
  }, [masteredWords]);

  useEffect(() => {
    setListeningChoice(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [sectionIndex, lessonIndex]);

  useEffect(() => {
    const key = `deutschbridge-a1-writing-${sectionIndex}-${lessonIndex}`;

    try {
      setWritingAnswer(window.localStorage.getItem(key) || '');
    } catch {
      setWritingAnswer('');
    }

    setWritingSaved(false);
    setFlashcardIndex(0);
    setShowFlashcardAnswer(false);
  }, [sectionIndex, lessonIndex]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /* =========================================================
     GERMAN AUDIO SYSTEM
  ========================================================= */

  const speak = (text) => {
    if (!text) return;

    if (
      typeof window === 'undefined' ||
      !window.speechSynthesis ||
      !window.SpeechSynthesisUtterance
    ) {
      setAudioStatus(
        'German audio is not supported by this browser. Try Chrome or Edge.'
      );
      return;
    }

    const synthesis = window.speechSynthesis;
    synthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(text);

    utterance.lang = 'de-DE';
    utterance.rate = 0.82;
    utterance.pitch = 1;

    const chooseVoice = () => {
      const voices = synthesis.getVoices();

      utterance.voice =
        voices.find(voice => voice.lang?.toLowerCase() === 'de-de' && /google|microsoft|natural|premium/i.test(voice.name)) ||
        voices.find(voice => voice.lang?.toLowerCase() === 'de-de') ||
        voices.find(voice => voice.lang?.toLowerCase().startsWith('de')) ||
        null;
    };

    chooseVoice();

    utterance.onstart = () => {
      setIsSpeaking(true);
      setAudioStatus('German audio is playing. Listen and repeat.');
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setAudioStatus('Audio finished. Now try saying it yourself.');
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setAudioStatus(
        'Audio could not play. Check that German speech voices are enabled.'
      );
    };

    setAudioStatus('Preparing German audio…');

    if (synthesis.getVoices().length === 0) {
      synthesis.addEventListener?.(
        'voiceschanged',
        chooseVoice,
        { once: true }
      );
    }

    synthesis.resume();
    synthesis.speak(utterance);
  };

  const stopAudio = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    setAudioStatus('Audio stopped.');
  };

  const audio = (text) => (
    <div style={{ marginTop: '8px' }}>
      <button
        type="button"
        style={styles.button}
        onClick={() => speak(text)}
      >
        🔊 Listen to German
      </button>

      {isSpeaking && (
        <button
          type="button"
          style={styles.secondary}
          onClick={stopAudio}
        >
          ■ Stop
        </button>
      )}

      {audioStatus && (
        <p
          role="status"
          aria-live="polite"
          style={{ color: '#627d98', fontSize: '13px' }}
        >
          {audioStatus}
        </p>
      )}
    </div>
  );

  const playConversation = () => {
    const fullText = dialogue.map(([speaker, line]) => `${speaker}: ${line}`).join('. ');
    speak(fullText);
  };

  const toggleSavedWord = (word) => {
    setSavedWords(previous => previous.includes(word)
      ? previous.filter(item => item !== word)
      : [...previous, word]);
  };

  const toggleMasteredWord = (word) => {
    setMasteredWords(previous => previous.includes(word)
      ? previous.filter(item => item !== word)
      : [...previous, word]);
  };

  const submitLessonQuiz = () => setQuizSubmitted(true);
  const quizScore = (currentLesson?.quiz || []).reduce(
    (score, question, index) => score + (quizAnswers[index] === question.answer ? 1 : 0), 0
  );

  /* =========================================================
     NAVIGATION AND PROGRESS
  ========================================================= */

  const startLesson = (section, lesson) => {
    setSectionIndex(section);
    setLessonIndex(lesson);
    setLessonTab('guide');
    setView('lesson');
  };

  const markComplete = () => {
    setCompletedLessons(previous =>
      previous.includes(lessonKey)
        ? previous
        : [...previous, lessonKey]
    );
  };

  const nextLesson = () => {
    if (lessonIndex < currentSection.lessons.length - 1) {
      startLesson(sectionIndex, lessonIndex + 1);
    } else if (sectionIndex < courseSections.length - 1) {
      startLesson(sectionIndex + 1, 0);
    } else {
      setView('overview');
    }
  };

  const previousLesson = () => {
    if (lessonIndex > 0) {
      startLesson(sectionIndex, lessonIndex - 1);
    } else if (sectionIndex > 0) {
      const previousSection = courseSections[sectionIndex - 1];

      startLesson(
        sectionIndex - 1,
        previousSection.lessons.length - 1
      );
    } else {
      setView('overview');
    }
  };

  const saveWriting = () => {
    const key = `deutschbridge-a1-writing-${sectionIndex}-${lessonIndex}`;

    const saved = safeWrite(key, writingAnswer);

    setWritingSaved(saved);
  };

  /* =========================================================
     A1 COURSE OVERVIEW
  ========================================================= */

  const renderOverview = () => (
    <>
      <section style={styles.hero}>
        <p style={{ color: '#8de0d9', fontWeight: '700' }}>
          DEUTSCHBRIDGE · BEGINNER PROGRAMME
        </p>

        <h1>German A1 — Build your German foundation</h1>

        <p style={{ lineHeight: 1.8 }}>
          A guided foundation in real German: vocabulary in context,
          clear grammar explanations, sentence construction,
          everyday conversations, reading, listening, speaking
          and writing. Use the lessons, vocabulary review and short quizzes to build
          understanding step by step.
        </p>

        <strong>{progress}% of lessons marked as studied</strong>

        <div
          style={{
            height: '9px',
            background: 'rgba(255,255,255,.2)',
            borderRadius: '20px',
            marginTop: '9px'
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: '#8de0d9',
              borderRadius: '20px'
            }}
          />
        </div>

        <p>
          {completedLessons.length} of {totalLessons} lessons marked as studied
        </p>
      </section>

      <section style={styles.panel}>
        <h2>How to learn with DeutschBridge</h2>

        <ol style={{ lineHeight: 2 }}>
          <li>Understand the explanation before memorising details.</li>
          <li>Listen to each German word, phrase and sentence, then repeat aloud.</li>
          <li>Notice the grammar and how the sentence is built.</li>
          <li>Practise the dialogue as both speakers.</li>
          <li>Write and say your own sentences using the pattern.</li>
        </ol>

        <div
          style={{
            background: '#f0f8f8',
            borderLeft: '4px solid #08a6a6',
            padding: '14px',
            borderRadius: '8px',
            lineHeight: 1.7
          }}
        >
          <strong>Remember:</strong> You do not need to understand
          everything immediately. Return to lessons, repeat the audio
          and build confidence step by step.
        </div>
      </section>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
          gap: '16px'
        }}
      >
        {courseSections.map((section, index) => {
          const count = section.lessons?.length || 0;

          const done = section.lessons.filter(
            (_, lessonIndex) =>
              completedLessons.includes(`${index}-${lessonIndex}`)
          ).length;

          return (
            <section key={section.id} style={styles.panel}>
              <p style={{ color: '#08a6a6', fontWeight: '700' }}>
                UNIT {index + 1}
              </p>

              <h2>{section.title}</h2>

              <h4>{section.subtitle}</h4>

              <p>{section.description}</p>

              <p>{done} / {count} lessons studied</p>

              <button
                type="button"
                style={styles.button}
                onClick={() => {
                  setSectionIndex(index);
                  setView('section');
                }}
              >
                Open unit →
              </button>
            </section>
          );
        })}
      </div>
    </>
  );

  /* =========================================================
     UNIT VIEW
  ========================================================= */

  const renderSection = () => (
    <>
      <button
        type="button"
        style={styles.secondary}
        onClick={() => setView('overview')}
      >
        ← A1 overview
      </button>

      <section style={{ ...styles.hero, marginTop: '18px' }}>
        <p>UNIT {sectionIndex + 1} OF {courseSections.length}</p>

        <h1>{currentSection.title}</h1>

        <h3>{currentSection.subtitle}</h3>

        <p>{currentSection.description}</p>
      </section>

      <section style={styles.panel}>
        <h2>Lessons</h2>

        {currentSection.lessons.map((lesson, index) => (
          <div
            key={lesson.title}
            style={{
              padding: '15px 0',
              borderBottom: '1px solid #e5edf3'
            }}
          >
            <h3>{index + 1}. {lesson.title}</h3>

            <p>
              {completedLessons.includes(`${sectionIndex}-${index}`)
                ? '✓ Studied'
                : 'Not yet marked as studied'}
            </p>

            <button
              type="button"
              style={styles.button}
              onClick={() => startLesson(sectionIndex, index)}
            >
              Study lesson →
            </button>
          </div>
        ))}
      </section>
    </>
  );

  /* =========================================================
     LESSON GUIDE
  ========================================================= */

  const renderGuide = () => (
    <>
      <h2>What this lesson will teach you</h2>

      <p style={{ lineHeight: 1.8 }}>
        {currentSection.description} Your aim is to understand
        what the expressions mean, when to use them and how to
        make your own sentences.
      </p>

      <div
        style={{
          background: '#f0f8f8',
          borderLeft: '4px solid #08a6a6',
          padding: '14px',
          borderRadius: '8px',
          lineHeight: 1.8
        }}
      >
        <strong>Study routine</strong>
        <br />
        Read the German first. Think about its meaning. Play the
        audio and repeat it. Then cover the English translation
        and explain the sentence in your own words.
      </div>

      <h3>By the end of this lesson, aim to:</h3>

      <ul style={{ lineHeight: 2 }}>
        <li>Recognise and understand the key vocabulary.</li>
        <li>Explain the grammar pattern in simple terms.</li>
        <li>Build new sentences using the model examples.</li>
        <li>Follow the conversation and respond naturally.</li>
        <li>Express the same ideas using your own information.</li>
      </ul>

      <h3>Start with these sentences</h3>

      {examples.slice(0, 3).map((example, index) => (
        <div key={index} style={styles.panel}>
          <h3 style={{ color: '#087e83' }}>{example[0]}</h3>
          <p>{example[1]}</p>
          {audio(example[0])}
        </div>
      ))}
    </>
  );

  /* =========================================================
     VOCABULARY
  ========================================================= */

  const renderVocabulary = () => {
    const card = vocabulary.length
      ? vocabulary[flashcardIndex % vocabulary.length]
      : null;

    return (
      <>
        <h2>Vocabulary in context</h2>

        <p style={{ lineHeight: 1.8 }}>
          Learn each item with its meaning and pronunciation.
          German nouns should always be learned with their article:
          <strong> der</strong>, <strong>die</strong> or <strong>das</strong>.
          Learn verbs as useful building blocks for sentences,
          not as isolated translations.
        </p>

        <section style={{ ...styles.panel, background: '#f5fbfb' }}>
          <strong>Vocabulary progress in this lesson</strong>
          <p>{vocabulary.filter(word => masteredWords.includes(word[0])).length} of {vocabulary.length} marked as mastered · {vocabulary.filter(word => savedWords.includes(word[0])).length} saved for revision</p>
          <input
            type="search"
            value={vocabularySearch}
            onChange={event => setVocabularySearch(event.target.value)}
            placeholder="Search German words or English meanings…"
            aria-label="Search vocabulary"
            style={{ width: '100%', padding: '12px', border: '1px solid #d7e2ea', borderRadius: '9px', boxSizing: 'border-box' }}
          />
        </section>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))',
            gap: '12px'
          }}
        >
          {vocabulary.filter(word => `${word[0]} ${word[1]} ${word[2]}`.toLowerCase().includes(vocabularySearch.toLowerCase())).map((word, index) => (
            <article
              key={`${word[0]}-${index}`}
              style={{ ...styles.panel, margin: 0 }}
            >
              <h3 style={{ color: '#087e83', fontSize: '23px' }}>
                {word[0]}
              </h3>

              <p>
                <strong>Meaning:</strong> {word[1]}
              </p>

              <p>
                <strong>Pronunciation guide:</strong> {word[2]}
              </p>

              {audio(word[0])}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                <button type="button" style={styles.secondary} onClick={() => toggleSavedWord(word[0])}>
                  {savedWords.includes(word[0]) ? '★ Saved' : '☆ Save word'}
                </button>
                <button type="button" style={styles.secondary} onClick={() => toggleMasteredWord(word[0])}>
                  {masteredWords.includes(word[0]) ? '✓ Mastered' : 'Mark mastered'}
                </button>
              </div>
            </article>
          ))}
        </div>

        {card && (
          <section style={{ ...styles.panel, marginTop: '20px' }}>
            <h3>Recall and remember</h3>

            <p>
              Try to remember the meaning before revealing it.
              This is optional practice, not a scored quiz.
            </p>

            <div
              style={{
                background: '#edf7f7',
                borderRadius: '14px',
                padding: '25px',
                textAlign: 'center'
              }}
            >
              <p>
                WORD {flashcardIndex + 1} OF {vocabulary.length}
              </p>

              <h2 style={{ color: '#087e83', fontSize: '30px' }}>
                {showFlashcardAnswer ? card[1] : card[0]}
              </h2>

              {showFlashcardAnswer && (
                <p>Pronunciation: {card[2]}</p>
              )}
            </div>

            <button
              type="button"
              style={styles.button}
              onClick={() => setShowFlashcardAnswer(value => !value)}
            >
              {showFlashcardAnswer ? 'Show German' : 'Reveal meaning'}
            </button>

            <button
              type="button"
              style={styles.secondary}
              onClick={() => {
                setFlashcardIndex(
                  value => (value + 1) % vocabulary.length
                );
                setShowFlashcardAnswer(false);
              }}
            >
              Next word →
            </button>

            {audio(card[0])}
          </section>
        )}

        <p style={{ lineHeight: 1.8 }}>
          <strong>Memory tip:</strong> Say the word, listen to it,
          read it inside a sentence and connect it to a real
          situation in your life.
        </p>
      </>
    );
  };

  /* =========================================================
     GRAMMAR
  ========================================================= */

  const renderGrammar = () => (
    <>
      <h2>Grammar explained</h2>

      <p style={{ lineHeight: 1.8 }}>
        Grammar is the system that shows how words work together.
        Do not learn a rule only as a definition. Compare the
        examples, find the important words and notice how
        changing a word changes the meaning.
      </p>

      <section style={styles.panel}>
        <h3>1. The main grammar point</h3>

        <p style={{ lineHeight: 1.9, whiteSpace: 'pre-line' }}>
          {currentLesson.grammar}
        </p>
      </section>

      <section style={styles.panel}>
        <h3>2. How to study a German sentence</h3>

        <ol style={{ lineHeight: 2 }}>
          <li>
            Find the subject — who or what the sentence is about.
          </li>
          <li>
            Find the conjugated verb — the action or state.
          </li>
          <li>
            Notice the other information: object, place, time or description.
          </li>
          <li>
            Compare the German word order with the English translation.
          </li>
        </ol>

        <div
          style={{
            background: '#f0f8f8',
            padding: '14px',
            borderRadius: '8px',
            lineHeight: 1.8
          }}
        >
          In a simple German main clause, the conjugated verb
          normally takes the second position.

          <br />

          Example: <strong>Ich wohne in Malta.</strong>

          <br />

          The subject is <em>ich</em>, the verb is <em>wohne</em>,
          and the place is <em>in Malta</em>.
        </div>
      </section>

      <section style={styles.panel}>
        <h3>3. See the rule in real examples</h3>

        {examples.map((example, index) => (
          <div
            key={index}
            style={{
              padding: '12px 0',
              borderBottom: '1px solid #e5edf3'
            }}
          >
            <h3 style={{ color: '#087e83' }}>
              {example[0]}
            </h3>

            <p>{example[1]}</p>

            {audio(example[0])}
          </div>
        ))}
      </section>

      <section style={styles.panel}>
        <h3>4. Make the grammar your own</h3>

        <ol style={{ lineHeight: 2 }}>
          <li>Read one example aloud.</li>
          <li>Identify the subject and verb.</li>
          <li>Change one detail, such as a name, place or activity.</li>
          <li>Say the new sentence aloud.</li>
          <li>Write it down and check that it expresses what you mean.</li>
        </ol>
      </section>
    </>
  );

  /* =========================================================
     SENTENCE BUILDING
  ========================================================= */

  const renderSentences = () => (
    <>
      <h2>Sentence building</h2>

      <p style={{ lineHeight: 1.8 }}>
        These examples are models, not sentences to memorise
        blindly. Study the whole sentence, listen to it and
        change one part to communicate something true about yourself.
      </p>

      {examples.map((example, index) => (
        <section key={index} style={styles.panel}>
          <p style={{ color: '#627d98' }}>
            MODEL SENTENCE {index + 1}
          </p>

          <h2 style={{ color: '#087e83' }}>
            {example[0]}
          </h2>

          <p>{example[1]}</p>

          {audio(example[0])}

          <div
            style={{
              background: '#f0f8f8',
              padding: '13px',
              borderRadius: '8px'
            }}
          >
            <strong>Your turn:</strong> Keep the same structure
            but replace one detail with your own information.
          </div>
        </section>
      ))}

      <section style={styles.panel}>
        <h3>Five-step practice</h3>

        <ol style={{ lineHeight: 2 }}>
          <li>Say the model sentence.</li>
          <li>Find the subject and verb.</li>
          <li>Replace one word or phrase.</li>
          <li>Say your new sentence.</li>
          <li>Write it down.</li>
        </ol>
      </section>
    </>
  );

  /* =========================================================
     CONVERSATION
  ========================================================= */

  const renderConversation = () => (
    <>
      <h2>Everyday conversation</h2>

      <p style={{ lineHeight: 1.8 }}>
        Read the conversation from beginning to end. Notice
        how each line responds to the previous one. Understanding
        a response is just as important as knowing what to say first.
      </p>

      <section style={styles.panel}>
        <button type="button" style={styles.button} onClick={playConversation}>
          ▶ Play complete conversation
        </button>
        <button type="button" style={styles.secondary} onClick={stopAudio}>■ Stop audio</button>
        {dialogue.map((line, index) => (
          <div
            key={index}
            style={{
              padding: '13px 0',
              borderBottom: '1px solid #e5edf3'
            }}
          >
            <p style={{ color: '#627d98', fontWeight: '700' }}>
              {line[0]}
            </p>

            <h3 style={{ color: '#087e83', fontSize: '20px' }}>
              {line[1]}
            </h3>

            {audio(line[1])}
          </div>
        ))}
      </section>

      <section style={styles.panel}>
        <h3>Practise the conversation</h3>

        <ol style={{ lineHeight: 2 }}>
          <li>Listen to each line and repeat it, copying the rhythm.</li>
          <li>Read both roles aloud.</li>
          <li>Identify the question and its response.</li>
          <li>Replace names or details and perform it again.</li>
          <li>Add one extra sentence of your own.</li>
        </ol>
      </section>
    </>
  );

  /* =========================================================
     READING
  ========================================================= */

  const renderReading = () => {
    const passage = dialogue
      .map(line => `${line[0]}: ${line[1]}`)
      .join(' ');

    return (
      <>
        <h2>Reading for understanding</h2>

        <p style={{ lineHeight: 1.8 }}>
          Read the German passage slowly. First try to understand
          the general message without translating every word.
          Then listen and read again.
        </p>

        <section style={styles.panel}>
          <p style={{ color: '#627d98', fontWeight: '700' }}>
            GERMAN TEXT
          </p>

          <div style={{ fontSize: '18px', lineHeight: 2 }}>
            {dialogue.map((line, index) => (
              <div key={index} style={{ padding: '7px 0', borderBottom: '1px solid #edf2f7' }}>
                <strong>{line[0]}:</strong> {line[1]} {audio(line[1])}
              </div>
            ))}
          </div>
          {audio(passage)}
        </section>

        <section style={styles.panel}>
          <h3>Read actively</h3>

          <ul style={{ lineHeight: 2 }}>
            <li>Identify words you already know.</li>
            <li>Find the verbs and notice their position.</li>
            <li>Break longer sentences into meaningful parts.</li>
            <li>Explain the main message in English.</li>
            <li>Try to summarise it in simple German.</li>
          </ul>
        </section>

        <section style={styles.panel}>
          <h3>Sentence meanings</h3>

          {examples.map((example, index) => (
            <div key={index}>
              <strong style={{ color: '#087e83' }}>
                {example[0]}
              </strong>

              <p>{example[1]}</p>
            </div>
          ))}
        </section>
      </>
    );
  };

  /* =========================================================
     LISTENING
  ========================================================= */

  const renderListening = () => (
    <>
      <h2>Listening comprehension</h2>

      <p style={{ lineHeight: 1.8 }}>
        Train your ears to recognise the message, even if you
        do not understand every word. Listen several times with
        a different purpose each time.
      </p>

      <section style={styles.panel}>
        <h3>Three listening rounds</h3>

        <ol style={{ lineHeight: 2 }}>
          <li>
            <strong>First:</strong> Listen without reading.
            Identify the general topic.
          </li>
          <li>
            <strong>Second:</strong> Listen for familiar words,
            names, places, numbers or actions.
          </li>
          <li>
            <strong>Third:</strong> Read the text while listening.
            Notice how words sound when connected.
          </li>
        </ol>

        <h3>Listen to the passage</h3>

        <p style={{ fontSize: '20px', color: '#087e83', lineHeight: 1.9 }}>
          {currentLesson.listening}
        </p>

        {audio(currentLesson.listening)}
      </section>

      <section style={styles.panel}>
        <h3>Think about what you heard</h3>

        <p>{currentLesson.listeningQuestion}</p>
        <div style={{ display: 'grid', gap: '8px' }}>
          {(currentLesson.listeningOptions || []).map((option, index) => (
            <button key={option} type="button"
              onClick={() => setListeningChoice(index)}
              style={listeningChoice === index ? styles.button : styles.secondary}>
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>
        {listeningChoice !== null && (
          <p role="status" style={{ fontWeight: '700', color: listeningChoice === currentLesson.listeningAnswer ? '#087e83' : '#b45309' }}>
            {listeningChoice === currentLesson.listeningAnswer ? '✓ Correct! Well done.' : 'Not quite. Listen again and try once more.'}
          </p>
        )}
        <p>Listen first without reading, then choose the answer that matches what you heard.</p>
      </section>
    </>
  );

  /* =========================================================
     SPEAKING
  ========================================================= */

  const renderSpeaking = () => (
    <>
      <h2>Speaking and pronunciation</h2>

      <p style={{ lineHeight: 1.8 }}>
        Your first goal is clear communication. Listen to the
        model, repeat it, then try speaking without reading.
      </p>

      <section style={styles.panel}>
        <h3>Shadow the dialogue</h3>

        {dialogue.map((line, index) => (
          <div
            key={index}
            style={{
              padding: '12px 0',
              borderBottom: '1px solid #e5edf3'
            }}
          >
            <strong>{line[0]}</strong>

            <p style={{ fontSize: '20px', color: '#087e83' }}>
              {line[1]}
            </p>

            {audio(line[1])}

            <p style={{ color: '#627d98', fontSize: '13px' }}>
              Listen, repeat slowly, then repeat at a natural speed.
            </p>
          </div>
        ))}
      </section>

      <section style={styles.panel}>
        <h3>Speaking tasks</h3>

        {(currentLesson.speaking || []).map((task, index) => (
          <div key={index} style={{ marginBottom: '18px' }}>
            <h4>Practice {index + 1}</h4>

            <p>{task}</p>

            <p>
              Prepare two or three complete German sentences
              and say them aloud. Try not to translate every
              word from English.
            </p>
          </div>
        ))}
      </section>

      <section style={styles.panel}>
        <h3>Pronunciation routine</h3>

        <ol style={{ lineHeight: 2 }}>
          <li>Listen to the complete sentence.</li>
          <li>Repeat slowly and notice each sound.</li>
          <li>Copy the speaker's rhythm.</li>
          <li>Say it once without audio.</li>
          <li>Use the same pattern to say something about yourself.</li>
        </ol>
      </section>
    </>
  );

  /* =========================================================
     WRITING
  ========================================================= */

  const renderWriting = () => (
    <>
      <h2>Writing — express your own ideas</h2>

      <section style={styles.panel}>
        <p style={{ lineHeight: 1.8 }}>
          Start with short, clear sentences. Then connect them
          into a small paragraph. Use the grammar and vocabulary
          from this lesson. Your aim is to communicate your own meaning.
        </p>

        <h3>Your writing task</h3>

        <p>{currentLesson.writing}</p>

        <textarea
          value={writingAnswer}
          onChange={event => {
            setWritingAnswer(event.target.value);
            setWritingSaved(false);
          }}
          placeholder="Schreibe hier auf Deutsch…"
          style={styles.input}
        />

        <button
          type="button"
          style={styles.button}
          onClick={saveWriting}
        >
          Save my writing
        </button>

        {writingSaved && (
          <p style={{ color: '#087e83', fontWeight: '700' }}>
            ✓ Your writing has been saved on this device.
          </p>
        )}

        <p style={{ color: '#627d98', fontSize: '13px' }}>
          Your writing is stored locally in this browser.
        </p>

        <div
          style={{
            background: '#f0f8f8',
            padding: '13px',
            borderRadius: '8px'
          }}
        >
          <strong>Before saving, check:</strong>

          Does each sentence have a verb?
          Does the verb match the subject?
          Does each sentence begin with a capital letter
          and end with punctuation?
        </div>
      </section>
    </>
  );

  /* =========================================================
     LESSON QUIZ / RETRIEVAL PRACTICE
  ========================================================= */

  const renderAssessment = () => (
    <>
      <h2>Check what you have learned</h2>
      <p>Answer these questions after studying the lesson. You can change your answers before submitting.</p>
      {(currentLesson.quiz || []).map((question, index) => (
        <section key={index} style={styles.panel}>
          <h3>{index + 1}. {question.q}</h3>
          {question.options.map((option, optionIndex) => (
            <button key={option} type="button"
              onClick={() => { setQuizAnswers(previous => ({ ...previous, [index]: optionIndex })); setQuizSubmitted(false); }}
              style={quizAnswers[index] === optionIndex ? styles.button : styles.secondary}>
              {option}
            </button>
          ))}
          {quizSubmitted && (
            <p style={{ fontWeight: '700', color: quizAnswers[index] === question.answer ? '#087e83' : '#b45309' }}>
              {quizAnswers[index] === question.answer ? '✓ Correct' : `Correct answer: ${question.options[question.answer]}`}
            </p>
          )}
        </section>
      ))}
      <button type="button" style={styles.button} onClick={submitLessonQuiz}>Submit answers</button>
      {quizSubmitted && <h3 role="status">Your score: {quizScore} / {(currentLesson.quiz || []).length}</h3>}
    </>
  );

  /* =========================================================
     LESSON VIEW
  ========================================================= */

  const renderGoethePractice = () => (
    <>
      <h2>Goethe-Zertifikat A1 · Four-skill practice</h2>
      <p style={{ lineHeight: 1.8 }}>Practise the four A1 examination skills: listening, reading, writing and speaking. These are original practice activities inspired by common A1 task formats, not official Goethe examination papers.</p>
      {a1ExamPractice.map((task, index) => (
        <section key={index} style={{ ...styles.panel, borderLeft: '4px solid #08a6a6' }}>
          <p style={{ color: '#087e83', fontWeight: 700 }}>{task.skill} · {task.english} · TASK {index + 1}</p>
          <h3>{task.instruction}</h3>
          {task.text && <div style={{ background: '#f0f8f8', padding: 14, borderRadius: 10, lineHeight: 1.8 }}><p>{task.text}</p>{audio(task.text)}</div>}
          {task.question && <>
            <h4>{task.question}</h4>
            {task.options.map((option, optionIndex) => <label key={optionIndex} style={{ display: 'block', padding: 8 }}><input type="radio" name={`exam-${index}`} checked={examAnswers[index] === optionIndex} onChange={() => setExamAnswers(previous => ({ ...previous, [index]: optionIndex }))} /> {option}</label>)}
            <button type="button" style={styles.button} onClick={() => setExamSubmitted(previous => ({ ...previous, [index]: true }))}>Check answer</button>
            {examSubmitted[index] && <p role="status" style={{ color: examAnswers[index] === task.answer ? '#087e83' : '#b45309', fontWeight: 700 }}>{examAnswers[index] === task.answer ? 'Correct!' : 'Not quite. Try again.'} {task.explanation}</p>}
          </>}
          {task.prompt && <><p style={{ fontWeight: 700 }}>{task.prompt}</p><textarea style={styles.input} value={examWriting} onChange={event => setExamWriting(event.target.value)} placeholder="Schreibe deine Nachricht hier …" /><p>{examWriting.trim().split(/\s+/).filter(Boolean).length} words</p><h4>Writing checklist</h4><ul>{task.checklist.map(item => <li key={item}>{item}</li>)}</ul></>}
          {task.situation && <><p><strong>Situation:</strong> {task.situation}</p><ul>{task.prompts.map(item => <li key={item}>{item} {audio(item)}</li>)}</ul><h4>Model response</h4><p>{task.model}</p>{audio(task.model)}</>}
          {task.prompts && !task.situation && <><ul>{task.prompts.map(item => <li key={item}>{item} {audio(item)}</li>)}</ul><h4>Model introduction</h4><p>{task.model}</p>{audio(task.model)}</>}
        </section>
      ))}
      <section style={styles.panel}><h3>Exam preparation reminder</h3><p>Practise understanding the main message, dates, times, prices, places and personal details. In speaking tasks, answer simply and clearly. In writing tasks, use short sentences and check word order.</p></section>
    </>
  );

  const renderLesson = () => (
    <>
      <button
        type="button"
        style={styles.secondary}
        onClick={() => setView('section')}
      >
        ← Back to unit
      </button>

      <section style={{ ...styles.hero, marginTop: '18px' }}>
        <p>
          UNIT {sectionIndex + 1} · LESSON {lessonIndex + 1}
        </p>

        <h1>{currentLesson.title}</h1>

        <p>
          Take your time. Understand the language, practise it
          aloud and use it to express your own ideas.
        </p>
      </section>

      <nav
        aria-label="Lesson content"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          marginBottom: '18px'
        }}
      >
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setLessonTab(id)}
            style={
              lessonTab === id
                ? styles.button
                : styles.secondary
            }
          >
            {label}
          </button>
        ))}
      </nav>

      <section style={styles.panel}>
        {lessonTab === 'guide' && renderGuide()}
        {lessonTab === 'vocabulary' && renderVocabulary()}
        {lessonTab === 'grammar' && renderGrammar()}
        {lessonTab === 'sentences' && renderSentences()}
        {lessonTab === 'conversation' && renderConversation()}
        {lessonTab === 'reading' && renderReading()}
        {lessonTab === 'listening' && renderListening()}
        {lessonTab === 'speaking' && renderSpeaking()}
        {lessonTab === 'writing' && renderWriting()}
        {lessonTab === 'assessment' && renderAssessment()}
        {lessonTab === 'goethe' && renderGoethePractice()}
      </section>

      <section style={styles.panel}>
        <h3>Lesson progress</h3>

        <p>
          {completed
            ? '✓ You have marked this lesson as studied.'
            : 'When you have studied and practised the lesson, mark it as studied. You can return at any time.'}
        </p>

        <button
          type="button"
          style={styles.button}
          onClick={markComplete}
        >
          ✓ Mark lesson as studied
        </button>
      </section>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap'
        }}
      >
        <button
          type="button"
          style={styles.secondary}
          onClick={previousLesson}
        >
          ← Previous lesson
        </button>

        <button
          type="button"
          style={styles.button}
          onClick={nextLesson}
        >
          Next lesson →
        </button>
      </div>
    </>
  );

  /* =========================================================
     MAIN RENDER
  ========================================================= */

  return (
    <main style={styles.page}>
      {view === 'overview' && renderOverview()}
      {view === 'section' && renderSection()}
      {view === 'lesson' && currentLesson && renderLesson()}

      <footer
        style={{
          textAlign: 'center',
          padding: '30px 10px 10px',
          color: '#627d98',
          fontSize: '13px'
        }}
      >
        <p>
          © 2026 DeutschBridge. Your bridge to German fluency.
        </p>

        <p>Understand · Practise · Speak · Improve</p>
      </footer>
    </main>
  );
}