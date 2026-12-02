import { useEffect, useState } from 'react';
import './App.css';

/* =========================================================
   DEUTSCHBRIDGE — B2 GERMAN COURSE
   8 SECTIONS | 16 LESSONS
   Learning-focused Goethe B2 preparation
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
          explanation: 'At B2 level, passive constructions with modal verbs are essential for discussing responsibilities, obligations and possibilities. They allow you to focus on an action rather than the person performing it.',
          rules: [
            'The modal verb is conjugated and occupies the normal verb position.',
            'The main verb appears as a past participle.',
            'Werden appears as an infinitive at the end of the sentence.',
            'The basic structure is: subject + modal verb + past participle + werden.',
            'In subordinate clauses, the conjugated modal verb moves to the end.'
          ],
          examples: [
            'Soziale Probleme müssen gemeinsam gelöst werden.',
            'Benachteiligte Menschen sollten besser unterstützt werden.',
            'Neue Lösungen können entwickelt werden.',
            'Es muss mehr für die Gleichberechtigung getan werden.',
            'Die Ursachen sozialer Probleme müssen untersucht werden.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag zum Thema: Jeder Mensch sollte Verantwortung für die Gesellschaft übernehmen. Äußern Sie Ihre Meinung, nennen Sie Beispiele und schlagen Sie Lösungen vor.'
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
          explanation: 'Concessive structures express a contrast between two situations. They are particularly useful in B2 discussions because they help you recognise opposing arguments and express complex ideas.',
          rules: [
            'Obwohl introduces a subordinate clause and sends the conjugated verb to the end.',
            'Dennoch connects contrasting statements and is normally followed by the conjugated verb in position two.',
            'Obwohl can introduce the first or second part of a sentence.',
            'Dennoch is useful when you want to emphasise that something happens despite a difficulty.'
          ],
          examples: [
            'Obwohl Menschen unterschiedliche Kulturen haben, können sie gut zusammenleben.',
            'Die Integration ist manchmal schwierig. Dennoch lohnt sich die Mühe.',
            'Obwohl er neu im Land ist, fühlt er sich bereits zugehörig.',
            'Viele Menschen haben Vorurteile. Dennoch können persönliche Begegnungen diese verändern.',
            'Obwohl es kulturelle Unterschiede gibt, verbindet uns vieles.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag über kulturelle Vielfalt. Erklären Sie Vorteile und Herausforderungen und beschreiben Sie, wie Menschen besser zusammenleben können.'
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
          explanation: 'Relative clauses provide additional information about a noun. At B2 level, you should be comfortable using relative pronouns with prepositions, different grammatical cases and genitive forms.',
          rules: [
            'The relative pronoun agrees in gender and number with the noun it refers to.',
            'Its grammatical case depends on its function inside the relative clause.',
            'The conjugated verb moves to the end of the relative clause.',
            'A preposition appears directly before the relative pronoun.',
            'Dessen and deren express possession in relative clauses.'
          ],
          examples: [
            'Die Mitarbeiter, die im Homeoffice arbeiten, sparen Zeit.',
            'Das Unternehmen, bei dem ich arbeite, bietet Weiterbildung an.',
            'Der Kollege, dessen Projekt erfolgreich war, wurde befördert.',
            'Die Abteilung, in der ich tätig bin, wächst schnell.',
            'Die Mitarbeiterin, mit der ich gesprochen habe, war sehr freundlich.'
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
        writing: 'Schreiben Sie eine formelle E-Mail an Ihren Arbeitgeber. Bitten Sie um die Möglichkeit, teilweise im Homeoffice zu arbeiten, und begründen Sie Ihren Wunsch.'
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
          explanation: 'Konjunktiv I is frequently used in formal German to report what someone else has said. It is common in journalism, professional communication and formal reports.',
          rules: [
            'Use Konjunktiv I to report another person’s statement.',
            'The conjugated verb normally remains in second position in a main clause.',
            'Sein becomes sei in the third-person singular.',
            'Haben becomes habe in the third-person singular.',
            'If Konjunktiv I is identical to the indicative form, Konjunktiv II may be used for clarity.'
          ],
          examples: [
            'Der Geschäftsführer sagt, das Unternehmen sei erfolgreich.',
            'Die Mitarbeiterin erklärt, sie habe einen Vorschlag.',
            'Er berichtet, die Besprechung finde morgen statt.',
            'Die Sprecherin betont, die Zusammenarbeit sei besonders wichtig.',
            'Der Bericht zeigt, die Situation habe sich verbessert.'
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
        writing: 'Schreiben Sie eine formelle Beschwerde an die Personalabteilung. Beschreiben Sie ein Problem bei der Zusammenarbeit und schlagen Sie eine Lösung vor.'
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
          explanation: 'Nominalisation is the process of turning verbs and adjectives into nouns. It is especially common in formal, academic and professional German. Learning to use it makes your writing more precise and sophisticated.',
          rules: [
            'Infinitives can become nouns by using a capital letter and the article das.',
            'Lernen becomes das Lernen.',
            'Adjectives can also become nouns, for example wichtig becomes das Wichtige.',
            'Nominalised verbs are often used with prepositions such as beim, zum and nach dem.',
            'Formal German often prefers nominal expressions over long verb constructions.'
          ],
          examples: [
            'Regelmäßiges Lernen verbessert die Sprachkenntnisse.',
            'Beim Erlernen einer Sprache ist Geduld wichtig.',
            'Das selbstständige Arbeiten fördert die Eigeninitiative.',
            'Durch regelmäßiges Üben kann man bessere Ergebnisse erzielen.',
            'Die Entwicklung neuer Kompetenzen ist für die berufliche Zukunft entscheidend.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag darüber, warum lebenslanges Lernen wichtig ist. Nennen Sie persönliche Erfahrungen und konkrete Beispiele.'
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
          explanation: 'Infinitive clauses allow you to express purpose and accompanying circumstances. They help make B2 sentences more natural and concise.',
          rules: [
            'Um ... zu expresses the purpose of an action.',
            'Ohne ... zu describes an action that takes place without another expected action.',
            'The subject is generally the same in both parts.',
            'The infinitive with zu appears at the end of the infinitive clause.',
            'When the subjects are different, a clause with damit is usually needed instead of um ... zu.'
          ],
          examples: [
            'Viele Menschen nutzen Lernplattformen, um neue Fähigkeiten zu erwerben.',
            'Man kann online lernen, ohne täglich zur Schule zu gehen.',
            'Er wiederholt den Stoff, um sich auf die Prüfung vorzubereiten.',
            'Sie arbeitet regelmäßig, um ihre Kenntnisse zu verbessern.',
            'Viele Menschen nutzen digitale Medien, ohne ihre Quellen zu überprüfen.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag zum Thema digitales Lernen. Vergleichen Sie Online-Unterricht mit traditionellem Unterricht.'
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
          explanation: 'Falls and sofern introduce conditions. They are useful when discussing possible situations, consequences and requirements.',
          rules: [
            'Falls means if or in case.',
            'Sofern means provided that and is somewhat more formal.',
            'The conjugated verb goes to the end of the subordinate clause.',
            'If the subordinate clause comes first, the main clause begins with its conjugated verb.',
            'Sofern is often used in formal discussions and written German.'
          ],
          examples: [
            'Falls die Temperaturen weiter steigen, müssen wir handeln.',
            'Sofern alle mitmachen, können wir viel erreichen.',
            'Wir können Energie sparen, sofern wir bewusster handeln.',
            'Falls Unternehmen nachhaltiger produzieren, können Emissionen reduziert werden.',
            'Sofern die Regierung investiert, kann die Energiewende beschleunigt werden.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag über Klimaschutz. Erklären Sie, welche Maßnahmen Einzelpersonen, Unternehmen und Regierungen ergreifen sollten.'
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
          explanation: 'German participles can function as adjectives. This allows you to describe people, objects and situations more precisely, particularly in formal written German.',
          rules: [
            'Participle I is formed using the infinitive plus d and often describes an ongoing or active action.',
            'Participle II often describes a completed action or a resulting state.',
            'Participial adjectives receive normal adjective endings.',
            'The adjective ending depends on gender, case and article.',
            'These structures are common in formal reports and academic texts.'
          ],
          examples: [
            'Die steigenden Preise beeinflussen das Kaufverhalten.',
            'Wiederverwendete Materialien reduzieren Abfall.',
            'Die angebotenen Produkte sind besonders langlebig.',
            'Die wachsende Nachfrage nach nachhaltigen Produkten verändert den Markt.',
            'Die beschädigten Verpackungen müssen ersetzt werden.'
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
        writing: 'Schreiben Sie einen Leserbrief über die Wegwerfgesellschaft. Beschreiben Sie das Problem und schlagen Sie konkrete Alternativen vor.'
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
          explanation: 'Lassen is a versatile verb. At B2 level, you should understand how it expresses permission, arranging for something to be done and possibility.',
          rules: [
            'Lassen + infinitive can mean to let or allow someone to do something.',
            'Sich lassen + infinitive can express possibility.',
            'Lassen can describe arranging for a service to be carried out.',
            'In the perfect tense, lassen can appear as a double infinitive.',
            'The meaning depends on the sentence context.'
          ],
          examples: [
            'Viele Aufgaben lassen sich automatisieren.',
            'Die Daten lassen sich schnell verarbeiten.',
            'Ich lasse meinen Computer überprüfen.',
            'Die Ergebnisse lassen sich nicht eindeutig erklären.',
            'Man sollte wichtige Entscheidungen nicht allein von Algorithmen treffen lassen.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag zum Thema künstliche Intelligenz. Beschreiben Sie Chancen, Risiken und Ihre persönliche Meinung.'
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
          explanation: 'Adversative connectors express contrast. They help you compare different perspectives and develop balanced arguments in B2 discussions and essays.',
          rules: [
            'Während can introduce a subordinate clause comparing two contrasting situations.',
            'Wohingegen introduces a contrast between two statements.',
            'Im Gegensatz dazu is a formal expression used to highlight differences.',
            'Allerdings and hingegen are useful for introducing contrasting information.',
            'Pay attention to word order when using subordinate conjunctions.'
          ],
          examples: [
            'Während manche Menschen Nachrichten online lesen, bevorzugen andere Zeitungen.',
            'Einige Quellen sind zuverlässig, wohingegen andere irreführend sein können.',
            'Viele teilen Informationen sofort. Im Gegensatz dazu überprüfen andere zuerst die Quelle.',
            'Soziale Medien verbreiten Informationen schnell, allerdings sind nicht alle Inhalte zuverlässig.',
            'Während die einen Vorteile sehen, warnen andere vor möglichen Risiken.'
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
        writing: 'Schreiben Sie einen Leserbrief über Desinformation in sozialen Medien. Erläutern Sie die Folgen und schlagen Sie Gegenmaßnahmen vor.'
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
          title: 'Konjunktiv II for Suggestions and Hypothetical Situations',
          explanation: 'Konjunktiv II is used to express hypothetical situations, wishes and polite suggestions. It is especially important when discussing possible improvements and proposing solutions.',
          rules: [
            'Könnte, sollte and müsste are common forms for suggestions.',
            'Würde + infinitive is used for many hypothetical statements.',
            'Konjunktiv II makes suggestions sound more polite.',
            'Wenn can introduce a hypothetical condition.',
            'The conjugated verb moves to the end of a wenn clause.'
          ],
          examples: [
            'Die Regierung könnte mehr in die Gesundheitsversorgung investieren.',
            'Man sollte regelmäßige Vorsorgeuntersuchungen anbieten.',
            'Wenn es mehr Sportangebote gäbe, wären viele Menschen aktiver.',
            'Die medizinische Versorgung müsste verbessert werden.',
            'Es wäre sinnvoll, mehr Informationen über Prävention bereitzustellen.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag über die Bedeutung von Gesundheitsvorsorge. Nennen Sie Beispiele und formulieren Sie Verbesserungsvorschläge.'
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
          explanation: 'Some German perfect-tense constructions use two infinitives instead of a past participle. This frequently happens when a modal verb is combined with another infinitive.',
          rules: [
            'Use haben with many modal verb constructions.',
            'The main verb and modal verb appear together as infinitives.',
            'The double infinitive normally appears at the end of the sentence.',
            'The construction is especially common with müssen, können, sollen, wollen and dürfen.',
            'Do not use the normal past participle of the modal verb in this structure.'
          ],
          examples: [
            'Ich habe länger arbeiten müssen.',
            'Sie hat früher nach Hause gehen können.',
            'Wir haben uns besser organisieren sollen.',
            'Er hat am Wochenende nicht arbeiten dürfen.',
            'Die Mitarbeiter haben die Aufgabe rechtzeitig erledigen müssen.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag darüber, wie man Beruf und Privatleben besser vereinbaren kann.'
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
          explanation: 'These connectors help you explain how something happens, why it happens and what consequences follow. They are useful for building clear and logically connected B2 arguments.',
          rules: [
            'Indem explains the method or way in which something is achieved.',
            'Dadurch, dass explains the means or cause of an action.',
            'Sodass introduces a consequence.',
            'Indem and dadurch, dass introduce subordinate clauses.',
            'The conjugated verb moves to the end of these subordinate clauses.'
          ],
          examples: [
            'Unternehmen sparen Kosten, indem sie Prozesse digitalisieren.',
            'Dadurch, dass Länder zusammenarbeiten, können Probleme gelöst werden.',
            'Die Nachfrage ist gestiegen, sodass mehr Produkte hergestellt werden.',
            'Man kann seine Sprachkenntnisse verbessern, indem man regelmäßig kommuniziert.',
            'Die Produktionskosten sind gesunken, sodass die Preise reduziert werden konnten.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag über die Auswirkungen der Globalisierung auf die Wirtschaft und den Arbeitsmarkt.'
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
          explanation: 'Passive constructions are common in formal and professional German because they focus on processes, results and responsibilities rather than the person performing an action.',
          rules: [
            'Present passive: werden + past participle.',
            'Perfect passive: sein + past participle + worden.',
            'Passive with modal verbs: modal verb + past participle + werden.',
            'The passive is particularly common in reports, instructions and formal business communication.',
            'Use the passive when the action is more important than the person responsible.'
          ],
          examples: [
            'Ein neues Geschäftsmodell wird entwickelt.',
            'Die Finanzierung ist bereits organisiert worden.',
            'Die Marktanalyse muss sorgfältig durchgeführt werden.',
            'Die Ergebnisse werden nächste Woche veröffentlicht.',
            'Die neuen Arbeitsplätze sind bereits geschaffen worden.'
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
        writing: 'Schreiben Sie eine formelle E-Mail an eine Bank, in der Sie Ihre Geschäftsidee vorstellen und Informationen über Finanzierungsmöglichkeiten erfragen.'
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
          explanation: 'Advanced German uses several expressions to show that something happens despite an obstacle or contrary expectation. These structures help you create more nuanced and sophisticated arguments.',
          rules: [
            'Trotz + genitive expresses despite.',
            'Ungeachtet + genitive is a formal alternative.',
            'Selbst wenn introduces a hypothetical concession.',
            'Obwohl introduces a subordinate clause with the verb at the end.',
            'Trotzdem and dennoch can connect contrasting main clauses.'
          ],
          examples: [
            'Trotz unterschiedlicher Wertvorstellungen können Menschen zusammenarbeiten.',
            'Ungeachtet der Schwierigkeiten blieb sie optimistisch.',
            'Selbst wenn wir unterschiedlicher Meinung sind, sollten wir respektvoll bleiben.',
            'Obwohl die Situation schwierig war, fanden sie eine gemeinsame Lösung.',
            'Die Aufgabe war kompliziert. Dennoch konnten wir sie erfolgreich abschließen.'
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
        writing: 'Schreiben Sie einen Forumsbeitrag darüber, wie kulturelle Erfahrungen die persönliche Entwicklung beeinflussen.'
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
          explanation: 'B2 communication requires clear arguments, logical connections and appropriate formal language. Linking expressions help you organise ideas, compare viewpoints and reach convincing conclusions.',
          rules: [
            'Einerseits ... andererseits presents two contrasting sides of an issue.',
            'Darüber hinaus and zudem introduce additional arguments.',
            'Folglich and demzufolge express consequences.',
            'Allerdings and dennoch introduce contrast.',
            'Aus diesem Grund introduces a reasoned conclusion.',
            'Insgesamt and abschließend are useful for summarising your position.'
          ],
          examples: [
            'Einerseits bietet die Digitalisierung viele Vorteile, andererseits entstehen neue Risiken.',
            'Darüber hinaus verbessert sie den Zugang zu Informationen.',
            'Folglich müssen digitale Kompetenzen stärker gefördert werden.',
            'Allerdings sollte man mögliche Nachteile nicht unterschätzen.',
            'Aus diesem Grund halte ich eine ausgewogene Lösung für sinnvoll.'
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
        writing: 'Schreiben Sie eine strukturierte Stellungnahme zum Thema: Sollten Unternehmen ihren Mitarbeitern mehr Möglichkeiten zum Homeoffice anbieten? Nennen Sie Vorteile, Nachteile und Ihre eigene Meinung.'
      }
    ]
  }
];

/* =========================================================
   AUDIO COMPONENT
   German text-to-speech with voice loading and controls
========================================================= */

