import { useEffect, useState } from 'react';
import './App.css';

/* =========================================================
   DEUTSCHBRIDGE — B2 GERMAN COURSE
   8 SECTIONS | 16 LESSONS
   Goethe B2 Preparation
========================================================= */

const courseSections = [
  {
    id: 1,
    title: 'Society and Social Change',
    subtitle: 'Gesellschaft und sozialer Wandel',
    description: 'Discuss modern society, social responsibility and changes in everyday life.',
    lessons: [
      {
        title: 'Social Responsibility',
        subtitle: 'Gesellschaftliche Verantwortung',
        vocabulary: [
          ['die Verantwortung', 'responsibility'],
          ['die Gleichberechtigung', 'equal rights'],
          ['die Chancengleichheit', 'equal opportunities'],
          ['die Benachteiligung', 'disadvantage'],
          ['das Engagement', 'commitment'],
          ['sich einsetzen für', 'to campaign for'],
          ['die Ausgrenzung', 'exclusion'],
          ['die Solidarität', 'solidarity']
        ],
        grammar: {
          title: 'Passive Voice with Modal Verbs',
          explanation: 'In B2 German, the passive voice is often combined with modal verbs to describe duties, possibilities and obligations.',
          rules: [
            'Modal verb is conjugated in the sentence.',
            'The past participle comes before werden.',
            'The infinitive werden appears at the end.'
          ],
          examples: [
            'Soziale Probleme müssen gemeinsam gelöst werden.',
            'Benachteiligte Menschen sollten besser unterstützt werden.',
            'Neue Lösungen können entwickelt werden.'
          ]
        },
        dialogue: [
          ['A', 'Ich finde, dass jeder Mensch Verantwortung für die Gesellschaft übernehmen sollte.'],
          ['B', 'Da stimme ich dir zu. Besonders wichtig ist es, benachteiligte Menschen zu unterstützen.'],
          ['A', 'Meiner Meinung nach sollte die Regierung mehr Maßnahmen ergreifen.'],
          ['B', 'Das stimmt. Gleichzeitig muss sich aber auch jeder Einzelne engagieren.']
        ],
        reading: [
          'In einer modernen Gesellschaft spielt soziale Verantwortung eine immer wichtigere Rolle.',
          'Viele Menschen engagieren sich freiwillig, um benachteiligte Gruppen zu unterstützen.',
          'Trotzdem bestehen weiterhin soziale Unterschiede, die durch politische und gesellschaftliche Maßnahmen reduziert werden müssen.',
          'Langfristige Veränderungen können nur erreicht werden, wenn Staat, Unternehmen und Bürger zusammenarbeiten.'
        ],
        listening: [
          'Soziale Verantwortung betrifft nicht nur politische Institutionen, sondern auch jeden Einzelnen.',
          'Wer sich freiwillig engagiert, kann einen wichtigen Beitrag zur Verbesserung der Gesellschaft leisten.'
        ],
        speaking: [
          'Welche sozialen Probleme gibt es in Ihrem Heimatland?',
          'Wie können junge Menschen gesellschaftliche Verantwortung übernehmen?',
          'Sollte freiwilliges Engagement stärker gefördert werden? Begründen Sie Ihre Meinung.'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag zum Thema: Jeder Mensch sollte Verantwortung für die Gesellschaft übernehmen. Äußern Sie Ihre Meinung, nennen Sie Beispiele und schlagen Sie Lösungen vor.',
        questions: [
          {
            q: 'Was bedeutet Chancengleichheit?',
            options: ['Gleiche Möglichkeiten für alle', 'Mehr Freizeit', 'Weniger Verantwortung', 'Höhere Preise'],
            answer: 0,
            explanation: 'Chancengleichheit bedeutet, dass alle Menschen vergleichbare Möglichkeiten erhalten.'
          },
          {
            q: 'Welche Form ist Passiv mit Modalverb?',
            options: [
              'Die Probleme lösen sich.',
              'Die Probleme müssen gelöst werden.',
              'Die Probleme haben gelöst.',
              'Die Probleme werden lösen.'
            ],
            answer: 1,
            explanation: 'The correct structure is modal verb + past participle + werden.'
          }
        ]
      },
      {
        title: 'Living Together in a Diverse Society',
        subtitle: 'Zusammenleben in einer vielfältigen Gesellschaft',
        vocabulary: [
          ['die Vielfalt', 'diversity'],
          ['die Integration', 'integration'],
          ['die Toleranz', 'tolerance'],
          ['die Herkunft', 'origin'],
          ['die kulturelle Identität', 'cultural identity'],
          ['die Vorurteile', 'prejudices'],
          ['die Zugehörigkeit', 'belonging'],
          ['sich anpassen', 'to adapt']
        ],
        grammar: {
          title: 'Concessive Clauses with obwohl and dennoch',
          explanation: 'Obwohl introduces a contrast and sends the conjugated verb to the end. Dennoch connects contrasting main clauses.',
          rules: [
            'Obwohl + subject + ... + verb at the end.',
            'Dennoch is followed by the conjugated verb in position two.',
            'The two structures express an unexpected contrast.'
          ],
          examples: [
            'Obwohl Menschen unterschiedliche Kulturen haben, können sie gut zusammenleben.',
            'Die Integration ist manchmal schwierig. Dennoch lohnt sich die Mühe.',
            'Obwohl er neu im Land ist, fühlt er sich bereits zugehörig.'
          ]
        },
        dialogue: [
          ['A', 'Glaubst du, dass kulturelle Vielfalt eine Gesellschaft bereichert?'],
          ['B', 'Auf jeden Fall. Unterschiedliche Perspektiven können sehr hilfreich sein.'],
          ['A', 'Obwohl es manchmal Missverständnisse gibt?'],
          ['B', 'Ja. Dennoch können gegenseitiger Respekt und Kommunikation viele Probleme lösen.']
        ],
        reading: [
          'Kulturelle Vielfalt gehört heute zum Alltag vieler Länder.',
          'Menschen mit unterschiedlichen Hintergründen bringen neue Erfahrungen, Ideen und Perspektiven mit.',
          'Allerdings entstehen gelegentlich Missverständnisse, wenn kulturelle Unterschiede nicht verstanden werden.',
          'Deshalb sind Offenheit, Toleranz und gegenseitiger Respekt besonders wichtig.'
        ],
        listening: [
          'Eine vielfältige Gesellschaft bietet viele Möglichkeiten zum gegenseitigen Lernen.',
          'Integration funktioniert besonders gut, wenn sowohl Zugewanderte als auch die Aufnahmegesellschaft Verantwortung übernehmen.'
        ],
        speaking: [
          'Welche Vorteile hat kulturelle Vielfalt?',
          'Welche Herausforderungen können bei der Integration entstehen?',
          'Wie kann man Vorurteile abbauen?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag über kulturelle Vielfalt. Erklären Sie Vorteile und Herausforderungen und beschreiben Sie, wie Menschen besser zusammenleben können.',
        questions: [
          {
            q: 'Was bedeutet Vielfalt?',
            options: ['Unterschiedlichkeit', 'Einsamkeit', 'Arbeitslosigkeit', 'Abhängigkeit'],
            answer: 0,
            explanation: 'Vielfalt beschreibt das Vorhandensein unterschiedlicher Eigenschaften und Hintergründe.'
          },
          {
            q: 'Welcher Satz ist richtig?',
            options: [
              'Obwohl er ist müde, arbeitet er.',
              'Obwohl er müde ist, arbeitet er.',
              'Obwohl er müde, ist arbeitet er.',
              'Obwohl müde er ist, arbeitet er.'
            ],
            answer: 1,
            explanation: 'In an obwohl subordinate clause, the conjugated verb goes to the end.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Work and Professional Development',
    subtitle: 'Arbeit und berufliche Entwicklung',
    description: 'Explore modern working environments, career development and professional communication.',
    lessons: [
      {
        title: 'The Future of Work',
        subtitle: 'Die Zukunft der Arbeit',
        vocabulary: [
          ['die Arbeitsbedingungen', 'working conditions'],
          ['die Flexibilität', 'flexibility'],
          ['die Selbstständigkeit', 'self-employment'],
          ['die Weiterbildung', 'further education'],
          ['die Arbeitsbelastung', 'workload'],
          ['die Vereinbarkeit', 'compatibility'],
          ['die Digitalisierung', 'digitalisation'],
          ['die berufliche Entwicklung', 'professional development']
        ],
        grammar: {
          title: 'Extended Relative Clauses',
          explanation: 'Relative clauses provide additional information about a person, object or situation. At B2, they can include prepositions and genitive forms.',
          rules: [
            'The relative pronoun agrees in gender and number with its noun.',
            'The relative pronoun takes its case from its role in the relative clause.',
            'The conjugated verb goes to the end.'
          ],
          examples: [
            'Die Mitarbeiter, die im Homeoffice arbeiten, sparen Zeit.',
            'Das Unternehmen, bei dem ich arbeite, bietet Weiterbildung an.',
            'Der Kollege, dessen Projekt erfolgreich war, wurde befördert.'
          ]
        },
        dialogue: [
          ['A', 'Wie stellst du dir die Zukunft der Arbeit vor?'],
          ['B', 'Ich glaube, dass flexible Arbeitsmodelle immer wichtiger werden.'],
          ['A', 'Welche Vorteile bietet das Homeoffice?'],
          ['B', 'Es spart Zeit und ermöglicht eine bessere Vereinbarkeit von Beruf und Familie.']
        ],
        reading: [
          'Die Arbeitswelt verändert sich durch Digitalisierung und neue technische Entwicklungen.',
          'Viele Unternehmen ermöglichen ihren Mitarbeitern inzwischen flexible Arbeitszeiten und Homeoffice.',
          'Diese Entwicklung bietet Vorteile, kann aber auch zu einer stärkeren Trennung zwischen Arbeit und Freizeit führen.',
          'Deshalb müssen Unternehmen klare Regeln für die Zusammenarbeit entwickeln.'
        ],
        listening: [
          'Flexible Arbeitsmodelle werden in vielen Branchen immer beliebter.',
          'Allerdings ist es wichtig, dass Beschäftigte auch außerhalb der Arbeitszeit ausreichend Erholung bekommen.'
        ],
        speaking: [
          'Welche Veränderungen beobachten Sie in der Arbeitswelt?',
          'Welche Vor- und Nachteile hat Homeoffice?',
          'Wie wichtig ist Weiterbildung für die berufliche Zukunft?'
        ],
        writing: 'Schreiben Sie eine formelle E-Mail an Ihren Arbeitgeber. Bitten Sie um die Möglichkeit, teilweise im Homeoffice zu arbeiten, und begründen Sie Ihren Wunsch.',
        questions: [
          {
            q: 'Was bedeutet Weiterbildung?',
            options: ['Neue berufliche Kenntnisse erwerben', 'Den Arbeitsplatz verlassen', 'Weniger arbeiten', 'Einen Urlaub machen'],
            answer: 0,
            explanation: 'Weiterbildung bedeutet, zusätzliche Kenntnisse und Fähigkeiten zu erwerben.'
          },
          {
            q: 'Welcher Satz enthält einen korrekten Relativsatz?',
            options: [
              'Das Unternehmen, bei dem ich arbeite, ist international.',
              'Das Unternehmen, bei ich arbeite, ist international.',
              'Das Unternehmen, bei dem arbeite ich, ist international.',
              'Das Unternehmen, bei ich dem arbeite, ist international.'
            ],
            answer: 0,
            explanation: 'The preposition bei requires the dative relative pronoun dem.'
          }
        ]
      },
      {
        title: 'Professional Communication and Conflict',
        subtitle: 'Berufliche Kommunikation und Konflikte',
        vocabulary: [
          ['die Besprechung', 'meeting'],
          ['der Kompromiss', 'compromise'],
          ['die Meinungsverschiedenheit', 'difference of opinion'],
          ['die Rückmeldung', 'feedback'],
          ['die Zuständigkeit', 'responsibility'],
          ['die Verhandlung', 'negotiation'],
          ['die Zusammenarbeit', 'cooperation'],
          ['einen Vorschlag unterbreiten', 'to make a proposal']
        ],
        grammar: {
          title: 'Indirect Speech with Konjunktiv I',
          explanation: 'Konjunktiv I is frequently used in formal German to report what someone else has said without presenting it as your own statement.',
          rules: [
            'Use Konjunktiv I forms in reported speech.',
            'The verb usually remains in second position in a main clause.',
            'If Konjunktiv I is identical to the indicative form, Konjunktiv II may be used for clarity.'
          ],
          examples: [
            'Der Geschäftsführer sagt, das Unternehmen sei erfolgreich.',
            'Die Mitarbeiterin erklärt, sie habe einen Vorschlag.',
            'Er berichtet, die Besprechung finde morgen statt.'
          ]
        },
        dialogue: [
          ['A', 'Wie können wir den Konflikt im Team lösen?'],
          ['B', 'Ich würde vorschlagen, dass wir zunächst alle Beteiligten anhören.'],
          ['A', 'Das klingt sinnvoll. Anschließend könnten wir einen Kompromiss finden.'],
          ['B', 'Genau. Eine offene Kommunikation ist dabei entscheidend.']
        ],
        reading: [
          'Konflikte am Arbeitsplatz lassen sich nicht immer vermeiden.',
          'Unterschiedliche Meinungen können sogar zu besseren Ergebnissen führen, wenn alle Beteiligten respektvoll miteinander umgehen.',
          'Eine konstruktive Gesprächskultur hilft dabei, Missverständnisse zu klären und gemeinsame Lösungen zu entwickeln.'
        ],
        listening: [
          'Bei beruflichen Meinungsverschiedenheiten sollte man zunächst die Ursachen des Problems verstehen.',
          'Anschließend können verschiedene Lösungsvorschläge miteinander verglichen werden.'
        ],
        speaking: [
          'Wie gehen Sie mit Konflikten am Arbeitsplatz um?',
          'Warum ist konstruktives Feedback wichtig?',
          'Beschreiben Sie eine Situation, in der ein Kompromiss notwendig war.'
        ],
        writing: 'Schreiben Sie eine formelle Beschwerde an die Personalabteilung. Beschreiben Sie ein Problem bei der Zusammenarbeit und schlagen Sie eine Lösung vor.',
        questions: [
          {
            q: 'Was ist ein Kompromiss?',
            options: ['Eine gemeinsame Lösung', 'Eine Kündigung', 'Eine Bestrafung', 'Eine neue Arbeitsstelle'],
            answer: 0,
            explanation: 'Ein Kompromiss ist eine Lösung, bei der mehrere Seiten Zugeständnisse machen.'
          },
          {
            q: 'Welche Form ist Konjunktiv I?',
            options: ['Er sei zufrieden.', 'Er ist zufrieden.', 'Er war zufrieden.', 'Er wäre zufrieden.'],
            answer: 0,
            explanation: 'Sei is the Konjunktiv I form of sein.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Education and Knowledge',
    subtitle: 'Bildung und Wissen',
    description: 'Discuss lifelong learning, educational systems and the value of knowledge.',
    lessons: [
      {
        title: 'Lifelong Learning',
        subtitle: 'Lebenslanges Lernen',
        vocabulary: [
          ['das lebenslange Lernen', 'lifelong learning'],
          ['die Qualifikation', 'qualification'],
          ['die Kompetenz', 'competence'],
          ['die Lernmethode', 'learning method'],
          ['die Eigeninitiative', 'personal initiative'],
          ['die Fachkenntnisse', 'specialist knowledge'],
          ['die Voraussetzung', 'requirement'],
          ['sich weiterentwickeln', 'to develop further']
        ],
        grammar: {
          title: 'Nominalisation',
          explanation: 'German often uses nouns instead of verbs or adjectives to create a more formal and concise style.',
          rules: [
            'Verbs can become nouns: lernen becomes das Lernen.',
            'Adjectives can be nominalised: wichtig becomes das Wichtige.',
            'Nominalisation is common in formal and academic German.'
          ],
          examples: [
            'Regelmäßiges Lernen verbessert die Sprachkenntnisse.',
            'Beim Erlernen einer Sprache ist Geduld wichtig.',
            'Das selbstständige Arbeiten fördert die Eigeninitiative.'
          ]
        },
        dialogue: [
          ['A', 'Warum ist lebenslanges Lernen heute so wichtig?'],
          ['B', 'Weil sich die Anforderungen auf dem Arbeitsmarkt ständig verändern.'],
          ['A', 'Reicht eine abgeschlossene Ausbildung nicht mehr aus?'],
          ['B', 'In vielen Bereichen muss man seine Kenntnisse regelmäßig erweitern.']
        ],
        reading: [
          'Bildung endet nicht mit dem Abschluss einer Schule oder Universität.',
          'Durch technologische und gesellschaftliche Veränderungen müssen Menschen ihre Kenntnisse regelmäßig aktualisieren.',
          'Lebenslanges Lernen ermöglicht es, neue berufliche Chancen zu nutzen und persönliche Interessen weiterzuentwickeln.'
        ],
        listening: [
          'Viele Arbeitgeber legen großen Wert auf die Bereitschaft ihrer Mitarbeiter, Neues zu lernen.',
          'Digitale Lernplattformen ermöglichen es, sich unabhängig von Ort und Zeit weiterzubilden.'
        ],
        speaking: [
          'Welche Fähigkeiten werden in Zukunft besonders wichtig sein?',
          'Welche Lernmethoden bevorzugen Sie?',
          'Sollte Weiterbildung vom Arbeitgeber finanziert werden?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag darüber, warum lebenslanges Lernen wichtig ist. Nennen Sie persönliche Erfahrungen und konkrete Beispiele.',
        questions: [
          {
            q: 'Was bedeutet Fachkenntnisse?',
            options: ['Spezifisches Wissen in einem Bereich', 'Allgemeine Freizeitaktivitäten', 'Private Meinungen', 'Körperliche Stärke'],
            answer: 0,
            explanation: 'Fachkenntnisse sind Kenntnisse, die man in einem bestimmten Fachgebiet besitzt.'
          },
          {
            q: 'Welche Form ist eine Nominalisierung?',
            options: ['das Lernen', 'lernen wir', 'gelernt haben', 'lerne schnell'],
            answer: 0,
            explanation: 'Das Lernen is a noun formed from the verb lernen.'
          }
        ]
      },
      {
        title: 'Digital Education',
        subtitle: 'Digitale Bildung',
        vocabulary: [
          ['die Lernplattform', 'learning platform'],
          ['der Fernunterricht', 'distance learning'],
          ['die Medienkompetenz', 'media literacy'],
          ['die Selbstdisziplin', 'self-discipline'],
          ['der Zugang', 'access'],
          ['die Lerninhalte', 'learning content'],
          ['die technische Ausstattung', 'technical equipment'],
          ['die Wissensvermittlung', 'transfer of knowledge']
        ],
        grammar: {
          title: 'Infinitive Clauses with um ... zu and ohne ... zu',
          explanation: 'These structures express purpose or the absence of an accompanying action.',
          rules: [
            'Um ... zu expresses purpose.',
            'Ohne ... zu expresses an action that happens without another action.',
            'The subject is generally the same in both parts.'
          ],
          examples: [
            'Viele Menschen nutzen Lernplattformen, um neue Fähigkeiten zu erwerben.',
            'Man kann online lernen, ohne täglich zur Schule zu gehen.',
            'Er wiederholt den Stoff, um sich auf die Prüfung vorzubereiten.'
          ]
        },
        dialogue: [
          ['A', 'Lernst du lieber online oder im Klassenzimmer?'],
          ['B', 'Online zu lernen bietet mir mehr Flexibilität.'],
          ['A', 'Fehlt dir dabei nicht der direkte Kontakt zu anderen?'],
          ['B', 'Manchmal schon. Deshalb kombiniere ich beide Lernformen.']
        ],
        reading: [
          'Digitale Bildung hat in den vergangenen Jahren stark an Bedeutung gewonnen.',
          'Online-Plattformen ermöglichen einen flexiblen Zugang zu Bildungsangeboten.',
          'Allerdings verfügen nicht alle Menschen über eine ausreichende technische Ausstattung oder eine stabile Internetverbindung.',
          'Damit digitale Bildung erfolgreich ist, müssen technische und soziale Hindernisse berücksichtigt werden.'
        ],
        listening: [
          'Online-Unterricht bietet Lernenden die Möglichkeit, ihren Lernprozess selbstständiger zu gestalten.',
          'Gleichzeitig erfordert diese Lernform ein hohes Maß an Selbstdisziplin.'
        ],
        speaking: [
          'Welche Vorteile bietet digitales Lernen?',
          'Welche Probleme können beim Fernunterricht auftreten?',
          'Sollten Schulen mehr digitale Lernmittel einsetzen?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag zum Thema digitales Lernen. Vergleichen Sie Online-Unterricht mit traditionellem Unterricht.',
        questions: [
          {
            q: 'Was bedeutet Medienkompetenz?',
            options: ['Medien kritisch und sinnvoll nutzen können', 'Viele Geräte besitzen', 'Lange im Internet bleiben', 'Nachrichten vermeiden'],
            answer: 0,
            explanation: 'Medienkompetenz umfasst den kritischen und verantwortungsvollen Umgang mit Medien.'
          },
          {
            q: 'Welcher Satz drückt einen Zweck aus?',
            options: [
              'Ich lerne, um die Prüfung zu bestehen.',
              'Ich lerne, ohne die Prüfung zu bestehen.',
              'Ich lerne, obwohl die Prüfung.',
              'Ich lerne, weil die Prüfung bestehen.'
            ],
            answer: 0,
            explanation: 'Um ... zu expresses the purpose of an action.'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Environment and Sustainability',
    subtitle: 'Umwelt und Nachhaltigkeit',
    description: 'Explore climate change, sustainable lifestyles and environmental responsibility.',
    lessons: [
      {
        title: 'Climate Change and Environmental Protection',
        subtitle: 'Klimawandel und Umweltschutz',
        vocabulary: [
          ['der Klimawandel', 'climate change'],
          ['die Erderwärmung', 'global warming'],
          ['die Umweltverschmutzung', 'environmental pollution'],
          ['die erneuerbaren Energien', 'renewable energies'],
          ['der Ressourcenverbrauch', 'resource consumption'],
          ['die Emissionen', 'emissions'],
          ['die Klimaschutzmaßnahme', 'climate protection measure'],
          ['nachhaltig', 'sustainable']
        ],
        grammar: {
          title: 'Conditional Clauses with falls and sofern',
          explanation: 'Falls and sofern introduce conditions. The conjugated verb goes to the end of the subordinate clause.',
          rules: [
            'Falls means if or in case.',
            'Sofern means provided that.',
            'The subordinate clause can come first or second.'
          ],
          examples: [
            'Falls die Temperaturen weiter steigen, müssen wir handeln.',
            'Sofern alle mitmachen, können wir viel erreichen.',
            'Wir können Energie sparen, sofern wir bewusster handeln.'
          ]
        },
        dialogue: [
          ['A', 'Was können wir gegen den Klimawandel tun?'],
          ['B', 'Wir sollten weniger Energie verbrauchen und erneuerbare Energien fördern.'],
          ['A', 'Reicht individuelles Verhalten aus?'],
          ['B', 'Nein, politische Maßnahmen und internationale Zusammenarbeit sind ebenfalls notwendig.']
        ],
        reading: [
          'Der Klimawandel gehört zu den größten Herausforderungen unserer Zeit.',
          'Steigende Temperaturen führen zu häufigeren Hitzewellen, Dürren und anderen extremen Wetterereignissen.',
          'Um die Folgen zu begrenzen, müssen Treibhausgasemissionen deutlich reduziert werden.',
          'Dafür sind sowohl individuelle Entscheidungen als auch politische Maßnahmen erforderlich.'
        ],
        listening: [
          'Erneuerbare Energien spielen eine wichtige Rolle bei der Verringerung von Treibhausgasemissionen.',
          'Neben dem Ausbau von Wind- und Solarenergie ist auch ein bewusster Umgang mit Ressourcen notwendig.'
        ],
        speaking: [
          'Welche Folgen hat der Klimawandel?',
          'Wie nachhaltig ist Ihr persönlicher Lebensstil?',
          'Welche Verantwortung tragen Unternehmen beim Umweltschutz?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag über Klimaschutz. Erklären Sie, welche Maßnahmen Einzelpersonen, Unternehmen und Regierungen ergreifen sollten.',
        questions: [
          {
            q: 'Was sind erneuerbare Energien?',
            options: ['Energiequellen, die sich natürlich erneuern', 'Energie aus Kohle', 'Energie aus Erdöl', 'Energie aus Plastik'],
            answer: 0,
            explanation: 'Renewable energy sources are naturally replenished.'
          },
          {
            q: 'Welcher Satz verwendet falls richtig?',
            options: [
              'Falls es regnet, bleiben wir zu Hause.',
              'Falls es regnet, wir bleiben zu Hause.',
              'Falls regnet es, bleiben wir zu Hause.',
              'Falls es regnet, zu Hause bleiben wir.'
            ],
            answer: 0,
            explanation: 'The verb goes to the end of the falls clause.'
          }
        ]
      },
      {
        title: 'Sustainable Consumption',
        subtitle: 'Nachhaltiger Konsum',
        vocabulary: [
          ['der Konsum', 'consumption'],
          ['die Wegwerfgesellschaft', 'throwaway society'],
          ['die Wiederverwendung', 'reuse'],
          ['die Kreislaufwirtschaft', 'circular economy'],
          ['die Verpackung', 'packaging'],
          ['die Lebensmittelverschwendung', 'food waste'],
          ['die Kaufentscheidung', 'purchasing decision'],
          ['langlebig', 'durable']
        ],
        grammar: {
          title: 'Participial Adjectives',
          explanation: 'German participles can be used as adjectives to describe nouns more precisely.',
          rules: [
            'Participle I often describes an ongoing or active action.',
            'Participle II often describes a completed action or a resulting state.',
            'Participial adjectives receive normal adjective endings.'
          ],
          examples: [
            'Die steigenden Preise beeinflussen das Kaufverhalten.',
            'Wiederverwendete Materialien reduzieren Abfall.',
            'Die angebotenen Produkte sind besonders langlebig.'
          ]
        },
        dialogue: [
          ['A', 'Achten Sie beim Einkaufen auf Nachhaltigkeit?'],
          ['B', 'Ja, ich versuche, langlebige Produkte zu kaufen.'],
          ['A', 'Sind nachhaltige Produkte nicht oft teurer?'],
          ['B', 'Manchmal. Langfristig können sie sich aber durchaus lohnen.']
        ],
        reading: [
          'Unser Konsumverhalten hat erhebliche Auswirkungen auf die Umwelt.',
          'Viele Produkte werden gekauft, obwohl sie nur kurze Zeit genutzt werden.',
          'Eine nachhaltigere Lebensweise beginnt deshalb mit bewussten Kaufentscheidungen.',
          'Reparieren, Wiederverwenden und Recycling können dazu beitragen, Ressourcen zu schonen.'
        ],
        listening: [
          'Immer mehr Verbraucher interessieren sich für die Herkunft und Herstellung ihrer Produkte.',
          'Unternehmen reagieren darauf, indem sie nachhaltigere Verpackungen und Produktionsmethoden anbieten.'
        ],
        speaking: [
          'Wie kann man den eigenen Konsum reduzieren?',
          'Sind nachhaltige Produkte ihren Preis wert?',
          'Sollten Unternehmen gesetzlich zu umweltfreundlicher Verpackung verpflichtet werden?'
        ],
        writing: 'Schreiben Sie einen Leserbrief über die Wegwerfgesellschaft. Beschreiben Sie das Problem und schlagen Sie konkrete Alternativen vor.',
        questions: [
          {
            q: 'Was bedeutet Kreislaufwirtschaft?',
            options: ['Materialien möglichst wiederverwenden', 'Produkte schneller wegwerfen', 'Mehr Verpackungen herstellen', 'Ressourcen verschwenden'],
            answer: 0,
            explanation: 'A circular economy aims to keep materials and products in use for as long as possible.'
          },
          {
            q: 'Welches Wort ist ein Partizip I als Adjektiv?',
            options: ['steigend', 'gestiegen', 'steigen', 'stieg'],
            answer: 0,
            explanation: 'Steigend is the present participle and can function as an adjective.'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'Technology and Media',
    subtitle: 'Technologie und Medien',
    description: 'Discuss artificial intelligence, digital communication and media responsibility.',
    lessons: [
      {
        title: 'Artificial Intelligence and Society',
        subtitle: 'Künstliche Intelligenz und Gesellschaft',
        vocabulary: [
          ['die künstliche Intelligenz', 'artificial intelligence'],
          ['der Algorithmus', 'algorithm'],
          ['die Automatisierung', 'automation'],
          ['die Datenverarbeitung', 'data processing'],
          ['die Datensicherheit', 'data security'],
          ['die Entscheidungsfindung', 'decision-making'],
          ['die Innovation', 'innovation'],
          ['die Auswirkungen', 'effects']
        ],
        grammar: {
          title: 'Constructions with lassen',
          explanation: 'Lassen has several meanings, including to let, to have something done and to express possibility.',
          rules: [
            'Lassen + infinitive can mean to let someone do something.',
            'Sich lassen + infinitive can express possibility.',
            'Lassen can also describe arranging for a service.'
          ],
          examples: [
            'Viele Aufgaben lassen sich automatisieren.',
            'Die Daten lassen sich schnell verarbeiten.',
            'Ich lasse meinen Computer überprüfen.'
          ]
        },
        dialogue: [
          ['A', 'Welche Rolle wird künstliche Intelligenz in Zukunft spielen?'],
          ['B', 'Sie wird wahrscheinlich viele Arbeitsbereiche verändern.'],
          ['A', 'Kann sie menschliche Entscheidungen vollständig ersetzen?'],
          ['B', 'Das halte ich für problematisch. Besonders bei wichtigen Entscheidungen braucht man menschliche Kontrolle.']
        ],
        reading: [
          'Künstliche Intelligenz entwickelt sich in einem beeindruckenden Tempo.',
          'Sie wird bereits in der Medizin, im Bildungswesen und in der Industrie eingesetzt.',
          'Neben den zahlreichen Chancen entstehen jedoch Fragen zum Datenschutz, zur Verantwortung und zu möglichen Arbeitsplatzverlusten.',
          'Entscheidend wird sein, wie verantwortungsvoll diese Technologie eingesetzt wird.'
        ],
        listening: [
          'Künstliche Intelligenz kann große Datenmengen analysieren und dadurch bestimmte Arbeitsprozesse beschleunigen.',
          'Dennoch müssen Ergebnisse kritisch überprüft werden, da technische Systeme Fehler machen können.'
        ],
        speaking: [
          'Welche Vorteile bietet künstliche Intelligenz?',
          'Welche Risiken entstehen durch Automatisierung?',
          'Sollten Entscheidungen von KI-Systemen immer von Menschen überprüft werden?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag zum Thema künstliche Intelligenz. Beschreiben Sie Chancen, Risiken und Ihre persönliche Meinung.',
        questions: [
          {
            q: 'Was bedeutet Automatisierung?',
            options: ['Aufgaben werden automatisch ausgeführt', 'Alle Aufgaben werden abgeschafft', 'Menschen arbeiten ohne Technik', 'Daten werden gelöscht'],
            answer: 0,
            explanation: 'Automation means processes or tasks are performed automatically.'
          },
          {
            q: 'Was bedeutet „Das Problem lässt sich lösen“?',
            options: ['Das Problem kann gelöst werden.', 'Das Problem muss ignoriert werden.', 'Das Problem ist bereits verschwunden.', 'Das Problem wird größer.'],
            answer: 0,
            explanation: 'Sich lassen + infinitive can express possibility.'
          }
        ]
      },
      {
        title: 'Media Literacy and Misinformation',
        subtitle: 'Medienkompetenz und Desinformation',
        vocabulary: [
          ['die Desinformation', 'disinformation'],
          ['die Glaubwürdigkeit', 'credibility'],
          ['die Nachrichtenquelle', 'news source'],
          ['die Berichterstattung', 'reporting'],
          ['die Manipulation', 'manipulation'],
          ['die Meinungsbildung', 'formation of opinion'],
          ['die Überprüfung', 'verification'],
          ['etwas hinterfragen', 'to question something critically']
        ],
        grammar: {
          title: 'Adversative Connectors',
          explanation: 'Adversative connectors express contrast between two statements.',
          rules: [
            'Während can compare two contrasting situations.',
            'Wohingegen introduces a contrast.',
            'Im Gegensatz dazu is a formal phrase used to highlight differences.'
          ],
          examples: [
            'Während manche Menschen Nachrichten online lesen, bevorzugen andere Zeitungen.',
            'Einige Quellen sind zuverlässig, wohingegen andere irreführend sein können.',
            'Viele teilen Informationen sofort. Im Gegensatz dazu überprüfen andere zuerst die Quelle.'
          ]
        },
        dialogue: [
          ['A', 'Wie erkennst du falsche Nachrichten im Internet?'],
          ['B', 'Ich überprüfe zuerst die Quelle und suche nach weiteren Berichten.'],
          ['A', 'Kann man sozialen Medien überhaupt vertrauen?'],
          ['B', 'Man sollte Informationen kritisch hinterfragen, unabhängig davon, wo sie veröffentlicht wurden.']
        ],
        reading: [
          'Digitale Medien ermöglichen es, Informationen innerhalb weniger Sekunden weltweit zu verbreiten.',
          'Diese Geschwindigkeit hat jedoch auch Nachteile, da falsche Nachrichten schnell eine große Reichweite erreichen können.',
          'Medienkompetenz bedeutet deshalb, Informationen kritisch zu prüfen und verschiedene Quellen miteinander zu vergleichen.'
        ],
        listening: [
          'Bevor man eine Nachricht weiterleitet, sollte man ihre Herkunft und Glaubwürdigkeit überprüfen.',
          'Besonders bei emotionalen oder überraschenden Meldungen ist Vorsicht geboten.'
        ],
        speaking: [
          'Wie beeinflussen soziale Medien die öffentliche Meinung?',
          'Welche Verantwortung haben Nutzer beim Teilen von Nachrichten?',
          'Sollte die Verbreitung von Falschinformationen stärker reguliert werden?'
        ],
        writing: 'Schreiben Sie einen Leserbrief über Desinformation in sozialen Medien. Erläutern Sie die Folgen und schlagen Sie Gegenmaßnahmen vor.',
        questions: [
          {
            q: 'Was bedeutet Glaubwürdigkeit?',
            options: ['Vertrauenswürdigkeit', 'Geschwindigkeit', 'Beliebtheit', 'Lautstärke'],
            answer: 0,
            explanation: 'Glaubwürdigkeit describes how trustworthy something or someone is.'
          },
          {
            q: 'Welcher Ausdruck zeigt einen Gegensatz?',
            options: ['Im Gegensatz dazu', 'Aus diesem Grund', 'Darüber hinaus', 'Zum Beispiel'],
            answer: 0,
            explanation: 'Im Gegensatz dazu introduces a contrast.'
          }
        ]
      }
    ]
  },
  {
    id: 6,
    title: 'Health and Lifestyle',
    subtitle: 'Gesundheit und Lebensstil',
    description: 'Discuss public health, well-being and the relationship between lifestyle and society.',
    lessons: [
      {
        title: 'Public Health and Prevention',
        subtitle: 'Gesundheitswesen und Prävention',
        vocabulary: [
          ['die Gesundheitsversorgung', 'healthcare'],
          ['die Vorsorge', 'preventive care'],
          ['die Behandlung', 'treatment'],
          ['die Gesundheitsförderung', 'health promotion'],
          ['die Belastung', 'strain'],
          ['die Lebenserwartung', 'life expectancy'],
          ['die Prävention', 'prevention'],
          ['die Lebensqualität', 'quality of life']
        ],
        grammar: {
          title: 'Subjunctive II for Suggestions and Hypothetical Situations',
          explanation: 'Konjunktiv II is used to make polite suggestions, express wishes and describe hypothetical situations.',
          rules: [
            'Könnte, sollte and müsste are common forms.',
            'Würde + infinitive is used for many hypothetical statements.',
            'Konjunktiv II makes suggestions sound more polite.'
          ],
          examples: [
            'Die Regierung könnte mehr in die Gesundheitsversorgung investieren.',
            'Man sollte regelmäßige Vorsorgeuntersuchungen anbieten.',
            'Wenn es mehr Sportangebote gäbe, wären viele Menschen aktiver.'
          ]
        },
        dialogue: [
          ['A', 'Wie könnte man die Gesundheitsversorgung verbessern?'],
          ['B', 'Meiner Meinung nach sollte man mehr in Prävention investieren.'],
          ['A', 'Was wäre besonders wichtig?'],
          ['B', 'Ein besserer Zugang zu medizinischer Beratung wäre ein guter Anfang.']
        ],
        reading: [
          'Ein leistungsfähiges Gesundheitssystem ist für die Lebensqualität einer Gesellschaft von großer Bedeutung.',
          'Neben der medizinischen Behandlung spielt die Prävention eine entscheidende Rolle.',
          'Regelmäßige Bewegung, gesunde Ernährung und Vorsorgeuntersuchungen können dazu beitragen, Krankheiten frühzeitig zu erkennen.',
          'Allerdings müssen Gesundheitsangebote für alle Bevölkerungsgruppen zugänglich sein.'
        ],
        listening: [
          'Prävention kann langfristig sowohl die Gesundheit der Bevölkerung als auch die Kosten des Gesundheitssystems positiv beeinflussen.',
          'Dafür müssen Informationen verständlich und für alle zugänglich sein.'
        ],
        speaking: [
          'Welche Maßnahmen fördern die öffentliche Gesundheit?',
          'Sollte medizinische Vorsorge kostenlos sein?',
          'Wie kann man gesundheitliche Ungleichheiten reduzieren?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag über die Bedeutung von Gesundheitsvorsorge. Nennen Sie Beispiele und formulieren Sie Verbesserungsvorschläge.',
        questions: [
          {
            q: 'Was bedeutet Prävention?',
            options: ['Vorbeugung', 'Behandlung nach einer Verletzung', 'Beschwerde', 'Entlassung'],
            answer: 0,
            explanation: 'Prävention means taking action to prevent problems or illness.'
          },
          {
            q: 'Welche Form drückt einen höflichen Vorschlag aus?',
            options: ['Man könnte mehr investieren.', 'Man investiert mehr.', 'Man investierte gestern.', 'Man hat investiert.'],
            answer: 0,
            explanation: 'Könnte is a Konjunktiv II form used for suggestions.'
          }
        ]
      },
      {
        title: 'Work-Life Balance',
        subtitle: 'Work-Life-Balance',
        vocabulary: [
          ['der Ausgleich', 'balance'],
          ['die Erschöpfung', 'exhaustion'],
          ['die Freizeitgestaltung', 'leisure activities'],
          ['die Entspannung', 'relaxation'],
          ['die Überlastung', 'overload'],
          ['die Lebensgewohnheit', 'lifestyle habit'],
          ['die Selbstfürsorge', 'self-care'],
          ['das Wohlbefinden', 'well-being']
        ],
        grammar: {
          title: 'Double Infinitive Constructions',
          explanation: 'Some German perfect-tense constructions use two infinitives instead of a past participle, especially with modal verbs.',
          rules: [
            'Use haben with many modal verb constructions.',
            'The main verb and modal verb appear together as infinitives.',
            'The double infinitive is common in spoken and written German.'
          ],
          examples: [
            'Ich habe länger arbeiten müssen.',
            'Sie hat früher nach Hause gehen können.',
            'Wir haben uns besser organisieren sollen.'
          ]
        },
        dialogue: [
          ['A', 'Wie schaffst du es, Beruf und Freizeit zu vereinbaren?'],
          ['B', 'Ich versuche, klare Grenzen zwischen Arbeit und Privatleben zu setzen.'],
          ['A', 'Fällt dir das immer leicht?'],
          ['B', 'Nicht immer. Aber regelmäßige Pausen helfen mir, Überlastung zu vermeiden.']
        ],
        reading: [
          'Eine ausgewogene Work-Life-Balance ist für viele Beschäftigte ein wichtiges Ziel.',
          'Hohe Arbeitsbelastung und ständige Erreichbarkeit können langfristig zu Erschöpfung führen.',
          'Deshalb ist es wichtig, ausreichend Zeit für Erholung, Familie und persönliche Interessen einzuplanen.',
          'Auch Arbeitgeber können durch flexible Arbeitsbedingungen einen wichtigen Beitrag leisten.'
        ],
        listening: [
          'Wer regelmäßig Pausen einlegt und seine Freizeit bewusst gestaltet, kann häufig besser mit beruflichem Stress umgehen.',
          'Eine gute Organisation des Alltags hilft dabei, langfristig gesund und leistungsfähig zu bleiben.'
        ],
        speaking: [
          'Was bedeutet Work-Life-Balance für Sie?',
          'Welche Folgen kann dauerhafter Stress haben?',
          'Welche Verantwortung haben Arbeitgeber für das Wohlbefinden ihrer Mitarbeiter?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag darüber, wie man Beruf und Privatleben besser vereinbaren kann.',
        questions: [
          {
            q: 'Was bedeutet Erschöpfung?',
            options: ['Starke Müdigkeit und fehlende Energie', 'Große Begeisterung', 'Mehr Freizeit', 'Beruflicher Erfolg'],
            answer: 0,
            explanation: 'Erschöpfung describes a state of extreme tiredness or exhaustion.'
          },
          {
            q: 'Welcher Satz enthält einen Doppelinfinitiv?',
            options: [
              'Ich habe arbeiten müssen.',
              'Ich habe gearbeitet.',
              'Ich muss arbeiten.',
              'Ich arbeitete gestern.'
            ],
            answer: 0,
            explanation: 'Arbeiten müssen forms a double infinitive construction in the perfect tense.'
          }
        ]
      }
    ]
  },
  {
    id: 7,
    title: 'Economy and Globalisation',
    subtitle: 'Wirtschaft und Globalisierung',
    description: 'Understand international trade, economic development and global cooperation.',
    lessons: [
      {
        title: 'Globalisation and International Trade',
        subtitle: 'Globalisierung und internationaler Handel',
        vocabulary: [
          ['die Globalisierung', 'globalisation'],
          ['der Welthandel', 'world trade'],
          ['die Lieferkette', 'supply chain'],
          ['die Wettbewerbsfähigkeit', 'competitiveness'],
          ['der Fachkräftemangel', 'shortage of skilled workers'],
          ['die Investition', 'investment'],
          ['der Wohlstand', 'prosperity'],
          ['die Abhängigkeit', 'dependency']
        ],
        grammar: {
          title: 'Complex Connectors: indem, dadurch dass and sodass',
          explanation: 'These connectors describe methods, causes and consequences.',
          rules: [
            'Indem explains how something is achieved.',
            'Dadurch, dass explains the means or cause.',
            'Sodass introduces a consequence.'
          ],
          examples: [
            'Unternehmen sparen Kosten, indem sie Prozesse digitalisieren.',
            'Dadurch, dass Länder zusammenarbeiten, können Probleme gelöst werden.',
            'Die Nachfrage ist gestiegen, sodass mehr Produkte hergestellt werden.'
          ]
        },
        dialogue: [
          ['A', 'Welche Vorteile bringt die Globalisierung?'],
          ['B', 'Sie ermöglicht internationalen Handel und den Austausch von Wissen.'],
          ['A', 'Gibt es auch Nachteile?'],
          ['B', 'Ja. Manche Länder werden wirtschaftlich stark voneinander abhängig.']
        ],
        reading: [
          'Die Globalisierung hat die wirtschaftlichen Beziehungen zwischen Ländern grundlegend verändert.',
          'Unternehmen können ihre Produkte weltweit anbieten und internationale Lieferketten nutzen.',
          'Dadurch entstehen neue wirtschaftliche Möglichkeiten, gleichzeitig aber auch Abhängigkeiten und Risiken.',
          'Eine widerstandsfähige Wirtschaft benötigt deshalb vielfältige Handelspartner und zuverlässige Lieferketten.'
        ],
        listening: [
          'Internationale Handelsbeziehungen können das Wirtschaftswachstum fördern.',
          'Allerdings können politische Konflikte oder Naturkatastrophen globale Lieferketten erheblich beeinträchtigen.'
        ],
        speaking: [
          'Welche Chancen bietet die Globalisierung?',
          'Welche Risiken entstehen durch internationale Abhängigkeiten?',
          'Sollten Länder stärker auf regionale Produktion setzen?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag über die Auswirkungen der Globalisierung auf die Wirtschaft und den Arbeitsmarkt.',
        questions: [
          {
            q: 'Was ist eine Lieferkette?',
            options: ['Der Weg eines Produkts vom Hersteller zum Kunden', 'Ein Vertrag für Arbeitnehmer', 'Eine Steuererklärung', 'Eine Werbekampagne'],
            answer: 0,
            explanation: 'A supply chain describes the stages involved in producing and delivering a product.'
          },
          {
            q: 'Welcher Satz drückt eine Folge aus?',
            options: [
              'Die Kosten stiegen, sodass das Unternehmen sparen musste.',
              'Die Kosten stiegen, indem das Unternehmen sparen musste.',
              'Die Kosten stiegen, obwohl das Unternehmen sparen musste.',
              'Die Kosten stiegen, während das Unternehmen sparen musste.'
            ],
            answer: 0,
            explanation: 'Sodass introduces a consequence.'
          }
        ]
      },
      {
        title: 'Entrepreneurship and Innovation',
        subtitle: 'Unternehmertum und Innovation',
        vocabulary: [
          ['die Unternehmensgründung', 'business start-up'],
          ['das Geschäftsmodell', 'business model'],
          ['die Finanzierung', 'financing'],
          ['das Risiko', 'risk'],
          ['die Marktanalyse', 'market analysis'],
          ['die Kundenzufriedenheit', 'customer satisfaction'],
          ['die Geschäftsidee', 'business idea'],
          ['die Umsetzung', 'implementation']
        ],
        grammar: {
          title: 'Advanced Passive Structures',
          explanation: 'Formal German often uses passive constructions with modal verbs and different tenses to describe processes and responsibilities.',
          rules: [
            'Present passive: wird + past participle.',
            'Perfect passive: ist + past participle + worden.',
            'Passive with modal verbs: modal verb + past participle + werden.'
          ],
          examples: [
            'Ein neues Geschäftsmodell wird entwickelt.',
            'Die Finanzierung ist bereits organisiert worden.',
            'Die Marktanalyse muss sorgfältig durchgeführt werden.'
          ]
        },
        dialogue: [
          ['A', 'Was braucht man, um ein Unternehmen zu gründen?'],
          ['B', 'Zunächst benötigt man eine überzeugende Geschäftsidee und einen realistischen Geschäftsplan.'],
          ['A', 'Wie wichtig ist eine Marktanalyse?'],
          ['B', 'Sie ist entscheidend, damit mögliche Kunden und Risiken besser eingeschätzt werden können.']
        ],
        reading: [
          'Unternehmensgründungen können Innovation und wirtschaftliche Entwicklung fördern.',
          'Allerdings ist der Weg von einer Geschäftsidee zu einem erfolgreichen Unternehmen oft mit Unsicherheiten verbunden.',
          'Eine sorgfältige Planung, ausreichende Finanzierung und ein gutes Verständnis des Marktes erhöhen die Erfolgschancen.',
          'Auch die Fähigkeit, auf Veränderungen zu reagieren, ist für Unternehmer besonders wichtig.'
        ],
        listening: [
          'Vor der Gründung eines Unternehmens sollte geprüft werden, ob es tatsächlich eine Nachfrage nach dem geplanten Produkt gibt.',
          'Ein durchdachter Geschäftsplan kann helfen, Kosten und Risiken realistisch einzuschätzen.'
        ],
        speaking: [
          'Welche Eigenschaften sollte ein erfolgreicher Unternehmer haben?',
          'Warum scheitern manche Unternehmensgründungen?',
          'Sollte der Staat junge Unternehmen stärker unterstützen?'
        ],
        writing: 'Schreiben Sie eine formelle E-Mail an eine Bank, in der Sie Ihre Geschäftsidee vorstellen und Informationen über Finanzierungsmöglichkeiten erfragen.',
        questions: [
          {
            q: 'Was ist ein Geschäftsmodell?',
            options: ['Die Beschreibung, wie ein Unternehmen Werte schafft und Einnahmen erzielt', 'Ein Arbeitsvertrag', 'Eine Steuerbescheinigung', 'Ein Werbeplakat'],
            answer: 0,
            explanation: 'A business model explains how a company operates and generates value and revenue.'
          },
          {
            q: 'Welcher Satz steht im Perfekt Passiv?',
            options: [
              'Die Finanzierung ist organisiert worden.',
              'Die Finanzierung wird organisiert.',
              'Die Finanzierung organisiert sich.',
              'Die Finanzierung hat organisiert.'
            ],
            answer: 0,
            explanation: 'The perfect passive is formed with ist + past participle + worden.'
          }
        ]
      }
    ]
  },
  {
    id: 8,
    title: 'Culture, Communication and B2 Exam Preparation',
    subtitle: 'Kultur, Kommunikation und B2-Prüfungsvorbereitung',
    description: 'Develop advanced communication skills and prepare for the Goethe-Zertifikat B2.',
    lessons: [
      {
        title: 'Culture and Personal Identity',
        subtitle: 'Kultur und persönliche Identität',
        vocabulary: [
          ['die Weltanschauung', 'worldview'],
          ['die kulturelle Prägung', 'cultural influence'],
          ['die Tradition', 'tradition'],
          ['die Selbstverwirklichung', 'self-fulfilment'],
          ['die Wertvorstellung', 'value system'],
          ['die Lebensphilosophie', 'philosophy of life'],
          ['die Identitätsbildung', 'identity formation'],
          ['die kulturelle Begegnung', 'cultural encounter']
        ],
        grammar: {
          title: 'Advanced Concessive Structures',
          explanation: 'Advanced German uses several expressions to show that something happens despite an obstacle or contrary expectation.',
          rules: [
            'Trotz + genitive expresses despite.',
            'Ungeachtet + genitive is a formal alternative.',
            'Selbst wenn introduces a hypothetical concession.'
          ],
          examples: [
            'Trotz unterschiedlicher Wertvorstellungen können Menschen zusammenarbeiten.',
            'Ungeachtet der Schwierigkeiten blieb sie optimistisch.',
            'Selbst wenn wir unterschiedlicher Meinung sind, sollten wir respektvoll bleiben.'
          ]
        },
        dialogue: [
          ['A', 'Wie stark beeinflusst Kultur unsere persönliche Identität?'],
          ['B', 'Ich denke, dass Kultur unsere Werte und unser Verhalten wesentlich prägt.'],
          ['A', 'Kann man gleichzeitig mehreren Kulturen angehören?'],
          ['B', 'Natürlich. Viele Menschen verbinden unterschiedliche kulturelle Erfahrungen miteinander.']
        ],
        reading: [
          'Die persönliche Identität wird durch viele Faktoren beeinflusst.',
          'Familie, Bildung, Sprache und kulturelle Erfahrungen spielen dabei eine wichtige Rolle.',
          'In einer zunehmend vernetzten Welt begegnen Menschen regelmäßig unterschiedlichen Wertvorstellungen.',
          'Solche Begegnungen können dazu beitragen, die eigene Perspektive zu erweitern und gegenseitiges Verständnis zu fördern.'
        ],
        listening: [
          'Kulturelle Identität ist nicht unbedingt unveränderlich.',
          'Neue Erfahrungen und Begegnungen können dazu führen, dass Menschen ihre bisherigen Vorstellungen überdenken.'
        ],
        speaking: [
          'Welche Rolle spielt Kultur bei der persönlichen Identität?',
          'Kann man sich mehreren Kulturen zugehörig fühlen?',
          'Warum ist interkulturelle Kommunikation wichtig?'
        ],
        writing: 'Schreiben Sie einen Forumsbeitrag darüber, wie kulturelle Erfahrungen die persönliche Entwicklung beeinflussen.',
        questions: [
          {
            q: 'Was bedeutet Weltanschauung?',
            options: ['Die persönliche Sicht auf die Welt', 'Eine Reise um die Welt', 'Eine politische Wahl', 'Eine wissenschaftliche Prüfung'],
            answer: 0,
            explanation: 'Weltanschauung means a person’s general outlook or worldview.'
          },
          {
            q: 'Welche Präposition verlangt hier den Genitiv?',
            options: ['Trotz', 'Mit', 'Bei', 'Zu'],
            answer: 0,
            explanation: 'Trotz is traditionally used with the genitive.'
          }
        ]
      },
      {
        title: 'Goethe B2 Examination Strategies',
        subtitle: 'Strategien für die Goethe-B2-Prüfung',
        vocabulary: [
          ['die Prüfungsaufgabe', 'exam task'],
          ['die Argumentation', 'argumentation'],
          ['die Stellungnahme', 'statement of opinion'],
          ['die Zusammenfassung', 'summary'],
          ['die Gesprächsführung', 'conversation management'],
          ['die Prüfungsvorbereitung', 'exam preparation'],
          ['die Redemittel', 'useful expressions'],
          ['die Bewertungskriterien', 'assessment criteria']
        ],
        grammar: {
          title: 'Advanced Argumentation and Linking Expressions',
          explanation: 'B2 communication requires clear arguments, logical connections and appropriate formal language.',
          rules: [
            'Use einerseits ... andererseits to present two sides.',
            'Use darüber hinaus and zudem to add arguments.',
            'Use folglich and demzufolge to express consequences.',
            'Use allerdings and dennoch to introduce contrast.'
          ],
          examples: [
            'Einerseits bietet die Digitalisierung viele Vorteile, andererseits entstehen neue Risiken.',
            'Darüber hinaus verbessert sie den Zugang zu Informationen.',
            'Folglich müssen digitale Kompetenzen stärker gefördert werden.',
            'Allerdings sollte man mögliche Nachteile nicht unterschätzen.'
          ]
        },
        dialogue: [
          ['A', 'Wie bereitest du dich auf die B2-Prüfung vor?'],
          ['B', 'Ich übe regelmäßig alle vier Prüfungsteile und arbeite besonders an meinem Wortschatz.'],
          ['A', 'Was findest du am schwierigsten?'],
          ['B', 'Das freie Sprechen. Deshalb übe ich, meine Meinung klar zu begründen und Beispiele zu nennen.']
        ],
        reading: [
          'Eine erfolgreiche B2-Prüfung erfordert mehr als grammatische Kenntnisse.',
          'Prüfungsteilnehmer müssen komplexe Texte verstehen, gesprochene Informationen verarbeiten und eigene Gedanken klar ausdrücken können.',
          'Im schriftlichen Teil kommt es auf eine strukturierte Argumentation und einen angemessenen Sprachstil an.',
          'Im mündlichen Teil sind Verständlichkeit, Interaktion und die Fähigkeit zur spontanen Reaktion besonders wichtig.'
        ],
        listening: [
          'Eine gute Prüfungsvorbereitung sollte alle vier Fertigkeiten berücksichtigen.',
          'Wer regelmäßig liest, hört, schreibt und spricht, entwickelt langfristig mehr Sicherheit im Umgang mit der deutschen Sprache.'
        ],
        speaking: [
          'Stellen Sie ein gesellschaftliches Thema vor und nennen Sie Ihre Meinung.',
          'Diskutieren Sie Vor- und Nachteile eines aktuellen Themas.',
          'Reagieren Sie auf eine andere Meinung und begründen Sie Ihre eigene Position.',
          'Fassen Sie die wichtigsten Argumente eines Textes zusammen.'
        ],
        writing: 'Schreiben Sie eine strukturierte Stellungnahme zum Thema: Sollten Unternehmen ihren Mitarbeitern mehr Möglichkeiten zum Homeoffice anbieten? Nennen Sie Vorteile, Nachteile und Ihre eigene Meinung.',
        questions: [
          {
            q: 'Welche Fähigkeit gehört zu einer erfolgreichen Argumentation?',
            options: ['Meinungen begründen und Beispiele nennen', 'Nur kurze Antworten geben', 'Andere Meinungen ignorieren', 'Ausschließlich schwierige Wörter verwenden'],
            answer: 0,
            explanation: 'A strong argument includes reasons, examples and a clear position.'
          },
          {
            q: 'Welche Formulierung drückt einen Gegensatz aus?',
            options: ['Einerseits ... andererseits', 'Darüber hinaus', 'Aus diesem Grund', 'Zum Beispiel'],
            answer: 0,
            explanation: 'Einerseits ... andererseits presents contrasting aspects.'
          }
        ]
      }
    ]
  }
];

/* =========================================================
   AUDIO COMPONENT
========================================================= */

function AudioButton({ text: speechText }) {
  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Your browser does not support German audio playback.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'de-DE';
    utterance.rate = 0.88;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const germanVoice = voices.find(voice =>
      voice.lang.toLowerCase().startsWith('de')
    );

    if (germanVoice) utterance.voice = germanVoice;

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button className="b2-audio" onClick={speak} title="German audio">
      🔊 Listen
    </button>
  );
}

/* =========================================================
   MAIN COURSE
========================================================= */

export default function B2Course() {
  const [activeSection, setActiveSection] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState('lesson');
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('deutschbridge_b2_completed') || '[]');
    } catch {
      return [];
    }
  });
  const [completedSections, setCompletedSections] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('deutschbridge_b2_sections') || '[]');
    } catch {
      return [];
    }
  });
  const [writing, setWriting] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('deutschbridge_b2_writing') || '{}');
    } catch {
      return {};
    }
  });

  const section = courseSections[activeSection];
  const lesson = section.lessons[activeLesson];

  const lessonKey = `${activeSection}-${activeLesson}`;

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge_b2_completed',
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge_b2_sections',
      JSON.stringify(completedSections)
    );
  }, [completedSections]);

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge_b2_writing',
      JSON.stringify(writing)
    );
  }, [writing]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const totalLessons = courseSections.reduce(
    (total, item) => total + item.lessons.length,
    0
  );

  const progress = Math.round(
    (completedLessons.length / totalLessons) * 100
  );

  const markLessonComplete = () => {
    if (!completedLessons.includes(lessonKey)) {
      setCompletedLessons(previous => [...previous, lessonKey]);
    }
  };

  const selectLesson = (sectionIndex, lessonIndex) => {
    setActiveSection(sectionIndex);
    setActiveLesson(lessonIndex);
    setActiveTab('lesson');
    setAnswers({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextLesson = () => {
    if (activeLesson === section.lessons.length - 1) {
      if (activeSection < courseSections.length - 1) {
        selectLesson(activeSection + 1, 0);
      }
    } else {
      selectLesson(activeSection, activeLesson + 1);
    }
  };

  const previousLesson = () => {
    if (activeLesson === 0) {
      if (activeSection > 0) {
        selectLesson(
          activeSection - 1,
          courseSections[activeSection - 1].lessons.length - 1
        );
      }
    } else {
      selectLesson(activeSection, activeLesson - 1);
    }
  };

  const handleAnswer = (questionIndex, optionIndex) => {
    if (showResults) return;

    setAnswers(previous => ({
      ...previous,
      [questionIndex]: optionIndex
    }));
  };

  const submitQuiz = () => {
    setShowResults(true);
  };

  const score = lesson.questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const saveWriting = value => {
    setWriting(previous => ({
      ...previous,
      [lessonKey]: value
    }));
  };

  const tabs = [
    ['lesson', '📘 Lesson'],
    ['vocabulary', '📚 Vocabulary'],
    ['grammar', '✍️ Grammar'],
    ['dialogue', '💬 Dialogue'],
    ['reading', '📖 Reading'],
    ['listening', '🎧 Listening'],
    ['speaking', '🎤 Speaking'],
    ['writing', '📝 Writing'],
    ['quiz', '✅ Quiz']
  ];

  const cardStyle = {
    background: '#ffffff',
    padding: '22px',
    borderRadius: '14px',
    marginBottom: '18px',
    boxShadow: '0 3px 12px rgba(0,0,0,0.06)'
  };

  const germanTextStyle = {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#102a43'
  };

  const renderGermanParagraphs = paragraphs => (
    <div>
      {paragraphs.map((text, index) => (
        <div
          key={index}
          style={{
            ...germanTextStyle,
            marginBottom: '14px',
            padding: '12px',
            background: '#f5f9fc',
            borderRadius: '8px'
          }}
        >
          {text}
          <AudioButton text={text} />
        </div>
      ))}
    </div>
  );

  const renderQuiz = () => (
    <div style={cardStyle}>
      <h2>Lesson Assessment</h2>
      <p>Test your understanding of this lesson.</p>

      {lesson.questions.map((question, index) => (
        <div
          key={index}
          style={{
            marginBottom: '25px',
            paddingBottom: '18px',
            borderBottom: '1px solid #e5e7eb'
          }}
        >
          <h3 style={{ color: '#102a43' }}>
            {index + 1}. {question.q}
          </h3>

          <AudioButton text={question.q} />

          {question.options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              onClick={() => handleAnswer(index, optionIndex)}
              style={{
                display: 'block',
                width: '100%',
                padding: '12px',
                margin: '9px 0',
                textAlign: 'left',
                borderRadius: '8px',
                cursor: showResults ? 'default' : 'pointer',
                border: answers[index] === optionIndex
                  ? '2px solid #08a6a6'
                  : '1px solid #d5dde5',
                background: showResults && optionIndex === question.answer
                  ? '#d9f7e9'
                  : answers[index] === optionIndex
                    ? '#e5f7f7'
                    : '#ffffff',
                color: '#102a43'
              }}
            >
              {String.fromCharCode(65 + optionIndex)}. {option}
              <AudioButton text={option} />
            </button>
          ))}

          {showResults && (
            <div style={{
              background: '#f0f9f4',
              padding: '12px',
              borderRadius: '8px',
              marginTop: '10px'
            }}>
              <strong>
                {answers[index] === question.answer
                  ? 'Correct!'
                  : 'Incorrect'}
              </strong>
              <p>{question.explanation}</p>
            </div>
          )}
        </div>
      ))}

      {!showResults ? (
        <button
          className="b2-primary"
          onClick={submitQuiz}
          disabled={Object.keys(answers).length !== lesson.questions.length}
        >
          Submit Answers
        </button>
      ) : (
        <div style={{
          padding: '18px',
          background: '#e5f7f7',
          borderRadius: '10px'
        }}>
          <h3>Your Score: {score} / {lesson.questions.length}</h3>
          <p>
            {score === lesson.questions.length
              ? 'Excellent work! Alle Antworten sind richtig.'
              : 'Keep practising. Wiederholung hilft dir, dich zu verbessern.'}
          </p>
          <button
            className="b2-primary"
            onClick={() => {
              setAnswers({});
              setShowResults(false);
            }}
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'lesson':
        return (
          <>
            <div style={cardStyle}>
              <h2>{lesson.title}</h2>
              <h3 style={{ color: '#08a6a6' }}>{lesson.subtitle}</h3>
              <p>
                Welcome to this B2 lesson. Study the material carefully,
                listen to the German audio and complete all exercises.
              </p>
              <div style={{
                background: '#e5f7f7',
                padding: '15px',
                borderRadius: '10px'
              }}>
                <strong>Learning objectives</strong>
                <ul>
                  <li>Expand your advanced German vocabulary.</li>
                  <li>Understand and apply B2 grammar.</li>
                  <li>Improve your reading and listening skills.</li>
                  <li>Express opinions and arguments confidently.</li>
                </ul>
              </div>
            </div>

            <div style={cardStyle}>
              <h3>Lesson Vocabulary</h3>
              {lesson.vocabulary.slice(0, 5).map((item, index) => (
                <div key={index} style={{
                  padding: '10px 0',
                  borderBottom: '1px solid #eee'
                }}>
                  <strong>{item[0]}</strong>
                  <span style={{ marginLeft: '10px', color: '#64748b' }}>
                    — {item[1]}
                  </span>
                  <AudioButton text={item[0]} />
                </div>
              ))}
            </div>

            <div style={cardStyle}>
              <h3>Grammar Preview: {lesson.grammar.title}</h3>
              <p>{lesson.grammar.explanation}</p>
              {lesson.grammar.examples.slice(0, 2).map((example, index) => (
                <div key={index} style={{ margin: '12px 0' }}>
                  {example}
                  <AudioButton text={example} />
                </div>
              ))}
            </div>

            <div style={cardStyle}>
              <h3>Reading Preview</h3>
              {renderGermanParagraphs(lesson.reading.slice(0, 2))}
            </div>
          </>
        );

      case 'vocabulary':
        return (
          <div style={cardStyle}>
            <h2>Advanced B2 Vocabulary</h2>
            <p>Learn the words and listen to their pronunciation.</p>

            {lesson.vocabulary.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
                padding: '14px 0',
                borderBottom: '1px solid #e5e7eb'
              }}>
                <div>
                  <strong style={{ color: '#102a43', fontSize: '17px' }}>
                    {item[0]}
                  </strong>
                  <div style={{ color: '#64748b' }}>{item[1]}</div>
                </div>
                <AudioButton text={item[0]} />
              </div>
            ))}
          </div>
        );

      case 'grammar':
        return (
          <div style={cardStyle}>
            <h2>{lesson.grammar.title}</h2>
            <p>{lesson.grammar.explanation}</p>

            <h3>Grammar Rules</h3>
            <ul>
              {lesson.grammar.rules.map((rule, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  {rule}
                </li>
              ))}
            </ul>

            <h3>Examples</h3>
            {renderGermanParagraphs(lesson.grammar.examples)}

            <div style={{
              padding: '15px',
              background: '#e5f7f7',
              borderRadius: '10px',
              marginTop: '20px'
            }}>
              <strong>Learning tip</strong>
              <p>
                Read every example aloud and listen to the pronunciation.
                Then create your own sentences using the grammar structure.
              </p>
            </div>
          </div>
        );

      case 'dialogue':
        return (
          <div style={cardStyle}>
            <h2>German Conversation</h2>
            <p>Listen to both speakers and practise the conversation.</p>

            {lesson.dialogue.map((line, index) => (
              <div key={index} style={{
                padding: '15px',
                marginBottom: '12px',
                background: line[0] === 'A' ? '#e5f7f7' : '#f1f5f9',
                borderRadius: '10px'
              }}>
                <strong>Speaker {line[0]}</strong>
                <p style={germanTextStyle}>{line[1]}</p>
                <AudioButton text={line[1]} />
              </div>
            ))}
          </div>
        );

      case 'reading':
        return (
          <div style={cardStyle}>
            <h2>Reading Comprehension — Lesen</h2>
            <p>
              Read the text carefully. Listen to each paragraph and identify
              the main ideas.
            </p>
            {renderGermanParagraphs(lesson.reading)}
          </div>
        );

      case 'listening':
        return (
          <div style={cardStyle}>
            <h2>Listening Comprehension — Hören</h2>
            <p>
              Listen to each passage carefully. You can replay the audio
              as many times as you need.
            </p>
            {lesson.listening.map((text, index) => (
              <div key={index} style={{
                padding: '18px',
                background: '#f1f5f9',
                borderRadius: '10px',
                marginBottom: '15px'
              }}>
                <strong>Listening {index + 1}</strong>
                <p style={germanTextStyle}>{text}</p>
                <AudioButton text={text} />
              </div>
            ))}
            <p>
              <strong>Practice:</strong> After listening, explain the main
              message in your own words.
            </p>
          </div>
        );

      case 'speaking':
        return (
          <div style={cardStyle}>
            <h2>Speaking Practice — Sprechen</h2>
            <p>
              Answer the following questions aloud. Give reasons and examples
              to support your opinions.
            </p>

            {lesson.speaking.map((question, index) => (
              <div key={index} style={{
                padding: '16px',
                background: '#f1f5f9',
                borderRadius: '10px',
                marginBottom: '15px'
              }}>
                <h3>Speaking Task {index + 1}</h3>
                <p style={germanTextStyle}>{question}</p>
                <AudioButton text={question} />
              </div>
            ))}

            <div style={{
              padding: '15px',
              background: '#e5f7f7',
              borderRadius: '10px'
            }}>
              <strong>B2 speaking tip</strong>
              <p>
                Structure your answer: introduce the topic, explain your
                position, give examples, consider another viewpoint and
                conclude clearly.
              </p>
            </div>
          </div>
        );

      case 'writing':
        return (
          <div style={cardStyle}>
            <h2>Writing Practice — Schreiben</h2>
            <p>
              Complete the following B2 writing task. Organise your ideas
              into clear paragraphs and use appropriate linking expressions.
            </p>

            <div style={{
              padding: '18px',
              background: '#e5f7f7',
              borderRadius: '10px',
              marginBottom: '20px'
            }}>
              <strong>Writing Task</strong>
              <p style={germanTextStyle}>{lesson.writing}</p>
              <AudioButton text={lesson.writing} />
            </div>

            <label>
              <strong>Your German Answer</strong>
            </label>
            <textarea
              value={writing[lessonKey] || ''}
              onChange={event => saveWriting(event.target.value)}
              placeholder="Schreiben Sie Ihre Antwort hier auf Deutsch..."
              style={{
                width: '100%',
                minHeight: '250px',
                padding: '15px',
                marginTop: '10px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '16px',
                lineHeight: '1.7',
                resize: 'vertical',
                boxSizing: 'border-box'
              }}
            />

            <p style={{ color: '#64748b' }}>
              Your writing is saved automatically on this device.
            </p>

            <div style={{
              padding: '15px',
              background: '#f1f5f9',
              borderRadius: '10px'
            }}>
              <strong>Writing checklist</strong>
              <ul>
                <li>Have you answered every part of the task?</li>
                <li>Is your introduction clear?</li>
                <li>Have you explained your arguments?</li>
                <li>Have you used appropriate linking words?</li>
                <li>Have you checked grammar and spelling?</li>
              </ul>
            </div>
          </div>
        );

      case 'quiz':
        return renderQuiz();

      default:
        return null;
    }
  };

  return (
    <div className="b2-course">
      <style>{`
        .b2-course {
          color: #102a43;
          width: 100%;
          font-family: Arial, sans-serif;
        }

        .b2-course button {
          font-family: inherit;
        }

        .b2-header {
          background: linear-gradient(135deg, #102a43, #174b68);
          color: white;
          padding: 28px;
          border-radius: 16px;
          margin-bottom: 22px;
        }

        .b2-primary {
          background: #08a6a6;
          color: white;
          border: none;
          padding: 12px 22px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
        }

        .b2-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .b2-audio {
          background: #e5f7f7;
          color: #087f83;
          border: none;
          border-radius: 7px;
          padding: 7px 10px;
          margin: 5px 8px;
          cursor: pointer;
          font-size: 13px;
          font-weight: bold;
        }

        .b2-audio:hover {
          background: #c9eeee;
        }

        .b2-tab {
          border: 1px solid #dbe4ec;
          background: white;
          color: #102a43;
          border-radius: 8px;
          padding: 11px 14px;
          cursor: pointer;
          white-space: nowrap;
        }

        .b2-tab.active {
          background: #08a6a6;
          border-color: #08a6a6;
          color: white;
        }

        .b2-layout {
          display: grid;
          grid-template-columns: 260px minmax(0, 1fr);
          gap: 22px;
          align-items: start;
        }

        .b2-sidebar {
          background: white;
          border-radius: 14px;
          padding: 18px;
          box-shadow: 0 3px 12px rgba(0,0,0,0.06);
        }

        .b2-section-button {
          width: 100%;
          display: block;
          text-align: left;
          border: none;
          background: #f1f5f9;
          color: #102a43;
          padding: 12px;
          border-radius: 8px;
          margin: 7px 0;
          cursor: pointer;
        }

        .b2-section-button.active {
          background: #e0f5f5;
          border-left: 4px solid #08a6a6;
        }

        .b2-lesson-link {
          width: 100%;
          text-align: left;
          border: none;
          background: transparent;
          color: #475569;
          padding: 9px 12px;
          cursor: pointer;
          border-radius: 7px;
        }

        .b2-lesson-link.active {
          color: #087f83;
          background: #e5f7f7;
          font-weight: bold;
        }

        .b2-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }

        .b2-progress {
          height: 9px;
          background: #e2e8f0;
          border-radius: 20px;
          overflow: hidden;
          margin-top: 10px;
        }

        .b2-progress-fill {
          height: 100%;
          background: #08a6a6;
          transition: width 0.3s;
        }

        @media(max-width: 850px) {
          .b2-layout {
            grid-template-columns: 1fr;
          }

          .b2-sidebar {
            position: static;
          }
        }
      `}</style>

      <div className="b2-header">
        <div style={{
          display: 'inline-block',
          background: '#08a6a6',
          padding: '6px 12px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: 'bold'
        }}>
          DEUTSCHBRIDGE B2
        </div>

        <h1 style={{ fontSize: '30px', marginBottom: '8px' }}>
          Upper Intermediate German
        </h1>

        <p style={{ color: '#dce8f0', lineHeight: '1.6' }}>
          Develop advanced communication skills, understand complex texts
          and prepare for the Goethe-Zertifikat B2.
        </p>

        <div style={{ marginTop: '20px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '14px'
          }}>
            <span>Course Progress</span>
            <strong>{progress}%</strong>
          </div>
          <div className="b2-progress">
            <div
              className="b2-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p style={{ fontSize: '13px', color: '#dce8f0' }}>
            {completedLessons.length} of {totalLessons} lessons completed
          </p>
        </div>
      </div>

      <div className="b2-layout">
        <aside className="b2-sidebar">
          <h3 style={{ marginTop: 0 }}>B2 Course Sections</h3>

          {courseSections.map((item, sectionIndex) => (
            <div key={item.id}>
              <button
                className={`b2-section-button ${
                  activeSection === sectionIndex ? 'active' : ''
                }`}
                onClick={() => {
                  setActiveSection(sectionIndex);
                  setActiveLesson(0);
                  setActiveTab('lesson');
                  setAnswers({});
                  setShowResults(false);
                }}
              >
                <strong>{item.id}. {item.title}</strong>
                <div style={{
                  fontSize: '12px',
                  color: '#64748b',
                  marginTop: '4px'
                }}>
                  {item.lessons.filter((_, lessonIndex) =>
                    completedLessons.includes(`${sectionIndex}-${lessonIndex}`)
                  ).length} / {item.lessons.length} completed
                </div>
              </button>

              {activeSection === sectionIndex && (
                <div style={{ paddingLeft: '8px' }}>
                  {item.lessons.map((itemLesson, lessonIndex) => (
                    <button
                      key={lessonIndex}
                      className={`b2-lesson-link ${
                        activeLesson === lessonIndex ? 'active' : ''
                      }`}
                      onClick={() => selectLesson(sectionIndex, lessonIndex)}
                    >
                      {completedLessons.includes(`${sectionIndex}-${lessonIndex}`)
                        ? '✓ '
                        : '○ '}
                      {itemLesson.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </aside>

        <main>
          <div style={{
            ...cardStyle,
            marginBottom: '16px'
          }}>
            <div style={{
              fontSize: '13px',
              color: '#08a6a6',
              fontWeight: 'bold'
            }}>
              SECTION {section.id} — LESSON {activeLesson + 1}
            </div>

            <h2 style={{ marginBottom: '5px' }}>{lesson.title}</h2>
            <p style={{ color: '#64748b' }}>{lesson.subtitle}</p>
            <p>{section.description}</p>
          </div>

          <div className="b2-tabs">
            {tabs.map(tab => (
              <button
                key={tab[0]}
                className={`b2-tab ${activeTab === tab[0] ? 'active' : ''}`}
                onClick={() => setActiveTab(tab[0])}
              >
                {tab[1]}
              </button>
            ))}
          </div>

          {renderContent()}

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '10px',
            flexWrap: 'wrap',
            marginTop: '20px',
            padding: '15px',
            background: 'white',
            borderRadius: '12px'
          }}>
            <button
              className="b2-primary"
              onClick={previousLesson}
              disabled={activeSection === 0 && activeLesson === 0}
            >
              ← Previous Lesson
            </button>

            <button
              className="b2-primary"
              onClick={markLessonComplete}
            >
              ✓ Mark Lesson Complete
            </button>

            <button
              className="b2-primary"
              onClick={nextLesson}
              disabled={
                activeSection === courseSections.length - 1 &&
                activeLesson === section.lessons.length - 1
              }
            >
              Next Lesson →
            </button>
          </div>

          {completedLessons.includes(lessonKey) && (
            <p style={{
              color: '#087f55',
              fontWeight: 'bold',
              textAlign: 'center'
            }}>
              ✓ You have completed this lesson.
            </p>
          )}
        </main>
      </div>

      <div style={{
        marginTop: '25px',
        padding: '20px',
        background: '#e5f7f7',
        borderRadius: '12px'
      }}>
        <h3>Goethe-Zertifikat B2 Preparation</h3>
        <p>
          This course develops skills relevant to the four Goethe B2
          examination modules:
        </p>
        <ul>
          <li><strong>Lesen:</strong> Reading comprehension</li>
          <li><strong>Hören:</strong> Listening comprehension</li>
          <li><strong>Schreiben:</strong> Written communication</li>
          <li><strong>Sprechen:</strong> Oral communication</li>
        </ul>
        <p style={{ fontSize: '13px' }}>
          These are course exercises, not a complete official Goethe mock
          examination. A separate timed exam simulation should be added
          for full examination practice.
        </p>
      </div>
    </div>
  );
}