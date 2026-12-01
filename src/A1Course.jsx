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
          ['Ali', 'Ich möchte bitte Wasser.'],
          ['Kellner', 'Möchten Sie auch etwas essen?'],
          ['Ali', 'Ja, ich möchte Reis und Fisch.']
        ],
        listening: 'Ich möchte einen Kaffee und ein Brot, bitte.',
        listeningQuestion: 'What does the speaker want?',
        listeningOptions: ['Tea and fish', 'Coffee and bread', 'Water and rice'],
        listeningAnswer: 1,
        speaking: [
          'Name five foods in German.',
          'Say what you like to eat.',
          'Order a drink politely.'
        ],
        writing: 'Write a short restaurant dialogue ordering food and drinks.',
        quiz: [
          { q: 'What does Wasser mean?', options: ['Milk', 'Water', 'Coffee'], answer: 1 },
          { q: 'What does Brot mean?', options: ['Bread', 'Fish', 'Rice'], answer: 0 },
          { q: 'How do you say I would like?', options: ['Ich möchte', 'Ich komme', 'Ich wohne'], answer: 0 }
        ]
      },
      {
        title: 'Shopping and Prices',
        vocabulary: [
          ['kaufen', 'to buy', 'KOW-fen'],
          ['bezahlen', 'to pay', 'beh-TSAH-len'],
          ['der Preis', 'price', 'pryce'],
          ['das Geld', 'money', 'gelt'],
          ['teuer', 'expensive', 'TOY-er'],
          ['billig', 'cheap', 'BIL-likh'],
          ['der Supermarkt', 'supermarket', 'ZOO-per-markt'],
          ['die Rechnung', 'bill', 'REKH-noong'],
          ['Wie viel?', 'How much?', 'vee feel'],
          ['das kostet', 'that costs', 'dahs KOS-tet']
        ],
        grammar: 'Use Wie viel kostet ...? to ask how much something costs. Use Das kostet ... Euro to state a price.',
        examples: [
          ['Wie viel kostet das?', 'How much does that cost?'],
          ['Das kostet fünf Euro.', 'That costs five euros.'],
          ['Kann ich mit Karte bezahlen?', 'Can I pay by card?']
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
  const [lessonTab, setLessonTab] = useState('vocabulary');

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = window.localStorage.getItem('deutschbridge-a1-completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedSections, setCompletedSections] = useState(() => {
    try {
      const saved = window.localStorage.getItem('deutschbridge-a1-sections');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizType, setQuizType] = useState('lesson');

  const [listeningAnswer, setListeningAnswer] = useState(null);
  const [listeningFeedback, setListeningFeedback] = useState('');

  const [writingAnswer, setWritingAnswer] = useState('');
  const [writingSaved, setWritingSaved] = useState(false);

  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState(false);

  const [audioStatus, setAudioStatus] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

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

  const isLessonCompleted = (section, lesson) =>
    completedLessons.includes(`${section}-${lesson}`);

  useEffect(() => {
    safeWrite(
      'deutschbridge-a1-completed',
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  useEffect(() => {
    safeWrite(
      'deutschbridge-a1-sections',
      JSON.stringify(completedSections)
    );
  }, [completedSections]);

  useEffect(() => {
    return () => {
      if (
        typeof window !== 'undefined' &&
        window.speechSynthesis
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /* =========================================================
     AUDIO SYSTEM
  ========================================================= */

  const stopAudio = () => {
    if (
      typeof window !== 'undefined' &&
      window.speechSynthesis
    ) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
    setAudioStatus('Audio stopped.');
  };

  const speak = (text) => {
    if (!text) return;

    if (
      typeof window === 'undefined' ||
      !window.speechSynthesis ||
      !window.SpeechSynthesisUtterance
    ) {
      setAudioStatus(
        'Your browser does not support German audio. Please try Chrome or Edge.'
      );
      return;
    }

    const speech = window.speechSynthesis;

    speech.cancel();

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.85;
    utterance.pitch = 1;

    const chooseVoice = () => {
      const voices = speech.getVoices();

      const germanVoice = voices.find(
        (voice) => voice.lang?.toLowerCase() === 'de-de'
      ) || voices.find(
        (voice) => voice.lang?.toLowerCase().startsWith('de')
      );

      if (germanVoice) {
        utterance.voice = germanVoice;
      }
    };

    chooseVoice();

    utterance.onstart = () => {
      setIsSpeaking(true);
      setAudioStatus('Playing German pronunciation...');
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setAudioStatus('Audio finished.');
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setAudioStatus(
        'Audio could not play. Check that your device has speech voices enabled.'
      );
    };

    setAudioStatus('Preparing German audio...');

    speech.resume();

    // Some browsers load their available voices after the page opens.
    if (speech.getVoices().length === 0) {
      speech.addEventListener?.('voiceschanged', chooseVoice, {
        once: true
      });

      window.setTimeout(() => {
        if (!speech.speaking) {
          speech.speak(utterance);
        }
      }, 300);
    } else {
      speech.speak(utterance);
    }
  };

  /* =========================================================
     NAVIGATION
  ========================================================= */

  const startLesson = (section, lesson) => {
    setSectionIndex(section);
    setLessonIndex(lesson);
    setLessonTab('vocabulary');

    setFlashcardIndex(0);
    setShowFlashcardAnswer(false);

    setListeningAnswer(null);
    setListeningFeedback('');

    setWritingAnswer('');
    setWritingSaved(false);

    setSelectedAnswer(null);
    setAudioStatus('');

    const savedWritingKey = `deutschbridge-a1-writing-${section}-${lesson}`;

    try {
      const savedWriting = window.localStorage.getItem(savedWritingKey);
      setWritingAnswer(savedWriting || '');
    } catch {
      setWritingAnswer('');
    }

    setView('lesson');
  };

  const markLessonComplete = () => {
    if (!completedLessons.includes(lessonKey)) {
      setCompletedLessons((previous) => [
        ...previous,
        lessonKey
      ]);
    }
  };

  const startQuiz = (type) => {
    setQuizType(type);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizFinished(false);
    setSelectedAnswer(null);
    setView('quiz');
  };

  const nextLesson = () => {
    const lessons = currentSection.lessons || [];

    if (lessonIndex < lessons.length - 1) {
      startLesson(sectionIndex, lessonIndex + 1);
      return;
    }

    if (sectionIndex < courseSections.length - 1) {
      startLesson(sectionIndex + 1, 0);
      return;
    }

    setView('overview');
  };

  const previousLesson = () => {
    if (lessonIndex > 0) {
      startLesson(sectionIndex, lessonIndex - 1);
      return;
    }

    if (sectionIndex > 0) {
      const previousSection = courseSections[sectionIndex - 1];
      const lastLessonIndex = (previousSection.lessons?.length || 1) - 1;

      startLesson(sectionIndex - 1, lastLessonIndex);
      return;
    }

    setView('overview');
  };

  /* =========================================================
     QUIZ DATA AND ANSWER HANDLING
  ========================================================= */

  const getLessonQuestions = () => currentLesson?.quiz || [];

  const getSectionQuestions = () =>
    currentSection?.assessment ||
    currentSection?.sectionQuiz ||
    currentSection?.quiz ||
    [];

  const questions =
    quizType === 'section'
      ? getSectionQuestions()
      : getLessonQuestions();

  const getCorrectAnswer = (question) => {
    if (typeof question.correctAnswer === 'number') {
      return question.correctAnswer;
    }

    if (typeof question.answer === 'number') {
      return question.answer;
    }

    if (typeof question.correct === 'number') {
      return question.correct;
    }

    return 0;
  };

  const answerQuestion = (answerIndex) => {
    if (selectedAnswer !== null || !questions[quizIndex]) return;

    setSelectedAnswer(answerIndex);

    const correctAnswer = getCorrectAnswer(questions[quizIndex]);
    const isCorrect = answerIndex === correctAnswer;

    if (isCorrect) {
      setQuizScore((score) => score + 1);
    }

    window.setTimeout(() => {
      if (quizIndex < questions.length - 1) {
        setQuizIndex((index) => index + 1);
        setSelectedAnswer(null);
      } else {
        setQuizFinished(true);
      }
    }, 650);
  };

  const finishQuiz = () => {
    const passed =
      quizType === 'section'
        ? quizScore >= 3
        : quizScore >= 2;

    if (passed) {
      if (quizType === 'lesson') {
        markLessonComplete();
      } else {
        setCompletedSections((previous) =>
          previous.includes(sectionIndex)
            ? previous
            : [...previous, sectionIndex]
        );
      }
    }
  };

  useEffect(() => {
    if (quizFinished) {
      finishQuiz();
    }
  }, [quizFinished]);

  /* =========================================================
     WRITING
  ========================================================= */

  const saveWriting = () => {
    const key = `deutschbridge-a1-writing-${sectionIndex}-${lessonIndex}`;

    const saved = safeWrite(key, writingAnswer);

    setWritingSaved(saved);

    if (saved) {
      window.setTimeout(() => setWritingSaved(false), 2500);
    }
  };

  /* =========================================================
     REUSABLE UI
  ========================================================= */

  const buttonStyle = styles.button;
  const secondaryStyle = styles.secondary;

  const renderAudioControls = (text) => (
    <div style={{ marginTop: '12px' }}>
      <button
        type="button"
        style={buttonStyle}
        onClick={() => speak(text)}
      >
        🔊 Listen
      </button>

      {isSpeaking && (
        <button
          type="button"
          style={secondaryStyle}
          onClick={stopAudio}
        >
          ■ Stop audio
        </button>
      )}

      {audioStatus && (
        <p
          role="status"
          aria-live="polite"
          style={{
            fontSize: '13px',
            color: '#087e83',
            marginTop: '8px'
          }}
        >
          {audioStatus}
        </p>
      )}
    </div>
  );

  const renderOverview = () => (
    <>
      <section style={styles.hero}>
        <p style={{ color: '#8de0d9', fontWeight: '700', margin: 0 }}>
          DEUTSCHBRIDGE · BEGINNER PROGRAMME
        </p>

        <h1 style={{ fontSize: '32px', margin: '12px 0' }}>
          German A1 Course
        </h1>

        <p style={{ lineHeight: 1.7 }}>
          Build your German foundation through vocabulary, grammar,
          listening, speaking, writing and quizzes.
        </p>

        <div style={{ marginTop: '22px' }}>
          <strong>{progress}% completed</strong>

          <div
            style={{
              height: '10px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '20px',
              marginTop: '10px',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: '#8de0d9',
                borderRadius: '20px',
                transition: 'width 0.3s ease'
              }}
            />
          </div>

          <p style={{ marginBottom: 0 }}>
            {completedLessons.length} of {totalLessons} lessons completed
          </p>
        </div>
      </section>

      <section style={styles.panel}>
        <h2>Your A1 learning journey</h2>

        <p>
          Complete the lessons in order. Each lesson contains
          vocabulary, grammar, listening, speaking and writing practice.
          You can return to completed lessons whenever you want.
        </p>
      </section>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px'
        }}
      >
        {courseSections.map((section, index) => {
          const lessonCount = section.lessons?.length || 0;

          const completedCount = (section.lessons || []).filter(
            (_, lessonPosition) =>
              isLessonCompleted(index, lessonPosition)
          ).length;

          const sectionComplete =
            lessonCount > 0 && completedCount === lessonCount;

          return (
            <section key={section.id || index} style={styles.panel}>
              <p
                style={{
                  color: '#08a6a6',
                  fontWeight: '700',
                  marginBottom: '8px'
                }}
              >
                SECTION {index + 1}
              </p>

              <h3 style={{ marginTop: 0 }}>{section.title}</h3>

              <p>
                {completedCount} of {lessonCount} lessons completed
              </p>

              <div
                style={{
                  height: '7px',
                  background: '#edf2f5',
                  borderRadius: '20px',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${
                      lessonCount
                        ? (completedCount / lessonCount) * 100
                        : 0
                    }%`,
                    background: '#08a6a6'
                  }}
                />
              </div>

              {sectionComplete && (
                <p style={{ color: '#087e83', fontWeight: '700' }}>
                  ✓ Lessons completed
                </p>
              )}

              <button
                type="button"
                style={buttonStyle}
                onClick={() => {
                  setSectionIndex(index);
                  setView('section');
                }}
              >
                Open section →
              </button>
            </section>
          );
        })}
      </div>
    </>
  );

  const renderSection = () => (
    <>
      <button
        type="button"
        style={secondaryStyle}
        onClick={() => setView('overview')}
      >
        ← Back to A1 overview
      </button>

      <section style={{ ...styles.hero, marginTop: '18px' }}>
        <p style={{ color: '#8de0d9', fontWeight: '700' }}>
          SECTION {sectionIndex + 1} OF {courseSections.length}
        </p>

        <h1>{currentSection.title}</h1>

        <p>
          Complete the lessons and take the section assessment
          to check your understanding.
        </p>
      </section>

      <section style={styles.panel}>
        <h2>Lessons</h2>

        {(currentSection.lessons || []).map((lesson, index) => (
          <div
            key={lesson.id || index}
            style={{
              borderBottom: '1px solid #e5edf3',
              padding: '15px 0'
            }}
          >
            <h3 style={{ marginTop: 0 }}>
              {index + 1}. {lesson.title}
            </h3>

            <p>
              {isLessonCompleted(sectionIndex, index)
                ? '✓ Completed'
                : 'Not completed yet'}
            </p>

            <button
              type="button"
              style={buttonStyle}
              onClick={() => startLesson(sectionIndex, index)}
            >
              {isLessonCompleted(sectionIndex, index)
                ? 'Review lesson'
                : 'Start lesson'}
            </button>
          </div>
        ))}
      </section>

      <section style={styles.panel}>
        <h2>Section assessment</h2>

        <p>
          Test what you have learned in this section.
          You need at least 3 correct answers to pass.
        </p>

        {completedSections.includes(sectionIndex) && (
          <p style={{ color: '#087e83', fontWeight: '700' }}>
            ✓ Assessment passed
          </p>
        )}

        <button
          type="button"
          style={buttonStyle}
          onClick={() => startQuiz('section')}
        >
          Start section assessment →
        </button>
      </section>
    </>
  );

  /* =========================================================
     LESSON TABS
  ========================================================= */

  const tabs = [
    'vocabulary',
    'grammar',
    'listening',
    'speaking',
    'writing'
  ];

  const renderVocabulary = () => {
    const vocabulary = currentLesson.vocabulary || [];

    const safeIndex =
      vocabulary.length > 0
        ? flashcardIndex % vocabulary.length
        : 0;

    const currentCard = vocabulary[safeIndex];

    return (
      <>
        <h2>Vocabulary</h2>

        <p>
          Learn the German words, their English meanings and
          pronunciation guides.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px'
          }}
        >
          {vocabulary.map((word, index) => (
            <article
              key={`${word[0]}-${index}`}
              style={{
                ...styles.panel,
                marginBottom: 0
              }}
            >
              <h3 style={{ color: '#087e83', fontSize: '23px' }}>
                {word[0]}
              </h3>

              <p>
                <strong>English:</strong> {word[1]}
              </p>

              <p>
                <strong>Pronunciation:</strong> {word[2]}
              </p>

              {renderAudioControls(word[0])}
            </article>
          ))}
        </div>

        <section style={{ ...styles.panel, marginTop: '20px' }}>
          <h3>Vocabulary flashcards</h3>

          {currentCard ? (
            <>
              <div
                style={{
                  background: '#edf7f7',
                  borderRadius: '14px',
                  padding: '30px 15px',
                  textAlign: 'center',
                  minHeight: '130px'
                }}
              >
                <p style={{ color: '#087e83', fontWeight: '700' }}>
                  CARD {safeIndex + 1} OF {vocabulary.length}
                </p>

                <h2 style={{ fontSize: '30px' }}>
                  {showFlashcardAnswer
                    ? currentCard[1]
                    : currentCard[0]}
                </h2>

                {showFlashcardAnswer && (
                  <p>{currentCard[2]}</p>
                )}
              </div>

              <div style={{ textAlign: 'center', marginTop: '15px' }}>
                <button
                  type="button"
                  style={buttonStyle}
                  onClick={() =>
                    setShowFlashcardAnswer((shown) => !shown)
                  }
                >
                  {showFlashcardAnswer
                    ? 'Show German'
                    : 'Reveal meaning'}
                </button>

                <button
                  type="button"
                  style={secondaryStyle}
                  onClick={() => {
                    setFlashcardIndex(
                      (safeIndex + 1) % vocabulary.length
                    );
                    setShowFlashcardAnswer(false);
                  }}
                >
                  Next card →
                </button>
              </div>
            </>
          ) : (
            <p>No flashcards are available for this lesson.</p>
          )}
        </section>
      </>
    );
  };

  const renderGrammar = () => (
    <>
      <h2>Grammar lesson</h2>

      <section style={styles.panel}>
        <p style={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
          {currentLesson.grammar}
        </p>
      </section>

      <h3>Examples</h3>

      {(currentLesson.examples || []).map((example, index) => (
        <section key={index} style={styles.panel}>
          <h3 style={{ color: '#087e83' }}>{example[0]}</h3>
          <p>{example[1]}</p>
          {renderAudioControls(example[0])}
        </section>
      ))}
    </>
  );

  const renderListening = () => {
    const listeningText =
      currentLesson.listening ||
      currentLesson.listeningPrompt ||
      '';

    const options = currentLesson.listeningOptions || [];

    const correctAnswer =
      currentLesson.listeningAnswer ??
      currentLesson.listeningCorrectAnswer ??
      0;

    return (
      <>
        <h2>Listening practice</h2>

        <section style={styles.panel}>
          <p>
            Listen carefully to the German dialogue or sentence.
            Then answer the question below.
          </p>

          {renderAudioControls(listeningText)}

          <h3 style={{ marginTop: '25px' }}>
            {currentLesson.listeningQuestion}
          </h3>

          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              disabled={listeningAnswer !== null}
              onClick={() => {
                setListeningAnswer(index);

                setListeningFeedback(
                  index === correctAnswer
                    ? 'Correct! Well done.'
                    : 'Not quite. Listen again and try to understand the sentence.'
                );
              }}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                margin: '10px 0',
                padding: '13px',
                borderRadius: '10px',
                border: '1px solid #d6e5eb',
                background:
                  listeningAnswer === index
                    ? index === correctAnswer
                      ? '#dff5e8'
                      : '#fde8e8'
                    : '#ffffff',
                cursor:
                  listeningAnswer === null
                    ? 'pointer'
                    : 'default'
              }}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}

          {listeningFeedback && (
            <p
              role="status"
              style={{
                fontWeight: '700',
                color:
                  listeningAnswer === correctAnswer
                    ? '#087e83'
                    : '#b54747'
              }}
            >
              {listeningFeedback}
            </p>
          )}

          {listeningAnswer !== null && (
            <button
              type="button"
              style={secondaryStyle}
              onClick={() => {
                setListeningAnswer(null);
                setListeningFeedback('');
              }}
            >
              Try again
            </button>
          )}
        </section>
      </>
    );
  };

  const renderSpeaking = () => (
    <>
      <h2>Speaking practice</h2>

      <section style={styles.panel}>
        <p>
          Practise speaking aloud. Listen to the German sentences
          first, then repeat them.
        </p>

        {(currentLesson.dialogue || []).map((line, index) => (
          <div
            key={index}
            style={{
              padding: '13px 0',
              borderBottom: '1px solid #e5edf3'
            }}
          >
            <strong>{line[0]}</strong>

            <p style={{ fontSize: '19px', marginBottom: '5px' }}>
              {line[1]}
            </p>

            {renderAudioControls(line[1])}
          </div>
        ))}
      </section>

      <section style={styles.panel}>
        <h3>Your speaking tasks</h3>

        {(currentLesson.speaking || []).map((task, index) => (
          <div key={index} style={{ marginBottom: '18px' }}>
            <p>
              <strong>Task {index + 1}:</strong> {task}
            </p>

            {typeof task === 'string' && renderAudioControls(task)}
          </div>
        ))}
      </section>
    </>
  );

  const renderWriting = () => (
    <>
      <h2>Writing practice</h2>

      <section style={styles.panel}>
        <p>
          Complete the writing task in German. Write your answer
          in the space below.
        </p>

        <h3>{currentLesson.writing}</h3>

        <textarea
          value={writingAnswer}
          onChange={(event) => {
            setWritingAnswer(event.target.value);
            setWritingSaved(false);
          }}
          placeholder="Write your German answer here..."
          style={styles.input}
        />

        <button
          type="button"
          style={buttonStyle}
          onClick={saveWriting}
        >
          Save my writing
        </button>

        {writingSaved && (
          <p style={{ color: '#087e83', fontWeight: '700' }}>
            ✓ Your writing has been saved on this device.
          </p>
        )}

        <p style={{ fontSize: '13px', color: '#627d98' }}>
          Your writing is stored locally in this browser.
        </p>
      </section>
    </>
  );

  /* =========================================================
     LESSON VIEW
  ========================================================= */

  const renderLesson = () => (
    <>
      <button
        type="button"
        style={secondaryStyle}
        onClick={() => setView('section')}
      >
        ← Back to section
      </button>

      <section style={{ ...styles.hero, marginTop: '18px' }}>
        <p style={{ color: '#8de0d9', fontWeight: '700' }}>
          SECTION {sectionIndex + 1} · LESSON {lessonIndex + 1}
        </p>

        <h1>{currentLesson.title}</h1>

        <p>
          Work through each learning activity before taking
          the lesson quiz.
        </p>
      </section>

      <nav
        aria-label="Lesson activities"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '7px',
          marginBottom: '20px'
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setLessonTab(tab);
              setListeningAnswer(null);
              setListeningFeedback('');
            }}
            style={{
              ...(
                lessonTab === tab
                  ? buttonStyle
                  : secondaryStyle
              ),
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      <section style={styles.panel}>
        {lessonTab === 'vocabulary' && renderVocabulary()}
        {lessonTab === 'grammar' && renderGrammar()}
        {lessonTab === 'listening' && renderListening()}
        {lessonTab === 'speaking' && renderSpeaking()}
        {lessonTab === 'writing' && renderWriting()}
      </section>

      <section style={styles.panel}>
        <h3>Lesson progress</h3>

        {isLessonCompleted(sectionIndex, lessonIndex) ? (
          <p style={{ color: '#087e83', fontWeight: '700' }}>
            ✓ You have completed this lesson.
          </p>
        ) : (
          <p>
            Complete the lesson and pass its quiz to record your progress.
          </p>
        )}

        <button
          type="button"
          style={buttonStyle}
          onClick={() => startQuiz('lesson')}
        >
          Take lesson quiz →
        </button>
      </section>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <button
          type="button"
          style={secondaryStyle}
          onClick={previousLesson}
        >
          ← Previous lesson
        </button>

        <button
          type="button"
          style={secondaryStyle}
          onClick={nextLesson}
        >
          Next lesson →
        </button>
      </div>
    </>
  );

  /* =========================================================
     QUIZ VIEW
  ========================================================= */

  const renderQuiz = () => {
    const question = questions[quizIndex];

    if (!questions.length) {
      return (
        <section style={styles.panel}>
          <h2>Quiz unavailable</h2>
          <p>
            There are no questions available in this quiz yet.
          </p>

          <button
            type="button"
            style={buttonStyle}
            onClick={() =>
              setView(quizType === 'section' ? 'section' : 'lesson')
            }
          >
            Return to lesson
          </button>
        </section>
      );
    }

    if (quizFinished) {
      const passed =
        quizType === 'section'
          ? quizScore >= 3
          : quizScore >= 2;

      return (
        <section style={styles.panel}>
          <div style={styles.hero}>
            <p style={{ color: '#8de0d9', fontWeight: '700' }}>
              QUIZ RESULTS
            </p>

            <h1>{passed ? 'Well done!' : 'Keep practising!'}</h1>

            <h2>
              {quizScore} / {questions.length} correct
            </h2>

            <p>
              {passed
                ? 'You passed this assessment.'
                : 'You did not reach the pass mark this time. Review the lesson and try again.'}
            </p>
          </div>

          <button
            type="button"
            style={buttonStyle}
            onClick={() => {
              if (passed && quizType === 'lesson') {
                markLessonComplete();
              }

              if (passed && quizType === 'section') {
                setCompletedSections((previous) =>
                  previous.includes(sectionIndex)
                    ? previous
                    : [...previous, sectionIndex]
                );
              }

              setView(
                quizType === 'section'
                  ? 'section'
                  : 'lesson'
              );
            }}
          >
            Continue →
          </button>

          {!passed && (
            <button
              type="button"
              style={secondaryStyle}
              onClick={() => startQuiz(quizType)}
            >
              Try again
            </button>
          )}
        </section>
      );
    }

    const options = question.options || [];
    const correctAnswer = getCorrectAnswer(question);

    return (
      <>
        <button
          type="button"
          style={secondaryStyle}
          onClick={() =>
            setView(quizType === 'section' ? 'section' : 'lesson')
          }
        >
          ← Exit quiz
        </button>

        <section style={{ ...styles.hero, marginTop: '18px' }}>
          <p style={{ color: '#8de0d9', fontWeight: '700' }}>
            {quizType === 'section'
              ? 'SECTION ASSESSMENT'
              : 'LESSON QUIZ'}
          </p>

          <h1>Test your German</h1>

          <p>
            Question {quizIndex + 1} of {questions.length}
          </p>
        </section>

        <section style={styles.panel}>
          <div
            style={{
              height: '7px',
              background: '#edf2f5',
              borderRadius: '20px',
              overflow: 'hidden',
              marginBottom: '25px'
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${
                  ((quizIndex + 1) / questions.length) * 100
                }%`,
                background: '#08a6a6'
              }}
            />
          </div>

          <h2>
            {question.question}
          </h2>

          {options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === correctAnswer;

            let background = '#ffffff';

            if (selectedAnswer !== null && isCorrect) {
              background = '#dff5e8';
            } else if (isSelected && !isCorrect) {
              background = '#fde8e8';
            }

            return (
              <button
                key={index}
                type="button"
                disabled={selectedAnswer !== null}
                onClick={() => answerQuestion(index)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '15px',
                  margin: '10px 0',
                  borderRadius: '10px',
                  border: '1px solid #d6e5eb',
                  background,
                  cursor:
                    selectedAnswer === null
                      ? 'pointer'
                      : 'default',
                  fontSize: '15px'
                }}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            );
          })}
        </section>
      </>
    );
  };

  /* =========================================================
     MAIN RENDER
  ========================================================= */

  return (
    <main style={styles.page}>
      {view === 'overview' && renderOverview()}
      {view === 'section' && renderSection()}
      {view === 'lesson' && currentLesson && renderLesson()}
      {view === 'quiz' && renderQuiz()}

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
        <p>Learn · Practise · Speak · Improve</p>
      </footer>
    </main>
  );
}