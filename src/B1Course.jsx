import { useState, useEffect } from 'react';
import './App.css';

/* =========================================================
   DEUTSCHBRIDGE — B1 GERMAN COURSE
   8 SECTIONS | 16 LESSONS | GOETHE B1 PREPARATION
========================================================= */

const courseSections = [
  {
    title: 'Personal Experiences and Relationships',
    subtitle: 'Persönliche Erfahrungen und Beziehungen',
    description: 'Talk about experiences, friendships, relationships and personal development.',
    lessons: [
      {
        title: 'Talking About Life Experiences',
        vocabulary: [
          ['die Erfahrung', 'experience'],
          ['die Erinnerung', 'memory'],
          ['die Entscheidung', 'decision'],
          ['sich erinnern', 'to remember'],
          ['erleben', 'to experience'],
          ['die Veränderung', 'change'],
          ['inzwischen', 'meanwhile / by now'],
          ['damals', 'at that time'],
        ],
        grammar: {
          title: 'Perfekt and Präteritum',
          explanation: 'The Perfekt is commonly used when talking about past experiences. The Präteritum is especially common with sein, haben and modal verbs.',
          examples: [
            ['Ich habe viele interessante Menschen kennengelernt.', 'I have met many interesting people.'],
            ['Früher war ich sehr schüchtern.', 'I used to be very shy.'],
            ['Ich musste früh aufstehen.', 'I had to get up early.'],
          ],
        },
        dialogue: [
          ['Wie war deine Kindheit?', 'What was your childhood like?'],
          ['Meine Kindheit war sehr schön. Ich habe viel Zeit mit meiner Familie verbracht.', 'My childhood was very nice. I spent a lot of time with my family.'],
          ['Was hat sich seitdem verändert?', 'What has changed since then?'],
          ['Ich bin selbstständiger geworden und habe viele neue Erfahrungen gemacht.', 'I have become more independent and gained many new experiences.'],
        ],
        reading: [
          ['Als ich jünger war, wollte ich immer im Ausland leben. Nach meinem Studium bekam ich die Möglichkeit, in einem anderen Land zu arbeiten. Am Anfang war alles neu und manchmal schwierig. Mit der Zeit lernte ich die Sprache und fand neue Freunde. Heute bin ich froh, dass ich diese Entscheidung getroffen habe.', 'When I was younger, I always wanted to live abroad. After my studies, I got the opportunity to work in another country. At first everything was new and sometimes difficult. Over time, I learned the language and made new friends. Today I am glad that I made this decision.'],
        ],
        listening: [
          ['Ich habe vor drei Jahren meine Heimat verlassen. Am Anfang hatte ich große Schwierigkeiten mit der Sprache. Aber ich habe jeden Tag geübt und inzwischen fühle ich mich viel sicherer.', 'I left my home country three years ago. At first I had great difficulties with the language. But I practised every day and now I feel much more confident.'],
        ],
        speaking: [
          'Erzählen Sie von einer wichtigen Erfahrung in Ihrem Leben.',
          'Was hat sich in Ihrem Leben in den letzten Jahren verändert?',
          'Welche Entscheidung war besonders wichtig für Sie?',
        ],
        writing: {
          prompt: 'Schreiben Sie eine E-Mail an einen Freund. Erzählen Sie von einer wichtigen Erfahrung in Ihrem Leben und erklären Sie, warum diese Erfahrung wichtig war.',
          model: 'Hallo Daniel,\n\nich möchte dir von einer wichtigen Erfahrung erzählen. Vor zwei Jahren bin ich in ein anderes Land gezogen. Am Anfang war es nicht einfach, weil ich eine neue Sprache lernen musste.\n\nMit der Zeit habe ich neue Freunde gefunden und viele interessante Dinge erlebt. Diese Erfahrung hat mich selbstständiger gemacht.\n\nViele Grüße',
        },
        quiz: [
          { question: 'What does "die Erfahrung" mean?', options: ['Experience', 'Decision', 'Memory'], answer: 0 },
          { question: 'Choose the correct sentence.', options: ['Ich habe viele Menschen kennengelernt.', 'Ich habe viele Menschen kennenlernen.', 'Ich bin viele Menschen kennengelernt.'], answer: 0 },
          { question: 'What does "inzwischen" mean?', options: ['Yesterday', 'By now', 'Tomorrow'], answer: 1 },
        ],
      },
      {
        title: 'Friendships and Relationships',
        vocabulary: [
          ['die Freundschaft', 'friendship'],
          ['das Vertrauen', 'trust'],
          ['die Unterstützung', 'support'],
          ['der Streit', 'argument'],
          ['sich verstehen', 'to get along'],
          ['sich verlassen auf', 'to rely on'],
          ['ehrlich', 'honest'],
          ['zuverlässig', 'reliable'],
        ],
        grammar: {
          title: 'Reflexive Verbs with Prepositions',
          explanation: 'Some German verbs are used with reflexive pronouns and fixed prepositions.',
          examples: [
            ['Ich interessiere mich für Musik.', 'I am interested in music.'],
            ['Sie kümmert sich um ihre Familie.', 'She takes care of her family.'],
            ['Wir sprechen oft über unsere Probleme.', 'We often talk about our problems.'],
          ],
        },
        dialogue: [
          ['Was ist dir bei einer Freundschaft wichtig?', 'What is important to you in a friendship?'],
          ['Für mich sind Vertrauen und Ehrlichkeit besonders wichtig.', 'Trust and honesty are particularly important to me.'],
          ['Was machst du, wenn du Streit mit einem Freund hast?', 'What do you do when you have an argument with a friend?'],
          ['Ich versuche, ruhig zu bleiben und über das Problem zu sprechen.', 'I try to stay calm and talk about the problem.'],
        ],
        reading: [
          ['Eine gute Freundschaft braucht Zeit und Vertrauen. Freunde sollten ehrlich miteinander sprechen und sich gegenseitig unterstützen. Natürlich gibt es manchmal Streit. Wichtig ist aber, dass beide Personen bereit sind, eine Lösung zu finden.', 'A good friendship needs time and trust. Friends should speak honestly with each other and support one another. Of course, arguments sometimes happen. What matters is that both people are willing to find a solution.'],
        ],
        listening: [
          ['Meine beste Freundin kenne ich schon seit zehn Jahren. Wir sehen uns nicht jeden Tag, aber wir telefonieren regelmäßig. Wenn ich ein Problem habe, kann ich mich immer auf sie verlassen.', 'I have known my best friend for ten years. We do not see each other every day, but we speak on the phone regularly. When I have a problem, I can always rely on her.'],
        ],
        speaking: [
          'Was macht eine gute Freundschaft aus?',
          'Wie lösen Sie Konflikte mit anderen Menschen?',
          'Wie wichtig ist Vertrauen in einer Beziehung?',
        ],
        writing: {
          prompt: 'Schreiben Sie einem Freund eine E-Mail. Beschreiben Sie, was eine gute Freundschaft für Sie bedeutet.',
          model: 'Hallo Anna,\n\nfür mich bedeutet eine gute Freundschaft vor allem Vertrauen und Ehrlichkeit. Ein guter Freund sollte zuhören und helfen, wenn man Probleme hat.\n\nNatürlich kann es manchmal Meinungsverschiedenheiten geben. Wichtig ist, dass man offen darüber spricht.\n\nViele Grüße',
        },
        quiz: [
          { question: 'What does "das Vertrauen" mean?', options: ['Trust', 'Argument', 'Support'], answer: 0 },
          { question: 'Complete: Ich interessiere mich ___ Sport.', options: ['an', 'für', 'mit'], answer: 1 },
          { question: 'What does "zuverlässig" mean?', options: ['Angry', 'Reliable', 'Lazy'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Work and Professional Life',
    subtitle: 'Arbeit und Berufsleben',
    description: 'Discuss employment, applications, working conditions and professional goals.',
    lessons: [
      {
        title: 'Job Applications and Interviews',
        vocabulary: [
          ['die Bewerbung', 'application'],
          ['der Lebenslauf', 'CV'],
          ['das Vorstellungsgespräch', 'job interview'],
          ['die Berufserfahrung', 'professional experience'],
          ['die Fähigkeit', 'ability'],
          ['die Voraussetzung', 'requirement'],
          ['sich bewerben', 'to apply'],
          ['die Stelle', 'position'],
        ],
        grammar: {
          title: 'Subordinate Clauses with weil and obwohl',
          explanation: 'In subordinate clauses introduced by weil and obwohl, the conjugated verb moves to the end.',
          examples: [
            ['Ich suche eine neue Stelle, weil ich mehr Erfahrung sammeln möchte.', 'I am looking for a new position because I want to gain more experience.'],
            ['Obwohl ich wenig Erfahrung habe, bin ich motiviert.', 'Although I have little experience, I am motivated.'],
            ['Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', 'I am learning German because I want to work in Germany.'],
          ],
        },
        dialogue: [
          ['Warum interessieren Sie sich für diese Stelle?', 'Why are you interested in this position?'],
          ['Weil die Aufgaben gut zu meinen Fähigkeiten passen.', 'Because the tasks match my abilities well.'],
          ['Welche Erfahrungen haben Sie?', 'What experience do you have?'],
          ['Ich habe bereits mehrere Jahre im technischen Bereich gearbeitet.', 'I have already worked in the technical field for several years.'],
        ],
        reading: [
          ['Viele Unternehmen erwarten heute nicht nur eine gute Ausbildung, sondern auch praktische Erfahrungen. Bewerber sollten ihre Fähigkeiten klar darstellen und sich gut auf das Vorstellungsgespräch vorbereiten. Pünktlichkeit und eine freundliche Kommunikation sind ebenfalls wichtig.', 'Many companies today expect not only good education but also practical experience. Applicants should clearly present their abilities and prepare well for the job interview. Punctuality and friendly communication are also important.'],
        ],
        listening: [
          ['Guten Tag, mein Name ist Thomas Müller. Ich habe Ihre Stellenanzeige im Internet gesehen und möchte mich als IT-Mitarbeiter bewerben. Ich habe fünf Jahre Berufserfahrung und arbeite gerne im Team.', 'Good day, my name is Thomas Müller. I saw your job advertisement online and would like to apply as an IT employee. I have five years of professional experience and enjoy working in a team.'],
        ],
        speaking: [
          'Beschreiben Sie Ihren bisherigen beruflichen Werdegang.',
          'Welche Fähigkeiten sind in Ihrem Beruf wichtig?',
          'Warum möchten Sie bei einem internationalen Unternehmen arbeiten?',
        ],
        writing: {
          prompt: 'Sie haben eine interessante Stellenanzeige gefunden. Schreiben Sie eine Bewerbung per E-Mail und erklären Sie, warum Sie für die Stelle geeignet sind.',
          model: 'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Stellenanzeige gelesen. Hiermit möchte ich mich für die ausgeschriebene Stelle bewerben.\n\nIch habe bereits Berufserfahrung und arbeite zuverlässig und selbstständig. Außerdem bin ich motiviert, neue Fähigkeiten zu lernen.\n\nÜber eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen.\n\nMit freundlichen Grüßen',
        },
        quiz: [
          { question: 'What does "der Lebenslauf" mean?', options: ['CV', 'Contract', 'Salary'], answer: 0 },
          { question: 'Where is the verb in a weil-clause?', options: ['First position', 'Second position', 'At the end'], answer: 2 },
          { question: 'What does "sich bewerben" mean?', options: ['To resign', 'To apply', 'To earn'], answer: 1 },
        ],
      },
      {
        title: 'Work-Life Balance',
        vocabulary: [
          ['die Arbeitszeit', 'working hours'],
          ['die Überstunden', 'overtime'],
          ['der Urlaub', 'holiday'],
          ['die Belastung', 'pressure / burden'],
          ['die Freizeit', 'free time'],
          ['die Vereinbarkeit', 'compatibility'],
          ['sich erholen', 'to recover'],
          ['flexibel', 'flexible'],
        ],
        grammar: {
          title: 'Konjunktiv II for Wishes and Suggestions',
          explanation: 'Konjunktiv II is used to express wishes, polite requests and hypothetical situations.',
          examples: [
            ['Ich würde gerne weniger arbeiten.', 'I would like to work less.'],
            ['An deiner Stelle würde ich Urlaub nehmen.', 'If I were you, I would take a holiday.'],
            ['Könnten Sie mir bitte helfen?', 'Could you please help me?'],
          ],
        },
        dialogue: [
          ['Arbeitest du oft am Wochenende?', 'Do you often work at weekends?'],
          ['Leider ja. Ich mache manchmal Überstunden.', 'Unfortunately, yes. I sometimes work overtime.'],
          ['Was machst du in deiner Freizeit?', 'What do you do in your free time?'],
          ['Ich treibe Sport, lese Bücher und verbringe Zeit mit meiner Familie.', 'I exercise, read books and spend time with my family.'],
        ],
        reading: [
          ['Eine gute Work-Life-Balance ist für viele Menschen wichtig. Wer ständig arbeitet, kann schnell müde und unzufrieden werden. Deshalb sollte man regelmäßig Pausen machen und genügend Zeit für Familie und Hobbys einplanen.', 'A good work-life balance is important for many people. Anyone who works constantly can quickly become tired and dissatisfied. Therefore, people should take regular breaks and plan enough time for family and hobbies.'],
        ],
        listening: [
          ['Ich arbeite normalerweise von acht bis siebzehn Uhr. Zweimal pro Woche arbeite ich von zu Hause aus. Das ist sehr praktisch, weil ich dadurch Zeit spare und meine Familie öfter sehen kann.', 'I normally work from eight until five. Twice a week I work from home. This is very convenient because I save time and can see my family more often.'],
        ],
        speaking: [
          'Wie wichtig ist Freizeit für Sie?',
          'Welche Vorteile hat Homeoffice?',
          'Wie kann man Stress am Arbeitsplatz reduzieren?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Beitrag in einem Internetforum zum Thema Work-Life-Balance. Nennen Sie Ihre Meinung und Beispiele.',
          model: 'Ich finde eine gute Work-Life-Balance sehr wichtig. Viele Menschen arbeiten heute zu viel und haben deshalb wenig Zeit für ihre Familie.\n\nMeiner Meinung nach sollten Arbeitgeber flexible Arbeitszeiten anbieten. Außerdem ist es wichtig, regelmäßig Pausen zu machen.\n\nSo können Menschen gesünder und zufriedener leben.',
        },
        quiz: [
          { question: 'What does "die Überstunden" mean?', options: ['Overtime', 'Holidays', 'Salary'], answer: 0 },
          { question: 'Which sentence is a polite request?', options: ['Du hilfst mir.', 'Könnten Sie mir helfen?', 'Ich half dir.'], answer: 1 },
          { question: 'What does "sich erholen" mean?', options: ['To apply', 'To recover', 'To complain'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Education and Learning',
    subtitle: 'Bildung und Lernen',
    description: 'Talk about education, learning methods, qualifications and lifelong learning.',
    lessons: [
      {
        title: 'Learning and Education',
        vocabulary: [
          ['die Ausbildung', 'vocational training'],
          ['das Studium', 'university studies'],
          ['die Weiterbildung', 'further education'],
          ['die Prüfung', 'examination'],
          ['die Kenntnisse', 'knowledge'],
          ['die Herausforderung', 'challenge'],
          ['sich verbessern', 'to improve'],
          ['teilnehmen an', 'to participate in'],
        ],
        grammar: {
          title: 'Infinitive Clauses with zu',
          explanation: 'The infinitive with zu is used after certain verbs and expressions.',
          examples: [
            ['Ich versuche, jeden Tag Deutsch zu lernen.', 'I try to learn German every day.'],
            ['Es ist wichtig, regelmäßig zu üben.', 'It is important to practise regularly.'],
            ['Sie hat vor, im Ausland zu studieren.', 'She plans to study abroad.'],
          ],
        },
        dialogue: [
          ['Wie lernst du am liebsten?', 'How do you prefer to learn?'],
          ['Ich lerne am liebsten mit Videos und praktischen Übungen.', 'I prefer learning with videos and practical exercises.'],
          ['Möchtest du noch eine Weiterbildung machen?', 'Would you like to do further training?'],
          ['Ja, ich möchte meine beruflichen Kenntnisse verbessern.', 'Yes, I would like to improve my professional knowledge.'],
        ],
        reading: [
          ['Lebenslanges Lernen wird immer wichtiger. Viele Berufe verändern sich durch neue Technologien. Deshalb müssen Arbeitnehmer regelmäßig neue Kenntnisse erwerben. Onlinekurse bieten eine flexible Möglichkeit, sich weiterzubilden.', 'Lifelong learning is becoming increasingly important. Many professions are changing because of new technologies. Therefore, employees must regularly acquire new knowledge. Online courses offer a flexible way to continue learning.'],
        ],
        listening: [
          ['Ich mache seit drei Monaten einen Onlinekurs. Der Kurs ist flexibel und ich kann lernen, wann ich Zeit habe. Am Ende bekomme ich ein Zertifikat.', 'I have been taking an online course for three months. The course is flexible and I can study whenever I have time. At the end, I receive a certificate.'],
        ],
        speaking: [
          'Welche Lernmethoden finden Sie besonders effektiv?',
          'Warum ist Weiterbildung wichtig?',
          'Welche Vorteile haben Onlinekurse?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag über die Vorteile und Nachteile von Onlinekursen.',
          model: 'Onlinekurse sind heutzutage sehr beliebt. Ein großer Vorteil ist, dass man flexibel lernen kann. Man braucht nur einen Computer und eine Internetverbindung.\n\nEin Nachteil ist jedoch, dass man weniger direkten Kontakt zu anderen Teilnehmern hat.\n\nMeiner Meinung nach sind Onlinekurse eine gute Ergänzung zum normalen Unterricht.',
        },
        quiz: [
          { question: 'What does "die Weiterbildung" mean?', options: ['Further education', 'School holiday', 'Homework'], answer: 0 },
          { question: 'Complete: Ich versuche, Deutsch ___ lernen.', options: ['zu', 'an', 'für'], answer: 0 },
          { question: 'What does "die Herausforderung" mean?', options: ['Certificate', 'Challenge', 'Knowledge'], answer: 1 },
        ],
      },
      {
        title: 'Examinations and Future Goals',
        vocabulary: [
          ['das Ziel', 'goal'],
          ['die Vorbereitung', 'preparation'],
          ['die Leistung', 'performance'],
          ['der Erfolg', 'success'],
          ['die Note', 'grade'],
          ['die Voraussetzung', 'requirement'],
          ['bestehen', 'to pass'],
          ['durchfallen', 'to fail'],
        ],
        grammar: {
          title: 'Relative Clauses',
          explanation: 'Relative clauses give additional information about a person or thing. The verb goes to the end.',
          examples: [
            ['Das ist der Lehrer, der mir geholfen hat.', 'That is the teacher who helped me.'],
            ['Ich lese ein Buch, das sehr interessant ist.', 'I am reading a book that is very interesting.'],
            ['Die Prüfung, die ich morgen schreibe, ist wichtig.', 'The exam that I am taking tomorrow is important.'],
          ],
        },
        dialogue: [
          ['Hast du dich gut auf die Prüfung vorbereitet?', 'Have you prepared well for the exam?'],
          ['Ja, ich habe jeden Tag zwei Stunden gelernt.', 'Yes, I studied two hours every day.'],
          ['Was möchtest du nach der Prüfung machen?', 'What would you like to do after the exam?'],
          ['Ich möchte eine Weiterbildung beginnen.', 'I would like to start further training.'],
        ],
        reading: [
          ['Wer ein wichtiges Ziel erreichen möchte, braucht einen guten Plan. Es hilft, große Aufgaben in kleinere Schritte zu teilen. Außerdem sollte man regelmäßig überprüfen, ob man Fortschritte macht.', 'Anyone who wants to achieve an important goal needs a good plan. It helps to divide large tasks into smaller steps. You should also regularly check whether you are making progress.'],
        ],
        listening: [
          ['Meine Deutschprüfung findet nächsten Monat statt. Ich bereite mich mit Modelltests vor und übe besonders das Hörverstehen. Ich hoffe, dass ich die Prüfung bestehe.', 'My German exam takes place next month. I am preparing with practice tests and particularly practising listening comprehension. I hope that I pass the exam.'],
        ],
        speaking: [
          'Welche persönlichen Ziele möchten Sie erreichen?',
          'Wie bereiten Sie sich auf eine wichtige Prüfung vor?',
          'Was bedeutet Erfolg für Sie?',
        ],
        writing: {
          prompt: 'Schreiben Sie einem Freund eine E-Mail über eine Prüfung, auf die Sie sich vorbereiten.',
          model: 'Hallo Peter,\n\nnächsten Monat habe ich eine wichtige Deutschprüfung. Deshalb lerne ich jeden Tag und mache regelmäßig Modelltests.\n\nBesonders das Hörverstehen finde ich schwierig. Trotzdem bin ich optimistisch und hoffe, dass ich die Prüfung bestehe.\n\nViele Grüße',
        },
        quiz: [
          { question: 'What does "bestehen" mean in an exam context?', options: ['To pass', 'To prepare', 'To forget'], answer: 0 },
          { question: 'Where does the verb go in a relative clause?', options: ['At the end', 'First position', 'Second position'], answer: 0 },
          { question: 'What does "das Ziel" mean?', options: ['Grade', 'Goal', 'Failure'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Health and Lifestyle',
    subtitle: 'Gesundheit und Lebensstil',
    description: 'Discuss healthy habits, medical appointments, sport and wellbeing.',
    lessons: [
      {
        title: 'Healthy Living',
        vocabulary: [
          ['die Ernährung', 'nutrition'],
          ['die Bewegung', 'physical activity'],
          ['die Gewohnheit', 'habit'],
          ['die Gesundheit', 'health'],
          ['die Krankheit', 'illness'],
          ['ausgewogen', 'balanced'],
          ['vermeiden', 'to avoid'],
          ['sich ernähren', 'to eat / nourish oneself'],
        ],
        grammar: {
          title: 'Passive Voice in the Present',
          explanation: 'The passive is formed with werden plus the past participle.',
          examples: [
            ['Das Essen wird frisch zubereitet.', 'The food is freshly prepared.'],
            ['Die Patienten werden untersucht.', 'The patients are examined.'],
            ['In diesem Fitnessstudio wird viel Sport gemacht.', 'A lot of sport is done in this gym.'],
          ],
        },
        dialogue: [
          ['Was machst du, um gesund zu bleiben?', 'What do you do to stay healthy?'],
          ['Ich gehe regelmäßig spazieren und esse viel Gemüse.', 'I go walking regularly and eat lots of vegetables.'],
          ['Treibst du auch Sport?', 'Do you also do sport?'],
          ['Ja, ich gehe dreimal pro Woche ins Fitnessstudio.', 'Yes, I go to the gym three times a week.'],
        ],
        reading: [
          ['Ein gesunder Lebensstil besteht nicht nur aus Sport. Auch eine ausgewogene Ernährung und ausreichend Schlaf sind wichtig. Experten empfehlen, täglich aktiv zu sein und stark verarbeitete Lebensmittel möglichst zu vermeiden.', 'A healthy lifestyle does not consist of sport alone. A balanced diet and sufficient sleep are also important. Experts recommend being active every day and avoiding highly processed foods whenever possible.'],
        ],
        listening: [
          ['Seit einem Jahr achte ich mehr auf meine Gesundheit. Ich esse weniger Fast Food und koche öfter zu Hause. Außerdem fahre ich mit dem Fahrrad zur Arbeit.', 'For a year now, I have been paying more attention to my health. I eat less fast food and cook at home more often. I also cycle to work.'],
        ],
        speaking: [
          'Was bedeutet ein gesunder Lebensstil für Sie?',
          'Welche Sportarten machen Sie gern?',
          'Welche Gewohnheiten möchten Sie verändern?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag zum Thema Gesundheit und Bewegung.',
          model: 'Meiner Meinung nach ist Bewegung sehr wichtig für die Gesundheit. Man muss nicht jeden Tag ins Fitnessstudio gehen. Schon ein Spaziergang kann helfen.\n\nAußerdem sollte man auf eine ausgewogene Ernährung achten und genug schlafen.\n\nIch versuche deshalb, mich jeden Tag ein bisschen zu bewegen.',
        },
        quiz: [
          { question: 'What does "die Ernährung" mean?', options: ['Nutrition', 'Illness', 'Exercise'], answer: 0 },
          { question: 'Complete the passive: Das Essen ___ frisch zubereitet.', options: ['wird', 'hat', 'ist zu'], answer: 0 },
          { question: 'What does "vermeiden" mean?', options: ['To improve', 'To avoid', 'To recommend'], answer: 1 },
        ],
      },
      {
        title: 'Doctor Visits and Medical Advice',
        vocabulary: [
          ['der Termin', 'appointment'],
          ['die Untersuchung', 'examination'],
          ['die Beschwerden', 'symptoms / complaints'],
          ['das Rezept', 'prescription'],
          ['die Behandlung', 'treatment'],
          ['die Versicherung', 'insurance'],
          ['verschreiben', 'to prescribe'],
          ['sich ausruhen', 'to rest'],
        ],
        grammar: {
          title: 'Modal Verbs in the Past',
          explanation: 'Modal verbs in the past are commonly used with the infinitive at the end of the sentence.',
          examples: [
            ['Ich musste zum Arzt gehen.', 'I had to go to the doctor.'],
            ['Sie konnte nicht arbeiten.', 'She could not work.'],
            ['Wir sollten mehr Wasser trinken.', 'We should drink more water.'],
          ],
        },
        dialogue: [
          ['Was fehlt Ihnen?', 'What is wrong with you?'],
          ['Ich habe seit drei Tagen starke Kopfschmerzen.', 'I have had a bad headache for three days.'],
          ['Haben Sie schon Medikamente genommen?', 'Have you already taken medication?'],
          ['Ja, aber die Schmerzen sind noch da.', 'Yes, but the pain is still there.'],
        ],
        reading: [
          ['Wenn man krank ist, sollte man rechtzeitig einen Arzttermin vereinbaren. Beim Arzt ist es wichtig, die Beschwerden genau zu beschreiben. Nach der Untersuchung erklärt der Arzt, welche Behandlung notwendig ist.', 'When you are ill, you should arrange a doctor appointment in good time. At the doctor, it is important to describe the symptoms precisely. After the examination, the doctor explains which treatment is necessary.'],
        ],
        listening: [
          ['Guten Morgen. Ich möchte einen Termin vereinbaren. Ich habe seit gestern Fieber und fühle mich sehr schwach. Am besten könnte ich morgen Vormittag kommen.', 'Good morning. I would like to make an appointment. I have had a fever since yesterday and feel very weak. Ideally, I could come tomorrow morning.'],
        ],
        speaking: [
          'Wie vereinbaren Sie einen Arzttermin?',
          'Welche Informationen sollte man dem Arzt geben?',
          'Was machen Sie, wenn Sie krank sind?',
        ],
        writing: {
          prompt: 'Schreiben Sie eine E-Mail an Ihren Arbeitgeber. Erklären Sie, dass Sie krank sind und nicht zur Arbeit kommen können.',
          model: 'Sehr geehrte Frau Schneider,\n\nleider bin ich heute krank und kann deshalb nicht zur Arbeit kommen. Ich habe bereits einen Arzttermin vereinbart.\n\nSobald ich weiß, wann ich wieder arbeiten kann, informiere ich Sie.\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen',
        },
        quiz: [
          { question: 'What does "der Termin" mean?', options: ['Appointment', 'Treatment', 'Insurance'], answer: 0 },
          { question: 'Complete: Ich ___ zum Arzt gehen.', options: ['musste', 'müssen', 'gemusst'], answer: 0 },
          { question: 'What does "verschreiben" mean?', options: ['To examine', 'To prescribe', 'To rest'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Travel and Environment',
    subtitle: 'Reisen und Umwelt',
    description: 'Discuss holidays, public transport, environmental protection and sustainable living.',
    lessons: [
      {
        title: 'Travel and Holidays',
        vocabulary: [
          ['die Unterkunft', 'accommodation'],
          ['die Reiseplanung', 'travel planning'],
          ['die Verspätung', 'delay'],
          ['die Sehenswürdigkeit', 'tourist attraction'],
          ['die Buchung', 'booking'],
          ['der Ausflug', 'excursion'],
          ['sich beschweren', 'to complain'],
          ['empfehlen', 'to recommend'],
        ],
        grammar: {
          title: 'Two-way Prepositions',
          explanation: 'Two-way prepositions use the accusative for direction and the dative for location.',
          examples: [
            ['Ich fahre in die Stadt.', 'I am going into the city.'],
            ['Ich bin in der Stadt.', 'I am in the city.'],
            ['Wir gehen auf den Bahnhof.', 'We are going onto the station area.'],
          ],
        },
        dialogue: [
          ['Wohin möchtest du in den Urlaub fahren?', 'Where would you like to go on holiday?'],
          ['Ich würde gerne nach Österreich fahren.', 'I would like to go to Austria.'],
          ['Hast du schon eine Unterkunft gebucht?', 'Have you already booked accommodation?'],
          ['Ja, ich habe ein kleines Hotel im Stadtzentrum gefunden.', 'Yes, I found a small hotel in the city centre.'],
        ],
        reading: [
          ['Viele Menschen reisen gern, um neue Kulturen kennenzulernen. Bei der Reiseplanung sollte man nicht nur den Preis beachten, sondern auch die Lage der Unterkunft und die Verkehrsmöglichkeiten. Eine gute Vorbereitung kann viele Probleme vermeiden.', 'Many people enjoy travelling to discover new cultures. When planning a trip, one should consider not only the price but also the location of accommodation and transport options. Good preparation can prevent many problems.'],
        ],
        listening: [
          ['Unser Zug hatte gestern eine Verspätung von fast einer Stunde. Deshalb haben wir unseren Anschluss verpasst. Zum Glück hat uns die Bahn eine andere Verbindung angeboten.', 'Our train was delayed by almost an hour yesterday. Therefore, we missed our connection. Fortunately, the railway offered us another connection.'],
        ],
        speaking: [
          'Beschreiben Sie Ihren schönsten Urlaub.',
          'Wie planen Sie eine Reise?',
          'Welche Vorteile hat es, mit dem Zug zu reisen?',
        ],
        writing: {
          prompt: 'Schreiben Sie eine Beschwerde an ein Hotel. Beschreiben Sie Probleme während Ihres Aufenthalts.',
          model: 'Sehr geehrte Damen und Herren,\n\nich habe letzte Woche drei Nächte in Ihrem Hotel verbracht. Leider war ich mit meinem Aufenthalt nicht zufrieden.\n\nDas Zimmer war nicht sauber und die Heizung funktionierte nicht. Außerdem war das Frühstück sehr teuer.\n\nIch bitte Sie um eine Rückmeldung.\n\nMit freundlichen Grüßen',
        },
        quiz: [
          { question: 'What does "die Unterkunft" mean?', options: ['Accommodation', 'Delay', 'Excursion'], answer: 0 },
          { question: 'Complete: Ich fahre ___ die Stadt.', options: ['in', 'im', 'der'], answer: 0 },
          { question: 'What does "die Verspätung" mean?', options: ['Booking', 'Delay', 'Journey'], answer: 1 },
        ],
      },
      {
        title: 'Environmental Protection',
        vocabulary: [
          ['der Umweltschutz', 'environmental protection'],
          ['die Verschmutzung', 'pollution'],
          ['der Klimawandel', 'climate change'],
          ['der Abfall', 'waste'],
          ['die Nachhaltigkeit', 'sustainability'],
          ['die Energie', 'energy'],
          ['recyceln', 'to recycle'],
          ['verbrauchen', 'to consume'],
        ],
        grammar: {
          title: 'Final Clauses with damit and um...zu',
          explanation: 'Use damit when the subjects differ. Use um...zu when the subject is the same.',
          examples: [
            ['Ich fahre mit dem Fahrrad, um Energie zu sparen.', 'I ride my bicycle to save energy.'],
            ['Wir sparen Wasser, damit die Umwelt geschützt wird.', 'We save water so that the environment is protected.'],
            ['Er kauft eine Tasche, um Plastik zu vermeiden.', 'He buys a bag to avoid plastic.'],
          ],
        },
        dialogue: [
          ['Was machst du für die Umwelt?', 'What do you do for the environment?'],
          ['Ich trenne meinen Müll und benutze öffentliche Verkehrsmittel.', 'I separate my rubbish and use public transport.'],
          ['Findest du Recycling wichtig?', 'Do you think recycling is important?'],
          ['Ja, dadurch können viele Rohstoffe wiederverwendet werden.', 'Yes, many raw materials can be reused this way.'],
        ],
        reading: [
          ['Der Klimawandel ist eine große Herausforderung für die ganze Welt. Jeder Mensch kann einen kleinen Beitrag leisten. Man kann Energie sparen, weniger Plastik benutzen und öfter öffentliche Verkehrsmittel nehmen. Auch Unternehmen müssen nachhaltiger arbeiten.', 'Climate change is a major challenge for the whole world. Everyone can make a small contribution. People can save energy, use less plastic and take public transport more often. Companies must also work more sustainably.'],
        ],
        listening: [
          ['In unserer Stadt gibt es seit diesem Jahr mehr Fahrradwege. Die Stadtverwaltung möchte dadurch den Autoverkehr reduzieren und die Luftqualität verbessern.', 'In our city there have been more cycle paths since this year. The city administration wants to reduce car traffic and improve air quality.'],
        ],
        speaking: [
          'Was können Einzelpersonen für den Umweltschutz tun?',
          'Welche Umweltprobleme gibt es in Ihrer Stadt?',
          'Sollten öffentliche Verkehrsmittel günstiger sein?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag zum Thema Umweltschutz im Alltag.',
          model: 'Umweltschutz ist ein wichtiges Thema. Jeder kann etwas tun, um die Umwelt zu schützen.\n\nIch benutze zum Beispiel öffentliche Verkehrsmittel und vermeide Plastiktüten. Außerdem spare ich Wasser und Strom.\n\nIch finde, dass auch Unternehmen mehr Verantwortung übernehmen sollten.',
        },
        quiz: [
          { question: 'What does "der Klimawandel" mean?', options: ['Climate change', 'Waste', 'Energy'], answer: 0 },
          { question: 'When do we use um...zu?', options: ['When subjects are the same', 'When subjects differ', 'Only in questions'], answer: 0 },
          { question: 'What does "recyceln" mean?', options: ['To consume', 'To recycle', 'To pollute'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Technology and Media',
    subtitle: 'Technologie und Medien',
    description: 'Discuss digital communication, social media, technology and the internet.',
    lessons: [
      {
        title: 'Digital Communication',
        vocabulary: [
          ['die Nachricht', 'message'],
          ['die Anwendung', 'application'],
          ['das soziale Netzwerk', 'social network'],
          ['der Datenschutz', 'data protection'],
          ['die Verbindung', 'connection'],
          ['die Datei', 'file'],
          ['herunterladen', 'to download'],
          ['weiterleiten', 'to forward'],
        ],
        grammar: {
          title: 'Passive Voice in the Past',
          explanation: 'The passive in the past is formed using wurde or wurden plus the past participle.',
          examples: [
            ['Die Nachricht wurde gestern geschickt.', 'The message was sent yesterday.'],
            ['Die Dateien wurden heruntergeladen.', 'The files were downloaded.'],
            ['Das Problem wurde schnell gelöst.', 'The problem was solved quickly.'],
          ],
        },
        dialogue: [
          ['Benutzt du soziale Netzwerke?', 'Do you use social networks?'],
          ['Ja, aber ich achte auf meine Privatsphäre.', 'Yes, but I pay attention to my privacy.'],
          ['Wie oft bist du online?', 'How often are you online?'],
          ['Mehrmals täglich, besonders wegen meiner Arbeit.', 'Several times a day, especially because of my work.'],
        ],
        reading: [
          ['Digitale Medien erleichtern die Kommunikation. Menschen können Nachrichten senden, Informationen suchen und mit Freunden in anderen Ländern sprechen. Gleichzeitig gibt es Risiken, zum Beispiel falsche Informationen und Probleme mit dem Datenschutz.', 'Digital media make communication easier. People can send messages, search for information and talk to friends in other countries. At the same time, there are risks such as false information and data protection problems.'],
        ],
        listening: [
          ['Ich benutze mein Smartphone hauptsächlich für die Arbeit. Ich beantworte E-Mails, nehme an Videokonferenzen teil und speichere wichtige Dokumente in der Cloud.', 'I mainly use my smartphone for work. I answer emails, participate in video conferences and save important documents in the cloud.'],
        ],
        speaking: [
          'Welche digitalen Medien benutzen Sie täglich?',
          'Welche Vorteile und Nachteile haben soziale Netzwerke?',
          'Wie schützen Sie Ihre persönlichen Daten?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag über die Vor- und Nachteile sozialer Netzwerke.',
          model: 'Soziale Netzwerke sind heute sehr beliebt. Ein Vorteil ist, dass man schnell mit Freunden und Familie kommunizieren kann.\n\nAllerdings verbringen viele Menschen zu viel Zeit online. Außerdem sollte man vorsichtig mit persönlichen Daten sein.\n\nMeiner Meinung nach sollte man soziale Netzwerke bewusst nutzen.',
        },
        quiz: [
          { question: 'What does "der Datenschutz" mean?', options: ['Data protection', 'Connection', 'Application'], answer: 0 },
          { question: 'Complete: Die Nachricht ___ gestern geschickt.', options: ['wurde', 'wird', 'werden'], answer: 0 },
          { question: 'What does "herunterladen" mean?', options: ['To forward', 'To download', 'To delete'], answer: 1 },
        ],
      },
      {
        title: 'Technology in Everyday Life',
        vocabulary: [
          ['die Entwicklung', 'development'],
          ['die Erfindung', 'invention'],
          ['die Möglichkeit', 'possibility'],
          ['die Sicherheit', 'security'],
          ['die künstliche Intelligenz', 'artificial intelligence'],
          ['die Digitalisierung', 'digitalisation'],
          ['abhängig sein von', 'to depend on'],
          ['ersetzen', 'to replace'],
        ],
        grammar: {
          title: 'Adjective Endings',
          explanation: 'Adjective endings change according to gender, case and article.',
          examples: [
            ['Ein moderner Computer ist teuer.', 'A modern computer is expensive.'],
            ['Ich benutze einen neuen Laptop.', 'I use a new laptop.'],
            ['Mit einem schnellen Internetanschluss arbeite ich besser.', 'I work better with a fast internet connection.'],
          ],
        },
        dialogue: [
          ['Glaubst du, dass Technologie unser Leben verbessert?', 'Do you believe technology improves our lives?'],
          ['Ja, besonders im Bereich Kommunikation und Medizin.', 'Yes, especially in communication and medicine.'],
          ['Gibt es auch Nachteile?', 'Are there disadvantages too?'],
          ['Natürlich. Manche Menschen sind zu sehr von ihren Geräten abhängig.', 'Of course. Some people are too dependent on their devices.'],
        ],
        reading: [
          ['Technologische Entwicklungen verändern unseren Alltag. Künstliche Intelligenz kann Unternehmen helfen, schneller zu arbeiten. Gleichzeitig müssen wir darüber nachdenken, wie diese Technologien unsere Arbeitsplätze und unsere Privatsphäre beeinflussen.', 'Technological developments are changing our everyday lives. Artificial intelligence can help companies work faster. At the same time, we must think about how these technologies affect our jobs and our privacy.'],
        ],
        listening: [
          ['In Zukunft werden viele Aufgaben automatisch erledigt. Das bedeutet aber nicht, dass alle Arbeitsplätze verschwinden. Menschen müssen lernen, mit neuen Technologien zu arbeiten.', 'In the future, many tasks will be performed automatically. However, that does not mean all jobs will disappear. People must learn to work with new technologies.'],
        ],
        speaking: [
          'Wie hat Technologie Ihren Alltag verändert?',
          'Welche Berufe könnten durch künstliche Intelligenz verändert werden?',
          'Sollten Kinder früh den Umgang mit digitalen Geräten lernen?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag zum Thema Technologie im Alltag.',
          model: 'Technologie spielt in unserem Alltag eine große Rolle. Wir können einfacher kommunizieren und viele Aufgaben schneller erledigen.\n\nTrotzdem gibt es Nachteile. Viele Menschen verbringen zu viel Zeit vor Bildschirmen.\n\nIch finde, Technologie ist nützlich, wenn wir sie bewusst und verantwortungsvoll verwenden.',
        },
        quiz: [
          { question: 'What does "die Entwicklung" mean?', options: ['Development', 'Security', 'Replacement'], answer: 0 },
          { question: 'What does "künstliche Intelligenz" mean?', options: ['Artificial intelligence', 'Digital communication', 'Computer security'], answer: 0 },
          { question: 'What does "ersetzen" mean?', options: ['To develop', 'To replace', 'To depend'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Society and Everyday Challenges',
    subtitle: 'Gesellschaft und Alltag',
    description: 'Discuss housing, social issues, public services and everyday problems.',
    lessons: [
      {
        title: 'Housing and Living Conditions',
        vocabulary: [
          ['die Miete', 'rent'],
          ['der Mietvertrag', 'rental contract'],
          ['die Nebenkosten', 'additional costs'],
          ['die Nachbarschaft', 'neighbourhood'],
          ['die Wohnungssuche', 'apartment search'],
          ['die Einrichtung', 'furniture / furnishing'],
          ['umziehen', 'to move house'],
          ['kündigen', 'to terminate'],
        ],
        grammar: {
          title: 'Genitive Case',
          explanation: 'The genitive expresses possession and is often used with certain prepositions.',
          examples: [
            ['Das ist das Auto meines Vaters.', 'That is my father’s car.'],
            ['Wegen des Wetters bleiben wir zu Hause.', 'Because of the weather, we are staying home.'],
            ['Während des Urlaubs war die Wohnung leer.', 'During the holiday, the apartment was empty.'],
          ],
        },
        dialogue: [
          ['Wie findest du deine neue Wohnung?', 'How do you like your new apartment?'],
          ['Sie ist schön, aber die Miete ist ziemlich hoch.', 'It is nice, but the rent is quite high.'],
          ['Wie ist die Nachbarschaft?', 'What is the neighbourhood like?'],
          ['Sehr ruhig. Die Nachbarn sind freundlich.', 'Very quiet. The neighbours are friendly.'],
        ],
        reading: [
          ['In vielen Städten ist es schwierig geworden, eine bezahlbare Wohnung zu finden. Besonders junge Menschen und Familien haben oft Probleme. Deshalb wünschen sich viele Menschen mehr günstige Wohnungen und bessere öffentliche Verkehrsmittel.', 'In many cities it has become difficult to find affordable housing. Young people and families in particular often have problems. Therefore, many people want more affordable apartments and better public transport.'],
        ],
        listening: [
          ['Ich ziehe nächsten Monat um. Meine neue Wohnung ist kleiner, aber sie liegt näher an meinem Arbeitsplatz. Dadurch spare ich jeden Tag viel Zeit.', 'I am moving next month. My new apartment is smaller, but it is closer to my workplace. This saves me a lot of time every day.'],
        ],
        speaking: [
          'Wie sollte eine ideale Wohnung aussehen?',
          'Welche Probleme gibt es bei der Wohnungssuche?',
          'Würden Sie lieber in einer Stadt oder auf dem Land wohnen?',
        ],
        writing: {
          prompt: 'Schreiben Sie eine E-Mail an Ihren Vermieter. Informieren Sie ihn über ein Problem in Ihrer Wohnung.',
          model: 'Sehr geehrter Herr Müller,\n\nich möchte Sie darüber informieren, dass die Heizung in meiner Wohnung seit zwei Tagen nicht funktioniert.\n\nDa es momentan sehr kalt ist, wäre es wichtig, das Problem möglichst schnell zu beheben.\n\nKönnten Sie bitte einen Handwerker schicken?\n\nMit freundlichen Grüßen',
        },
        quiz: [
          { question: 'What does "die Miete" mean?', options: ['Rent', 'Neighbourhood', 'Furniture'], answer: 0 },
          { question: 'What does "umziehen" mean?', options: ['To cancel', 'To move house', 'To rent'], answer: 1 },
          { question: 'What does "wegen" usually require?', options: ['Genitive', 'Nominative', 'Accusative only'], answer: 0 },
        ],
      },
      {
        title: 'Social Problems and Public Services',
        vocabulary: [
          ['die Gesellschaft', 'society'],
          ['die Verantwortung', 'responsibility'],
          ['die Gleichberechtigung', 'equality'],
          ['die Arbeitslosigkeit', 'unemployment'],
          ['die Unterstützung', 'support'],
          ['die Behörde', 'government office / authority'],
          ['beantragen', 'to apply for'],
          ['sich engagieren', 'to get involved'],
        ],
        grammar: {
          title: 'Indirect Questions',
          explanation: 'Indirect questions are more polite. The conjugated verb moves to the end.',
          examples: [
            ['Können Sie mir sagen, wo das Amt ist?', 'Can you tell me where the office is?'],
            ['Ich möchte wissen, wann der Termin beginnt.', 'I would like to know when the appointment starts.'],
            ['Wissen Sie, ob der Bus heute fährt?', 'Do you know whether the bus is running today?'],
          ],
        },
        dialogue: [
          ['Entschuldigung, können Sie mir sagen, wo ich den Antrag abgeben kann?', 'Excuse me, can you tell me where I can submit the application?'],
          ['Ja, Sie müssen zum Büro im zweiten Stock gehen.', 'Yes, you have to go to the office on the second floor.'],
          ['Wissen Sie, ob ich einen Termin brauche?', 'Do you know whether I need an appointment?'],
          ['Ja, Sie müssen vorher einen Termin vereinbaren.', 'Yes, you have to make an appointment beforehand.'],
        ],
        reading: [
          ['Eine funktionierende Gesellschaft braucht Menschen, die Verantwortung übernehmen. Viele engagieren sich freiwillig in Vereinen oder helfen älteren Menschen. Solche Aktivitäten stärken den Zusammenhalt und verbessern das Zusammenleben.', 'A functioning society needs people who take responsibility. Many volunteer in associations or help older people. Such activities strengthen solidarity and improve community life.'],
        ],
        listening: [
          ['Ich arbeite einmal pro Woche freiwillig in einem sozialen Zentrum. Dort helfe ich Menschen, die Unterstützung bei Behördengängen oder beim Lernen brauchen.', 'I volunteer once a week at a social centre. There I help people who need support with visits to government offices or with studying.'],
        ],
        speaking: [
          'Welche sozialen Probleme sind in Ihrem Land besonders wichtig?',
          'Warum ist ehrenamtliche Arbeit wichtig?',
          'Wie können Menschen ihre Gemeinde unterstützen?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag über ehrenamtliche Arbeit und ihre Bedeutung für die Gesellschaft.',
          model: 'Ehrenamtliche Arbeit ist für die Gesellschaft sehr wichtig. Viele Menschen brauchen Unterstützung, und freiwillige Helfer können einen großen Unterschied machen.\n\nIch finde, dass jeder Mensch helfen kann, auch wenn er nur wenig Zeit hat.\n\nDurch freiwillige Arbeit lernen wir außerdem neue Menschen kennen.',
        },
        quiz: [
          { question: 'What does "die Verantwortung" mean?', options: ['Responsibility', 'Unemployment', 'Authority'], answer: 0 },
          { question: 'Where does the verb go in an indirect question?', options: ['At the end', 'First position', 'Second position'], answer: 0 },
          { question: 'What does "beantragen" mean?', options: ['To cancel', 'To apply for', 'To volunteer'], answer: 1 },
        ],
      },
    ],
  },
  {
    title: 'Opinions, Communication and Culture',
    subtitle: 'Meinungen, Kommunikation und Kultur',
    description: 'Express opinions, discuss cultural topics and communicate confidently.',
    lessons: [
      {
        title: 'Expressing Opinions and Arguments',
        vocabulary: [
          ['die Meinung', 'opinion'],
          ['das Argument', 'argument'],
          ['der Vorteil', 'advantage'],
          ['der Nachteil', 'disadvantage'],
          ['der Standpunkt', 'point of view'],
          ['die Diskussion', 'discussion'],
          ['zustimmen', 'to agree'],
          ['widersprechen', 'to disagree'],
        ],
        grammar: {
          title: 'Connectors: trotzdem, deshalb, außerdem',
          explanation: 'These connectors help you organise arguments and express relationships between ideas.',
          examples: [
            ['Es regnet. Trotzdem gehe ich spazieren.', 'It is raining. Nevertheless, I am going for a walk.'],
            ['Ich bin krank. Deshalb bleibe ich zu Hause.', 'I am ill. Therefore, I am staying home.'],
            ['Deutsch ist interessant. Außerdem ist es nützlich.', 'German is interesting. Furthermore, it is useful.'],
          ],
        },
        dialogue: [
          ['Was hältst du von Onlineunterricht?', 'What do you think about online lessons?'],
          ['Ich finde ihn praktisch, weil man von zu Hause lernen kann.', 'I find them practical because you can study from home.'],
          ['Gibt es auch Nachteile?', 'Are there disadvantages too?'],
          ['Ja, trotzdem fehlt manchmal der persönliche Kontakt.', 'Yes, nevertheless personal contact is sometimes missing.'],
        ],
        reading: [
          ['In einer Diskussion ist es wichtig, anderen Menschen zuzuhören. Man sollte seine Meinung klar erklären und gute Argumente nennen. Auch wenn man anderer Meinung ist, sollte man respektvoll bleiben.', 'In a discussion, it is important to listen to other people. One should explain their opinion clearly and give good arguments. Even if one disagrees, one should remain respectful.'],
        ],
        listening: [
          ['Ich bin der Meinung, dass öffentliche Bibliotheken weiterhin wichtig sind. Sie bieten nicht nur Bücher, sondern auch einen ruhigen Ort zum Lernen. Außerdem können Menschen dort kostenlos Informationen finden.', 'I believe that public libraries are still important. They offer not only books but also a quiet place to study. Furthermore, people can find information there free of charge.'],
        ],
        speaking: [
          'Wie drücken Sie Ihre Meinung in einer Diskussion aus?',
          'Welche Vorteile und Nachteile hat das Leben in einer Großstadt?',
          'Wie reagieren Sie, wenn jemand anderer Meinung ist?',
        ],
        writing: {
          prompt: 'Schreiben Sie einen Forumsbeitrag zu einem Thema Ihrer Wahl. Stellen Sie Ihre Meinung dar und nennen Sie Argumente.',
          model: 'Meiner Meinung nach sollten öffentliche Verkehrsmittel stärker gefördert werden.\n\nEin großer Vorteil ist, dass dadurch weniger Autos auf den Straßen fahren. Außerdem wird die Umwelt weniger belastet.\n\nNatürlich kostet der Ausbau Geld. Trotzdem finde ich, dass diese Investition wichtig ist.',
        },
        quiz: [
          { question: 'What does "der Vorteil" mean?', options: ['Advantage', 'Disagreement', 'Opinion'], answer: 0 },
          { question: 'What does "trotzdem" mean?', options: ['Therefore', 'Nevertheless', 'Because'], answer: 1 },
          { question: 'What does "zustimmen" mean?', options: ['To disagree', 'To agree', 'To discuss'], answer: 1 },
        ],
      },
      {
        title: 'Culture, Traditions and Social Life',
        vocabulary: [
          ['die Tradition', 'tradition'],
          ['die Veranstaltung', 'event'],
          ['die Feier', 'celebration'],
          ['die Kultur', 'culture'],
          ['die Gewohnheit', 'custom / habit'],
          ['die Gemeinschaft', 'community'],
          ['stattfinden', 'to take place'],
          ['teilnehmen', 'to participate'],
        ],
        grammar: {
          title: 'Adjective and Noun Combinations',
          explanation: 'Practise common adjective combinations and expressing comparisons.',
          examples: [
            ['Dieses Fest ist beliebter als das andere.', 'This festival is more popular than the other one.'],
            ['Das ist die interessanteste Veranstaltung.', 'That is the most interesting event.'],
            ['Die deutsche Kultur ist sehr vielfältig.', 'German culture is very diverse.'],
          ],
        },
        dialogue: [
          ['Welche Feste feiern Sie in Ihrem Land?', 'Which festivals do you celebrate in your country?'],
          ['Wir feiern viele traditionelle Feste mit Musik und Essen.', 'We celebrate many traditional festivals with music and food.'],
          ['Was gefällt Ihnen daran besonders?', 'What do you particularly like about them?'],
          ['Dass die ganze Familie zusammenkommt.', 'That the whole family comes together.'],
        ],
        reading: [
          ['Traditionen spielen in vielen Gesellschaften eine wichtige Rolle. Sie verbinden Generationen und vermitteln Werte. Gleichzeitig verändern sich Traditionen mit der Zeit. Besonders junge Menschen bringen oft neue Ideen und Gewohnheiten mit.', 'Traditions play an important role in many societies. They connect generations and communicate values. At the same time, traditions change over time. Young people in particular often bring new ideas and habits.'],
        ],
        listening: [
          ['Am Samstag findet in unserem Stadtzentrum ein internationales Kulturfest statt. Besucher können traditionelle Musik hören und verschiedene Gerichte probieren. Der Eintritt ist kostenlos.', 'On Saturday, an international cultural festival takes place in our city centre. Visitors can listen to traditional music and try different dishes. Admission is free.'],
        ],
        speaking: [
          'Welche Traditionen sind in Ihrem Land besonders wichtig?',
          'Warum sind kulturelle Veranstaltungen wichtig?',
          'Welche kulturellen Unterschiede haben Sie erlebt?',
        ],
        writing: {
          prompt: 'Schreiben Sie eine E-Mail an einen deutschen Freund und erzählen Sie von einem traditionellen Fest in Ihrem Land.',
          model: 'Hallo Lukas,\n\nletzte Woche haben wir in meinem Land ein traditionelles Fest gefeiert. Es gab Musik, Tanz und viele verschiedene Gerichte.\n\nBesonders schön war, dass viele Familien zusammengekommen sind. Ich würde mich freuen, wenn du dieses Fest einmal erleben könntest.\n\nViele Grüße',
        },
        quiz: [
          { question: 'What does "die Veranstaltung" mean?', options: ['Event', 'Tradition', 'Community'], answer: 0 },
          { question: 'What does "stattfinden" mean?', options: ['To celebrate', 'To take place', 'To participate'], answer: 1 },
          { question: 'What does "vielfältig" mean?', options: ['Diverse', 'Expensive', 'Traditional'], answer: 0 },
        ],
      },
    ],
  },
];

/* =========================================================
   AUDIO COMPONENT
========================================================= */

function speakGerman(text) {
  if (!('speechSynthesis' in window)) {
    alert('German audio is not supported by this browser.');
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.85;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const germanVoice = voices.find(
    voice => voice.lang.toLowerCase().startsWith('de')
  );

  if (germanVoice) utterance.voice = germanVoice;

  window.speechSynthesis.speak(utterance);
}

function AudioButton({ text }) {
  return (
    <button
      type="button"
      onClick={() => speakGerman(text)}
      title="German audio abspielen"
      style={{
        border: 'none',
        background: '#e6fffa',
        color: '#087f7f',
        borderRadius: '8px',
        padding: '6px 10px',
        cursor: 'pointer',
        marginLeft: '8px',
      }}
    >
      🔊
    </button>
  );
}

function GermanText({ text, style = {} }) {
  return (
    <span style={style}>
      {text}
      <AudioButton text={text} />
    </span>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function B1Course() {
  const [view, setView] = useState('overview');
  const [sectionIndex, setSectionIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [tab, setTab] = useState('vocabulary');

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge-b1-completed') || '[]'
      );
    } catch {
      return [];
    }
  });

  const [completedSections, setCompletedSections] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge-b1-sections') || '[]'
      );
    } catch {
      return [];
    }
  });

  const [writingAnswers, setWritingAnswers] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge-b1-writing') || '{}'
      );
    } catch {
      return {};
    }
  });

  const [quizAnswers, setQuizAnswers] = useState({});
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [examAnswers, setExamAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge-b1-completed',
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge-b1-sections',
      JSON.stringify(completedSections)
    );
  }, [completedSections]);

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge-b1-writing',
      JSON.stringify(writingAnswers)
    );
  }, [writingAnswers]);

  const totalLessons = courseSections.reduce(
    (total, section) => total + section.lessons.length,
    0
  );

  const completedCount = completedLessons.length;
  const progress = Math.round((completedCount / totalLessons) * 100);

  const currentSection = courseSections[sectionIndex];
  const currentLesson = currentSection?.lessons[lessonIndex];

  const lessonKey = `${sectionIndex}-${lessonIndex}`;

  const examQuestions = [
    {
      question: 'Choose the correct sentence.',
      options: [
        'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.',
        'Ich lerne Deutsch, weil ich möchte arbeiten in Deutschland.',
        'Ich lerne Deutsch, weil in Deutschland ich arbeiten möchte.',
      ],
      answer: 0,
    },
    {
      question: 'Complete: Wenn ich mehr Zeit hätte, ___ ich mehr reisen.',
      options: ['werde', 'würde', 'bin'],
      answer: 1,
    },
    {
      question: 'What does "die Voraussetzung" mean?',
      options: ['Requirement', 'Celebration', 'Memory'],
      answer: 0,
    },
    {
      question: 'Choose the correct passive sentence.',
      options: [
        'Das Problem wurde gelöst.',
        'Das Problem hat gelöst.',
        'Das Problem wurde lösen.',
      ],
      answer: 0,
    },
    {
      question: 'Complete: Ich interessiere mich ___ Umweltschutz.',
      options: ['mit', 'für', 'an'],
      answer: 1,
    },
    {
      question: 'What does "trotzdem" mean?',
      options: ['Because', 'Therefore', 'Nevertheless'],
      answer: 2,
    },
    {
      question: 'Choose the correct relative clause.',
      options: [
        'Das ist der Mann, der hier arbeitet.',
        'Das ist der Mann, der arbeitet hier.',
        'Das ist der Mann, hier der arbeitet.',
      ],
      answer: 0,
    },
    {
      question: 'What does "die Weiterbildung" mean?',
      options: ['Further education', 'Unemployment', 'Accommodation'],
      answer: 0,
    },
    {
      question: 'Complete: Ich versuche, jeden Tag ___ lernen.',
      options: ['zu', 'für', 'mit'],
      answer: 0,
    },
    {
      question: 'Choose the correct indirect question.',
      options: [
        'Wissen Sie, wann der Bus kommt?',
        'Wissen Sie, wann kommt der Bus?',
        'Wissen Sie, wann der Bus kommt ist?',
      ],
      answer: 0,
    },
  ];

  const openLesson = (sIndex, lIndex) => {
    setSectionIndex(sIndex);
    setLessonIndex(lIndex);
    setTab('vocabulary');
    setQuizAnswers({});
    setResult(null);
    setView('lesson');
  };

  const markLessonComplete = () => {
    if (!completedLessons.includes(lessonKey)) {
      setCompletedLessons([...completedLessons, lessonKey]);
    }
  };

  const checkQuiz = () => {
    const questions = currentLesson.quiz;
    let score = 0;

    questions.forEach((question, index) => {
      if (quizAnswers[index] === question.answer) score++;
    });

    setResult({
      score,
      total: questions.length,
      passed: score / questions.length >= 0.7,
    });
  };

  const checkAssessment = () => {
    const questions = currentSection.lessons.flatMap(
      lesson => lesson.quiz
    );

    let score = 0;

    questions.forEach((question, index) => {
      if (assessmentAnswers[index] === question.answer) score++;
    });

    const passed = score / questions.length >= 0.7;

    setResult({
      score,
      total: questions.length,
      passed,
    });

    if (passed && !completedSections.includes(sectionIndex)) {
      setCompletedSections([...completedSections, sectionIndex]);
    }
  };

  const checkExam = () => {
    let score = 0;

    examQuestions.forEach((question, index) => {
      if (examAnswers[index] === question.answer) score++;
    });

    setResult({
      score,
      total: examQuestions.length,
      passed: score / examQuestions.length >= 0.7,
    });
  };

  const card = {
    background: '#ffffff',
    borderRadius: '15px',
    padding: '22px',
    boxShadow: '0 3px 14px rgba(16,42,67,0.06)',
    marginBottom: '18px',
  };

  const primaryButton = {
    background: '#08a6a6',
    color: '#ffffff',
    border: 'none',
    borderRadius: '9px',
    padding: '12px 20px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  const secondaryButton = {
    background: '#e6fffa',
    color: '#087f7f',
    border: 'none',
    borderRadius: '9px',
    padding: '11px 17px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  const tabs = [
    'vocabulary',
    'grammar',
    'dialogue',
    'reading',
    'listening',
    'speaking',
    'writing',
    'quiz',
  ];

  const tabNames = {
    vocabulary: '📖 Vocabulary',
    grammar: '📝 Grammar',
    dialogue: '💬 Dialogue',
    reading: '📚 Reading',
    listening: '🎧 Listening',
    speaking: '🎤 Speaking',
    writing: '✍️ Writing',
    quiz: '✅ Quiz',
  };

  const renderQuestions = (questions, answers, setAnswers) => (
    <div>
      {questions.map((question, index) => (
        <div key={index} style={{ ...card, border: '1px solid #e5eaf0' }}>
          <h4>
            {index + 1}. {question.question}
          </h4>

          <div style={{ display: 'grid', gap: '10px' }}>
            {question.options.map((option, optionIndex) => (
              <label
                key={optionIndex}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  borderRadius: '8px',
                  background:
                    answers[index] === optionIndex ? '#e6fffa' : '#f7fafc',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name={`question-${index}`}
                  checked={answers[index] === optionIndex}
                  onChange={() =>
                    setAnswers({
                      ...answers,
                      [index]: optionIndex,
                    })
                  }
                />

                {option}
                {/[äöüßÄÖÜ]/.test(option) || /[A-Za-z]/.test(option)
                  ? <AudioButton text={option} />
                  : null}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  /* =======================================================
     COURSE OVERVIEW
  ======================================================= */

  if (view === 'overview') {
    return (
      <div style={{ padding: '15px', color: '#102a43' }}>
        <div
          style={{
            background: 'linear-gradient(120deg,#102a43,#087f8c)',
            color: '#ffffff',
            padding: '30px',
            borderRadius: '18px',
            marginBottom: '25px',
          }}
        >
          <h1>🇩🇪 DeutschBridge B1 Course</h1>
          <h3>Intermediate German – Goethe-Zertifikat B1 Preparation</h3>

          <p>
            Develop your German communication skills and prepare
            for the Goethe B1 examination.
          </p>

          <div
            style={{
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '20px',
              height: '12px',
              overflow: 'hidden',
              marginTop: '20px',
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: '#36d1c4',
              }}
            />
          </div>

          <p>
            {completedCount} of {totalLessons} lessons completed – {progress}%
          </p>

          <button
            style={primaryButton}
            onClick={() => setView('exam')}
          >
            🎓 Goethe B1 Mock Examination
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
            gap: '15px',
            marginBottom: '25px',
          }}
        >
          {[
            ['📚', '8', 'Sections'],
            ['📖', '16', 'Lessons'],
            ['✍️', '16', 'Writing Tasks'],
            ['🎧', 'Audio', 'German Practice'],
          ].map((item, index) => (
            <div key={index} style={card}>
              <h2>{item[0]} {item[1]}</h2>
              <p>{item[2]}</p>
            </div>
          ))}
        </div>

        <h2>Course Sections</h2>

        {courseSections.map((section, index) => {
          const finished = completedSections.includes(index);

          return (
            <div key={index} style={card}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <div>
                  <h3>
                    Section {index + 1}: {section.title}
                  </h3>
                  <p>{section.subtitle}</p>
                  <p style={{ color: '#718096' }}>
                    {section.description}
                  </p>
                </div>

                <span style={{ color: finished ? '#087f7f' : '#718096' }}>
                  {finished ? '✅ Completed' : '📘 In Progress'}
                </span>
              </div>

              {section.lessons.map((lesson, lessonNumber) => {
                const key = `${index}-${lessonNumber}`;
                const done = completedLessons.includes(key);

                return (
                  <button
                    key={key}
                    onClick={() => openLesson(index, lessonNumber)}
                    style={{
                      display: 'flex',
                      width: '100%',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '14px',
                      marginTop: '10px',
                      background: '#f4f7fb',
                      border: '1px solid #e5eaf0',
                      borderRadius: '9px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: '#102a43',
                    }}
                  >
                    <span>
                      Lesson {lessonNumber + 1}: {lesson.title}
                    </span>
                    <span>{done ? '✅' : '➡️'}</span>
                  </button>
                );
              })}

              <button
                onClick={() => {
                  setSectionIndex(index);
                  setAssessmentAnswers({});
                  setResult(null);
                  setView('assessment');
                }}
                style={{ ...secondaryButton, marginTop: '15px' }}
              >
                Section Assessment
              </button>
            </div>
          );
        })}

        <div style={card}>
          <h2>🎓 Goethe B1 Examination Practice</h2>
          <p>
            Practise exam-style questions and review your performance.
          </p>
          <button
            style={primaryButton}
            onClick={() => {
              setExamAnswers({});
              setResult(null);
              setView('exam');
            }}
          >
            Start Mock Examination
          </button>
        </div>
      </div>
    );
  }

  /* =======================================================
     LESSON VIEW
  ======================================================= */

  if (view === 'lesson') {
    return (
      <div style={{ padding: '15px', color: '#102a43' }}>
        <button
          style={secondaryButton}
          onClick={() => setView('overview')}
        >
          ← Back to B1 Course
        </button>

        <div style={{ ...card, marginTop: '20px' }}>
          <p>Section {sectionIndex + 1}</p>
          <h2>{currentLesson.title}</h2>
          <p>{currentSection.title}</p>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '20px',
          }}
        >
          {tabs.map(item => (
            <button
              key={item}
              onClick={() => {
                setTab(item);
                setResult(null);
              }}
              style={{
                ...(tab === item ? primaryButton : secondaryButton),
                fontSize: '13px',
              }}
            >
              {tabNames[item]}
            </button>
          ))}
        </div>

        {tab === 'vocabulary' && (
          <div style={card}>
            <h2>📖 Vocabulary – Wortschatz</h2>
            {currentLesson.vocabulary.map((word, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  padding: '13px 5px',
                  borderBottom: '1px solid #e5eaf0',
                  gap: '10px',
                }}
              >
                <div>
                  <strong>
                    <GermanText text={word[0]} />
                  </strong>
                  <p style={{ margin: '5px 0', color: '#718096' }}>
                    {word[1]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'grammar' && (
          <div style={card}>
            <h2>📝 {currentLesson.grammar.title}</h2>
            <p>{currentLesson.grammar.explanation}</p>

            <h3>Examples – Beispiele</h3>

            {currentLesson.grammar.examples.map((example, index) => (
              <div
                key={index}
                style={{
                  padding: '15px',
                  background: '#f4f7fb',
                  borderRadius: '10px',
                  marginBottom: '12px',
                }}
              >
                <GermanText text={example[0]} />
                <p style={{ color: '#718096' }}>{example[1]}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'dialogue' && (
          <div style={card}>
            <h2>💬 Dialogue – Dialog</h2>
            {currentLesson.dialogue.map((line, index) => (
              <div
                key={index}
                style={{
                  padding: '14px',
                  background: index % 2 === 0 ? '#f4f7fb' : '#e6fffa',
                  borderRadius: '10px',
                  marginBottom: '10px',
                }}
              >
                <GermanText text={line[0]} />
                <p style={{ color: '#718096' }}>{line[1]}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'reading' && (
          <div style={card}>
            <h2>📚 Reading – Lesen</h2>
            {currentLesson.reading.map((item, index) => (
              <div key={index}>
                <p style={{ lineHeight: 2 }}>
                  <GermanText text={item[0]} />
                </p>
                <hr />
                <p style={{ color: '#718096', lineHeight: 1.8 }}>
                  <strong>English meaning:</strong> {item[1]}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === 'listening' && (
          <div style={card}>
            <h2>🎧 Listening – Hören</h2>
            <p>Listen carefully to the German passage.</p>

            {currentLesson.listening.map((item, index) => (
              <div
                key={index}
                style={{
                  background: '#f4f7fb',
                  padding: '18px',
                  borderRadius: '10px',
                  marginBottom: '15px',
                }}
              >
                <GermanText text={item[0]} />
                <details style={{ marginTop: '15px' }}>
                  <summary>Show English translation</summary>
                  <p>{item[1]}</p>
                </details>
              </div>
            ))}
          </div>
        )}

        {tab === 'speaking' && (
          <div style={card}>
            <h2>🎤 Speaking – Sprechen</h2>
            <p>Practise answering these B1 speaking questions aloud.</p>

            {currentLesson.speaking.map((question, index) => (
              <div
                key={index}
                style={{
                  padding: '15px',
                  background: '#f4f7fb',
                  borderRadius: '10px',
                  marginBottom: '12px',
                }}
              >
                <h3>{index + 1}.</h3>
                <GermanText text={question} />
              </div>
            ))}
          </div>
        )}

        {tab === 'writing' && (
          <div style={card}>
            <h2>✍️ Writing – Schreiben</h2>

            <h3>Your task</h3>
            <p>
              <GermanText text={currentLesson.writing.prompt} />
            </p>

            <textarea
              value={writingAnswers[lessonKey] || ''}
              onChange={event =>
                setWritingAnswers({
                  ...writingAnswers,
                  [lessonKey]: event.target.value,
                })
              }
              placeholder="Schreiben Sie Ihre Antwort hier..."
              style={{
                width: '100%',
                minHeight: '220px',
                padding: '15px',
                borderRadius: '10px',
                border: '1px solid #cbd5e0',
                fontSize: '15px',
                boxSizing: 'border-box',
              }}
            />

            <p style={{ color: '#718096' }}>
              Your writing is saved automatically.
            </p>

            <details>
              <summary>Show model answer – Musterantwort</summary>
              <pre
                style={{
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.8,
                  background: '#f4f7fb',
                  padding: '15px',
                  borderRadius: '10px',
                }}
              >
                {currentLesson.writing.model}
              </pre>
              <AudioButton text={currentLesson.writing.model} />
            </details>
          </div>
        )}

        {tab === 'quiz' && (
          <div style={card}>
            <h2>✅ Lesson Quiz</h2>
            <p>Test your understanding of this lesson.</p>

            {currentLesson.quiz.map((question, index) => (
              <div key={index} style={{ marginBottom: '22px' }}>
                <h4>
                  {index + 1}. {question.question}
                </h4>

                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '10px',
                      background:
                        quizAnswers[index] === optionIndex
                          ? '#e6fffa'
                          : '#f4f7fb',
                      borderRadius: '8px',
                      marginBottom: '7px',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name={`lesson-${index}`}
                      checked={quizAnswers[index] === optionIndex}
                      onChange={() =>
                        setQuizAnswers({
                          ...quizAnswers,
                          [index]: optionIndex,
                        })
                      }
                    />
                    <span style={{ marginLeft: '10px' }}>{option}</span>
                    <AudioButton text={option} />
                  </label>
                ))}
              </div>
            ))}

            <button
              style={primaryButton}
              onClick={checkQuiz}
              disabled={Object.keys(quizAnswers).length !== currentLesson.quiz.length}
            >
              Check Answers
            </button>

            {result && (
              <div style={{ ...card, marginTop: '20px' }}>
                <h3>
                  {result.passed ? '🎉 Well done!' : '📚 Keep practising!'}
                </h3>
                <p>
                  Your score: {result.score}/{result.total}
                </p>
                <p>
                  {result.passed
                    ? 'You passed this lesson quiz.'
                    : 'You need at least 70% to pass. Review the lesson and try again.'}
                </p>
                {result.passed && (
                  <button
                    style={primaryButton}
                    onClick={() => {
                      markLessonComplete();
                      setView('overview');
                    }}
                  >
                    Complete Lesson
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '10px',
            flexWrap: 'wrap',
            marginTop: '20px',
          }}
        >
          <button
            style={secondaryButton}
            onClick={() => {
              if (lessonIndex > 0) {
                openLesson(sectionIndex, lessonIndex - 1);
              } else if (sectionIndex > 0) {
                openLesson(
                  sectionIndex - 1,
                  courseSections[sectionIndex - 1].lessons.length - 1
                );
              }
            }}
          >
            ← Previous Lesson
          </button>

          <button
            style={primaryButton}
            onClick={() => {
              if (lessonIndex < currentSection.lessons.length - 1) {
                openLesson(sectionIndex, lessonIndex + 1);
              } else if (sectionIndex < courseSections.length - 1) {
                openLesson(sectionIndex + 1, 0);
              } else {
                setView('overview');
              }
            }}
          >
            Next Lesson →
          </button>
        </div>
      </div>
    );
  }

  /* =======================================================
     SECTION ASSESSMENT
  ======================================================= */

  if (view === 'assessment') {
    const questions = currentSection.lessons.flatMap(
      lesson => lesson.quiz
    );

    return (
      <div style={{ padding: '20px', color: '#102a43' }}>
        <button
          style={secondaryButton}
          onClick={() => setView('overview')}
        >
          ← Back to Course
        </button>

        <h1>Section Assessment</h1>
        <h3>{currentSection.title}</h3>
        <p>Answer all questions. You need at least 70% to pass.</p>

        {renderQuestions(
          questions,
          assessmentAnswers,
          setAssessmentAnswers
        )}

        <button
          style={primaryButton}
          disabled={Object.keys(assessmentAnswers).length !== questions.length}
          onClick={checkAssessment}
        >
          Submit Assessment
        </button>

        {result && (
          <div style={{ ...card, marginTop: '20px' }}>
            <h2>{result.passed ? '🎉 Assessment Passed!' : 'Keep Practising!'}</h2>
            <h3>Score: {result.score}/{result.total}</h3>
            <p>
              {result.passed
                ? 'You have successfully completed this section.'
                : 'You need at least 70% to pass this assessment.'}
            </p>
          </div>
        )}
      </div>
    );
  }

  /* =======================================================
     GOETHE B1 MOCK EXAM
  ======================================================= */

  if (view === 'exam') {
    return (
      <div style={{ padding: '20px', color: '#102a43' }}>
        <button
          style={secondaryButton}
          onClick={() => {
            setView('overview');
            setResult(null);
          }}
        >
          ← Back to Course
        </button>

        <div style={{ ...card, marginTop: '20px' }}>
          <h1>🎓 Goethe B1 Mock Examination</h1>
          <p>
            Practise intermediate German with exam-style questions.
          </p>

          <p>
            This practice quiz is not an official Goethe examination.
            The official B1 exam has four modules: Lesen, Hören,
            Schreiben and Sprechen.
          </p>

          <p><strong>Practice questions:</strong> 10</p>
          <p><strong>Pass mark for this practice quiz:</strong> 70%</p>
        </div>

        {renderQuestions(
          examQuestions,
          examAnswers,
          setExamAnswers
        )}

        <button
          style={primaryButton}
          disabled={Object.keys(examAnswers).length !== examQuestions.length}
          onClick={checkExam}
        >
          Submit Mock Exam
        </button>

        {result && (
          <div style={{ ...card, marginTop: '20px' }}>
            <h2>
              {result.passed ? '🎉 Practice Exam Passed!' : '📚 More Practice Needed'}
            </h2>

            <h1>{Math.round((result.score / result.total) * 100)}%</h1>
            <p>
              Correct answers: {result.score} out of {result.total}
            </p>

            <p>
              {result.passed
                ? 'Excellent work! Continue practising all four Goethe B1 modules.'
                : 'Review your lessons and try the practice examination again.'}
            </p>

            <button
              style={primaryButton}
              onClick={() => {
                setExamAnswers({});
                setResult(null);
              }}
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
}