function AudioButton({ text: speechText, compact = false }) {
  const [playing, setPlaying] = useState(false);

  const speak = () => {
    if (!speechText || typeof window === 'undefined') return;

    if (!('speechSynthesis' in window)) {
      alert('Your browser does not support German audio playback.');
      return;
    }

    window.speechSynthesis.cancel();
    setPlaying(false);

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'de-DE';
    utterance.rate = 0.88;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const germanVoice = voices.find(voice =>
      voice.lang?.toLowerCase().startsWith('de')
    );

    if (germanVoice) {
      utterance.voice = germanVoice;
    }

    utterance.onstart = () => setPlaying(true);
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      className="b2-audio"
      onClick={speak}
      title="Listen to German pronunciation"
      aria-label={`Listen to: ${speechText}`}
      style={compact ? { padding: '5px 8px', margin: '3px' } : {}}
    >
      {playing ? '🔊 Playing...' : '🔊 Listen'}
    </button>
  );
}

/* =========================================================
   GERMAN PASSAGE
   Every displayed German sentence has its own audio control
========================================================= */

function GermanPassage({ sentences, style = {} }) {
  return (
    <div>
      {sentences.map((sentence, index) => (
        <div
          key={index}
          className="b2-passage-sentence"
          style={style}
        >
          <span>{sentence}</span>
          <AudioButton text={sentence} compact />
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   MAIN COURSE
========================================================= */

export default function B2Course() {
  const [activeSection, setActiveSection] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState('lesson');

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge_b2_completed') || '[]'
      );
    } catch {
      return [];
    }
  });

  const [completedSections, setCompletedSections] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge_b2_sections') || '[]'
      );
    } catch {
      return [];
    }
  });

  const [writing, setWriting] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge_b2_writing') || '{}'
      );
    } catch {
      return {};
    }
  });

  const [sentencePractice, setSentencePractice] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('deutschbridge_b2_sentence_practice') || '{}'
      );
    } catch {
      return {};
    }
  });

  const section = courseSections[activeSection];
  const lesson = section.lessons[activeLesson];
  const lessonKey = `${activeSection}-${activeLesson}`;

  /* ---------------------------------------------------------
     SAVE COURSE DATA
  --------------------------------------------------------- */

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
    localStorage.setItem(
      'deutschbridge_b2_sentence_practice',
      JSON.stringify(sentencePractice)
    );
  }, [sentencePractice]);

  /* ---------------------------------------------------------
     CLEAN UP AUDIO
  --------------------------------------------------------- */

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /* ---------------------------------------------------------
     COURSE PROGRESS
  --------------------------------------------------------- */

  const totalLessons = courseSections.reduce(
    (total, item) => total + item.lessons.length,
    0
  );

  const progress = Math.round(
    (completedLessons.length / totalLessons) * 100
  );

  const sectionProgress = section.lessons.filter(
    (_, index) => completedLessons.includes(`${activeSection}-${index}`)
  ).length;

  /* ---------------------------------------------------------
     LESSON COMPLETION
  --------------------------------------------------------- */

  const markLessonComplete = () => {
    const updatedLessons = completedLessons.includes(lessonKey)
      ? completedLessons
      : [...completedLessons, lessonKey];

    setCompletedLessons(updatedLessons);

    const allSectionLessonsComplete = section.lessons.every(
      (_, index) => updatedLessons.includes(`${activeSection}-${index}`)
    );

    if (allSectionLessonsComplete) {
      setCompletedSections(previous =>
        previous.includes(activeSection)
          ? previous
          : [...previous, activeSection]
      );
    }
  };

  /* ---------------------------------------------------------
     NAVIGATION
  --------------------------------------------------------- */

  const selectLesson = (sectionIndex, lessonIndex) => {
    setActiveSection(sectionIndex);
    setActiveLesson(lessonIndex);
    setActiveTab('lesson');

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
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

  /* ---------------------------------------------------------
     SAVE WRITING
  --------------------------------------------------------- */

  const saveWriting = value => {
    setWriting(previous => ({
      ...previous,
      [lessonKey]: value
    }));
  };

  /* ---------------------------------------------------------
     SAVE SENTENCE BUILDING
  --------------------------------------------------------- */

  const saveSentencePractice = value => {
    setSentencePractice(previous => ({
      ...previous,
      [lessonKey]: value
    }));
  };

  /* ---------------------------------------------------------
     TABS
  --------------------------------------------------------- */

  const tabs = [
    ['lesson', '📘 Lesson Guide'],
    ['vocabulary', '📚 Vocabulary'],
    ['grammar', '✍️ Grammar'],
    ['sentences', '🧩 Sentence Building'],
    ['dialogue', '💬 Dialogue'],
    ['reading', '📖 Reading'],
    ['listening', '🎧 Listening'],
    ['speaking', '🎤 Speaking'],
    ['writing', '📝 Writing']
  ];

  /* ---------------------------------------------------------
     COMMON STYLES
  --------------------------------------------------------- */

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

  /* =========================================================
     LESSON GUIDE
  ========================================================= */

  const renderLessonGuide = () => (
    <>
      <div style={cardStyle}>
        <h2>{lesson.title}</h2>

        <h3 style={{ color: '#08a6a6' }}>
          {lesson.subtitle}
        </h3>

        <AudioButton text={lesson.subtitle} />

        <p style={{ lineHeight: '1.8' }}>
          Welcome to this B2 lesson. At this level, your goal is not simply
          to understand individual German sentences. You should be able to
          understand complex ideas, express opinions, compare different
          viewpoints and communicate confidently in professional and
          everyday situations.
        </p>

        <div className="b2-learning-box">
          <h3>Learning Objectives</h3>

          <ul>
            <li>Understand and actively use the lesson vocabulary.</li>
            <li>Understand the grammar structure and when it is appropriate.</li>
            <li>Build more complex German sentences.</li>
            <li>Understand longer spoken and written passages.</li>
            <li>Express opinions with reasons and relevant examples.</li>
            <li>Communicate naturally in discussions and formal situations.</li>
          </ul>
        </div>
      </div>

      <div style={cardStyle}>
        <h3>1. Key Vocabulary</h3>

        <p>
          Begin by studying the most important expressions in this lesson.
          Pay attention to the article, pronunciation and English meaning.
        </p>

        {lesson.vocabulary.slice(0, 5).map((item, index) => (
          <div className="b2-preview-word" key={index}>
            <div>
              <strong>{item[0]}</strong>
              <span>{item[1]}</span>
            </div>

            <AudioButton text={item[0]} />
          </div>
        ))}
      </div>

      <div style={cardStyle}>
        <h3>2. Grammar Focus</h3>

        <h4 style={{ color: '#087f83' }}>
          {lesson.grammar.title}
        </h4>

        <p style={{ lineHeight: '1.8' }}>
          {lesson.grammar.explanation}
        </p>

        <h4>Important Rules</h4>

        <ul>
          {lesson.grammar.rules.slice(0, 3).map((rule, index) => (
            <li key={index} style={{ marginBottom: '10px' }}>
              {rule}
            </li>
          ))}
        </ul>

        <h4>Examples</h4>

        <GermanPassage sentences={lesson.grammar.examples.slice(0, 2)} />
      </div>

      <div style={cardStyle}>
        <h3>3. Reading Preview</h3>

        <p>
          Read the following sentences and listen to their pronunciation.
        </p>

        <GermanPassage sentences={lesson.reading.slice(0, 2)} />
      </div>

      <div style={cardStyle}>
        <h3>4. Your Learning Strategy</h3>

        <div className="b2-learning-box">
          <ol>
            <li>Study the vocabulary and listen to each word.</li>
            <li>Read the grammar explanation carefully.</li>
            <li>Listen to the examples and repeat them aloud.</li>
            <li>Practise creating your own sentences.</li>
            <li>Read the passage and identify its main message.</li>
            <li>Complete the speaking and writing activities.</li>
          </ol>
        </div>
      </div>
    </>
  );

  /* =========================================================
     VOCABULARY
  ========================================================= */

  const renderVocabulary = () => (
    <div style={cardStyle}>
      <h2>Advanced B2 Vocabulary</h2>

      <p>
        Learn the meaning, pronunciation and practical use of each
        expression. Listen carefully and repeat the words aloud.
      </p>

      {lesson.vocabulary.map((item, index) => (
        <div className="b2-vocabulary-item" key={index}>
          <div>
            <strong>{item[0]}</strong>
            <div>{item[1]}</div>
          </div>

          <AudioButton text={item[0]} />
        </div>
      ))}

      <div className="b2-learning-box" style={{ marginTop: '20px' }}>
        <strong>Vocabulary practice</strong>

        <p>
          Choose five expressions from this lesson and create your own
          German sentences. Try to use the expressions in realistic
          situations rather than memorising isolated translations.
        </p>
      </div>
    </div>
  );

  /* =========================================================
     GRAMMAR
  ========================================================= */

  const renderGrammar = () => (
    <div style={cardStyle}>
      <h2>{lesson.grammar.title}</h2>

      <p style={{ lineHeight: '1.8' }}>
        {lesson.grammar.explanation}
      </p>

      <div className="b2-learning-box">
        <h3>Grammar Rules</h3>

        {lesson.grammar.rules.map((rule, index) => (
          <p key={index}>
            <strong>{index + 1}.</strong> {rule}
          </p>
        ))}
      </div>

      <h3>Examples and Pronunciation</h3>

      <p>
        Listen to each example. Pay attention to word order,
        verb position and sentence structure.
      </p>

      <GermanPassage sentences={lesson.grammar.examples} />

      <div className="b2-learning-box" style={{ marginTop: '20px' }}>
        <h3>How to Master This Grammar</h3>

        <ol>
          <li>Understand the explanation before memorising examples.</li>
          <li>Identify the grammatical structure in every example.</li>
          <li>Listen to the sentence and repeat it aloud.</li>
          <li>Change the subject or vocabulary to create new sentences.</li>
          <li>Try using the structure in a longer conversation.</li>
        </ol>
      </div>
    </div>
  );

  /* =========================================================
     SENTENCE BUILDING
  ========================================================= */

  const renderSentenceBuilding = () => (
    <div style={cardStyle}>
      <h2>Sentence Building — Satzbildung</h2>

      <p>
        This activity helps you move from understanding German grammar
        to using it independently. Do not simply copy the examples.
        Create your own sentences using the grammar structure.
      </p>

      <div className="b2-learning-box">
        <h3>Step 1: Study the Model Sentences</h3>

        <GermanPassage sentences={lesson.grammar.examples.slice(0, 3)} />
      </div>

      <div className="b2-learning-box">
        <h3>Step 2: Identify the Structure</h3>

        <p>
          Grammar focus:
        </p>

        <strong style={{ color: '#087f83', fontSize: '18px' }}>
          {lesson.grammar.title}
        </strong>

        <p style={{ marginTop: '10px' }}>
          Think about how the sentence is constructed. Identify the
          important verb forms, connectors and word order.
        </p>
      </div>

      <div className="b2-learning-box">
        <h3>Step 3: Create Your Own Sentences</h3>

        <p>
          Write at least five original German sentences using the
          grammar structure from this lesson.
        </p>

        <p>
          Try to include different subjects, situations and vocabulary.
          Your sentences should communicate complete ideas.
        </p>

        <textarea
          value={sentencePractice[lessonKey] || ''}
          onChange={event => saveSentencePractice(event.target.value)}
          placeholder="Schreiben Sie Ihre eigenen deutschen Sätze hier..."
          className="b2-practice-textarea"
        />

        <p className="b2-save-message">
          Your sentence-building practice is saved automatically.
        </p>
      </div>

      <div className="b2-learning-box">
        <h3>Step 4: Self-Review</h3>

        <ul>
          <li>Did you use the correct grammatical structure?</li>
          <li>Is the verb in the correct position?</li>
          <li>Did you use the correct verb form?</li>
          <li>Are your sentences complete and understandable?</li>
          <li>Can you use the same structure in conversation?</li>
        </ul>
      </div>
    </div>
  );

  /* =========================================================
     DIALOGUE
  ========================================================= */

  const renderDialogue = () => (
    <div style={cardStyle}>
      <h2>German Conversation — Dialog</h2>

      <p>
        Listen to both speakers. Pay attention to natural expressions,
        sentence structure and the way opinions are communicated.
      </p>

      {lesson.dialogue.map((line, index) => (
        <div
          key={index}
          className="b2-dialogue-line"
          style={{
            background: line[0] === 'A' ? '#e5f7f7' : '#f1f5f9'
          }}
        >
          <strong>Speaker {line[0]}</strong>

          <p style={germanTextStyle}>
            {line[1]}
          </p>

          <AudioButton text={line[1]} />
        </div>
      ))}

      <div className="b2-learning-box">
        <h3>Conversation Practice</h3>

        <ol>
          <li>Listen to the entire conversation.</li>
          <li>Repeat each sentence after the speaker.</li>
          <li>Practise both roles.</li>
          <li>Try to reproduce the conversation without reading.</li>
          <li>Change some expressions and create your own dialogue.</li>
        </ol>
      </div>
    </div>
  );

  /* =========================================================
     READING
  ========================================================= */

  const renderReading = () => (
    <div style={cardStyle}>
      <h2>Reading Comprehension — Lesen</h2>

      <p>
        Read the complete passage carefully. Listen to every sentence
        and pay attention to how the ideas are connected.
      </p>

      <GermanPassage sentences={lesson.reading} />

      <div className="b2-learning-box" style={{ marginTop: '20px' }}>
        <h3>Reading Comprehension Practice</h3>

        <ol>
          <li>What is the main topic of the passage?</li>
          <li>What are the most important arguments?</li>
          <li>Which problems or challenges are mentioned?</li>
          <li>What solutions or conclusions are presented?</li>
          <li>Can you summarise the passage in German?</li>
        </ol>

        <p>
          Try to explain the main message in your own words without
          translating every sentence.
        </p>
      </div>
    </div>
  );

  /* =========================================================
     LISTENING
  ========================================================= */

  const renderListening = () => (
    <div style={cardStyle}>
      <h2>Listening Comprehension — Hören</h2>

      <p>
        Listen to each passage carefully. You can replay the audio
        as many times as necessary.
      </p>

      {lesson.listening.map((text, index) => (
        <div className="b2-listening-card" key={index}>
          <strong>Listening Passage {index + 1}</strong>

          <p style={germanTextStyle}>
            {text}
          </p>

          <AudioButton text={text} />
        </div>
      ))}

      <div className="b2-learning-box">
        <h3>Listening Practice Method</h3>

        <ol>
          <li>Listen once without reading the German text.</li>
          <li>Identify the general topic.</li>
          <li>Listen again and identify important details.</li>
          <li>Read the German sentence and check your understanding.</li>
          <li>Listen once more and repeat the sentence aloud.</li>
        </ol>

        <h3>Comprehension Questions</h3>

        <ul>
          <li>What is the main message?</li>
          <li>Which important information did you hear?</li>
          <li>What conclusion can you draw?</li>
        </ul>
      </div>
    </div>
  );

  /* =========================================================
     SPEAKING
  ========================================================= */

  const renderSpeaking = () => (
    <div style={cardStyle}>
      <h2>Speaking Practice — Sprechen</h2>

      <p>
        Answer the following questions aloud. At B2 level, your
        responses should include clear explanations, supporting
        arguments and relevant examples.
      </p>

      {lesson.speaking.map((question, index) => (
        <div className="b2-speaking-card" key={index}>
          <h3>Speaking Task {index + 1}</h3>

          <p style={germanTextStyle}>
            {question}
          </p>

          <AudioButton text={question} />
        </div>
      ))}

      <div className="b2-learning-box">
        <h3>B2 Speaking Structure</h3>

        <ol>
          <li><strong>Einleitung:</strong> Introduce the topic.</li>
          <li><strong>Meinung:</strong> State your personal opinion.</li>
          <li><strong>Begründung:</strong> Explain your reasons.</li>
          <li><strong>Beispiele:</strong> Give relevant examples.</li>
          <li><strong>Gegenargument:</strong> Consider another viewpoint.</li>
          <li><strong>Schluss:</strong> Present a clear conclusion.</li>
        </ol>
      </div>
    </div>
  );

  /* =========================================================
     WRITING
  ========================================================= */

  const renderWriting = () => (
    <div style={cardStyle}>
      <h2>Writing Practice — Schreiben</h2>

      <p>
        Complete the following B2 writing task. Organise your ideas
        into clear paragraphs and use appropriate linking expressions.
      </p>

      <div className="b2-learning-box">
        <h3>Writing Task</h3>

        <p style={{ lineHeight: '1.8' }}>
          {lesson.writing}
        </p>
      </div>

      <label htmlFor="b2-writing">
        <strong>Your German Answer</strong>
      </label>

      <textarea
        id="b2-writing"
        value={writing[lessonKey] || ''}
        onChange={event => saveWriting(event.target.value)}
        placeholder="Schreiben Sie Ihre Antwort hier auf Deutsch..."
        className="b2-practice-textarea"
        style={{ minHeight: '300px' }}
      />

      <p className="b2-save-message">
        Your writing is saved automatically on this device.
      </p>

      <div className="b2-learning-box">
        <h3>B2 Writing Checklist</h3>

        <ul>
          <li>Have you answered every part of the task?</li>
          <li>Is your introduction clear?</li>
          <li>Have you organised your ideas into paragraphs?</li>
          <li>Have you explained your arguments?</li>
          <li>Have you used appropriate linking expressions?</li>
          <li>Have you included relevant examples?</li>
          <li>Have you checked grammar, spelling and word order?</li>
          <li>Does your conclusion clearly express your position?</li>
        </ul>
      </div>
    </div>
  );

  /* =========================================================
     CONTENT ROUTER
  ========================================================= */

  const renderContent = () => {
    switch (activeTab) {
      case 'lesson':
        return renderLessonGuide();

      case 'vocabulary':
        return renderVocabulary();

      case 'grammar':
        return renderGrammar();

      case 'sentences':
        return renderSentenceBuilding();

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

      default:
        return renderLessonGuide();
    }
  };

  /* =========================================================
     USER INTERFACE
  ========================================================= */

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

        .b2-audio:focus-visible,
        .b2-tab:focus-visible,
        .b2-primary:focus-visible {
          outline: 3px solid #f59e0b;
          outline-offset: 3px;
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

        .b2-learning-box {
          padding: 18px;
          background: #e5f7f7;
          border-radius: 10px;
          margin-top: 16px;
          line-height: 1.8;
        }

        .b2-learning-box h3 {
          margin-top: 0;
        }

        .b2-learning-box li {
          margin-bottom: 9px;
        }

        .b2-preview-word,
        .b2-vocabulary-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          padding: 13px 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .b2-preview-word strong,
        .b2-vocabulary-item strong {
          display: block;
          color: #102a43;
          font-size: 17px;
        }

        .b2-preview-word span,
        .b2-vocabulary-item div div {
          display: block;
          color: #64748b;
          margin-top: 4px;
        }

        .b2-passage-sentence {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 16px;
          line-height: 1.8;
          color: #102a43;
          margin-bottom: 12px;
          padding: 13px;
          background: #f5f9fc;
          border-radius: 8px;
        }

        .b2-dialogue-line {
          padding: 16px;
          margin-bottom: 12px;
          border-radius: 10px;
        }

        .b2-listening-card,
        .b2-speaking-card {
          padding: 18px;
          background: #f1f5f9;
          border-radius: 10px;
          margin-bottom: 15px;
        }

        .b2-practice-textarea {
          width: 100%;
          min-height: 220px;
          padding: 15px;
          margin-top: 12px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          font-size: 16px;
          line-height: 1.7;
          resize: vertical;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
          color: #102a43;
        }

        .b2-practice-textarea:focus {
          outline: 2px solid #08a6a6;
          border-color: #08a6a6;
        }

        .b2-save-message {
          color: #64748b;
          font-size: 13px;
        }

        @media(max-width: 850px) {
          .b2-layout {
            grid-template-columns: 1fr;
          }

          .b2-sidebar {
            position: static;
          }

          .b2-header {
            padding: 20px;
          }

          .b2-passage-sentence {
            align-items: flex-start;
          }
        }
      `}</style>

      {/* COURSE HEADER */}

      <div className="b2-header">
        <div
          style={{
            display: 'inline-block',
            background: '#08a6a6',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: 'bold'
          }}
        >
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
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px'
            }}
          >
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

      {/* MAIN COURSE LAYOUT */}

      <div className="b2-layout">

        {/* SIDEBAR */}

        <aside className="b2-sidebar">
          <h3 style={{ marginTop: 0 }}>
            B2 Course Sections
          </h3>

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

                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
              >
                <strong>
                  {item.id}. {item.title}
                </strong>

                <div
                  style={{
                    fontSize: '12px',
                    color: '#64748b',
                    marginTop: '4px'
                  }}
                >
                  {item.lessons.filter((_, lessonIndex) =>
                    completedLessons.includes(
                      `${sectionIndex}-${lessonIndex}`
                    )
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
                      onClick={() =>
                        selectLesson(sectionIndex, lessonIndex)
                      }
                    >
                      {completedLessons.includes(
                        `${sectionIndex}-${lessonIndex}`
                      )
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

        {/* LESSON CONTENT */}

        <main>
          <div
            style={{
              ...cardStyle,
              marginBottom: '16px'
            }}
          >
            <div
              style={{
                fontSize: '13px',
                color: '#08a6a6',
                fontWeight: 'bold'
              }}
            >
              SECTION {section.id} — LESSON {activeLesson + 1}
            </div>

            <h2 style={{ marginBottom: '5px' }}>
              {lesson.title}
            </h2>

            <p style={{ color: '#64748b' }}>
              {lesson.subtitle}
              <AudioButton text={lesson.subtitle} compact />
            </p>

            <p>{section.description}</p>

            <div
              style={{
                background: '#f1f5f9',
                padding: '12px',
                borderRadius: '8px'
              }}
            >
              <strong>Section progress:</strong>{' '}
              {sectionProgress} / {section.lessons.length} lessons completed
            </div>
          </div>

          {/* LESSON TABS */}

          <div className="b2-tabs">
            {tabs.map(tab => (
              <button
                key={tab[0]}
                className={`b2-tab ${
                  activeTab === tab[0] ? 'active' : ''
                }`}
                onClick={() => {
                  setActiveTab(tab[0]);

                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
              >
                {tab[1]}
              </button>
            ))}
          </div>

          {/* ACTIVE LESSON CONTENT */}

          {renderContent()}

          {/* LESSON NAVIGATION */}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '10px',
              flexWrap: 'wrap',
              marginTop: '20px',
              padding: '15px',
              background: 'white',
              borderRadius: '12px'
            }}
          >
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
            <p
              style={{
                color: '#087f55',
                fontWeight: 'bold',
                textAlign: 'center'
              }}
            >
              ✓ You have completed this lesson.
            </p>
          )}
        </main>
      </div>

      {/* COURSE INFORMATION */}

      <div
        style={{
          marginTop: '25px',
          padding: '20px',
          background: '#e5f7f7',
          borderRadius: '12px'
        }}
      >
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
          These are course learning activities, not a complete official
          Goethe mock examination. A separate timed examination simulation
          can be added for full examination practice.
        </p>
      </div>
    </div>
  );
}