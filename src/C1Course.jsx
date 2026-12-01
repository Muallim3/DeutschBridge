import { useState, useEffect } from 'react';
import './App.css';

/* =========================================================
   DEUTSCHBRIDGE — C1 ADVANCED GERMAN COURSE
   8 SECTIONS | 16 LESSONS
   Goethe-Zertifikat C1 Preparation
========================================================= */

const courseData = [
  {
    section: '1',
    title: 'Academic German and Higher Education',
    description: 'Develop advanced academic communication and argumentation.',
    lessons: [
      {
        title: 'Academic Discussions and Arguments',
        vocabulary: [
          ['die These', 'thesis', 'Die These muss wissenschaftlich begründet werden.'],
          ['die Forschung', 'research', 'Die Forschung liefert neue Erkenntnisse.'],
          ['der Standpunkt', 'point of view', 'Ich möchte meinen Standpunkt erläutern.'],
          ['die Erkenntnis', 'finding / insight', 'Diese Erkenntnis ist besonders wichtig.'],
          ['die Voraussetzung', 'requirement / prerequisite', 'Eine wichtige Voraussetzung ist ausreichende Erfahrung.'],
        ],
        grammar: 'Advanced connectors and complex sentence structures',
        grammarExplanation: 'At C1 level, you should connect complex ideas using subordinating conjunctions, concessive expressions and formal linking phrases.',
        grammarExamples: [
          'Obwohl die Ergebnisse überzeugend erscheinen, müssen sie kritisch geprüft werden.',
          'Insofern die Voraussetzungen erfüllt sind, kann das Projekt beginnen.',
          'Nicht nur die Qualität, sondern auch die Zuverlässigkeit spielt eine entscheidende Rolle.',
        ],
        dialogue: [
          ['Professor', 'Wie beurteilen Sie die vorliegenden Forschungsergebnisse?'],
          ['Studentin', 'Meines Erachtens sind die Ergebnisse überzeugend, allerdings gibt es einige Einschränkungen.'],
          ['Professor', 'Könnten Sie Ihre Einschätzung näher begründen?'],
          ['Studentin', 'Selbstverständlich. Besonders hervorzuheben ist die methodische Vorgehensweise.'],
        ],
        reading: 'Wissenschaftliche Diskussionen setzen voraus, dass unterschiedliche Standpunkte berücksichtigt und kritisch hinterfragt werden. Eine überzeugende Argumentation zeichnet sich nicht allein durch fundierte Informationen aus, sondern auch durch eine nachvollziehbare Struktur und präzise Formulierungen.',
        listening: 'In einer wissenschaftlichen Diskussion werden Forschungsergebnisse vorgestellt, kritisch bewertet und mit bestehenden Theorien verglichen. Dabei kommt es darauf an, zwischen gesicherten Erkenntnissen und bloßen Vermutungen zu unterscheiden.',
        speaking: 'Nehmen Sie Stellung zu folgender Aussage: Universitäten sollten stärker auf praktische Fähigkeiten als auf theoretisches Wissen setzen.',
        writing: 'Verfassen Sie einen strukturierten argumentativen Text über die Bedeutung wissenschaftlicher Forschung für die Gesellschaft.',
        question: 'Was zeichnet eine überzeugende wissenschaftliche Argumentation aus?',
        options: [
          'Eine nachvollziehbare Struktur und fundierte Informationen.',
          'Ausschließlich persönliche Meinungen.',
          'Möglichst viele komplizierte Fremdwörter.',
          'Der Verzicht auf unterschiedliche Perspektiven.',
        ],
        answer: 0,
      },
      {
        title: 'Academic Writing and Research',
        vocabulary: [
          ['die Quellenangabe', 'reference / citation', 'Jede wissenschaftliche Arbeit benötigt korrekte Quellenangaben.'],
          ['die Hypothese', 'hypothesis', 'Die Hypothese wird anhand der Daten überprüft.'],
          ['die Auswertung', 'analysis / evaluation', 'Die Auswertung der Ergebnisse dauert mehrere Wochen.'],
          ['die Methodik', 'methodology', 'Die Methodik muss nachvollziehbar sein.'],
          ['der Zusammenhang', 'relationship / connection', 'Zwischen den Variablen besteht ein deutlicher Zusammenhang.'],
        ],
        grammar: 'Passive constructions in formal academic German',
        grammarExplanation: 'The passive voice is frequently used in academic writing to emphasise processes and results rather than the person performing an action.',
        grammarExamples: [
          'Die Daten werden anschließend ausgewertet.',
          'Die Untersuchung wurde unter kontrollierten Bedingungen durchgeführt.',
          'Die Ergebnisse lassen sich eindeutig interpretieren.',
        ],
        dialogue: [
          ['Betreuer', 'Wie weit sind Sie mit Ihrer Forschungsarbeit?'],
          ['Student', 'Die Datenerhebung ist inzwischen abgeschlossen worden.'],
          ['Betreuer', 'Und wie gehen Sie nun weiter vor?'],
          ['Student', 'Zunächst werden die Ergebnisse systematisch ausgewertet.'],
        ],
        reading: 'Eine wissenschaftliche Arbeit erfordert sorgfältige Recherche, eine klare Fragestellung und eine methodisch nachvollziehbare Vorgehensweise. Quellen müssen korrekt angegeben werden, damit die wissenschaftliche Integrität gewährleistet bleibt.',
        listening: 'Bei der Vorbereitung einer wissenschaftlichen Arbeit sollte zunächst eine präzise Forschungsfrage formuliert werden. Anschließend werden geeignete Quellen ausgewählt und die relevanten Informationen systematisch ausgewertet.',
        speaking: 'Erklären Sie, welche Schritte bei der Durchführung einer wissenschaftlichen Untersuchung besonders wichtig sind.',
        writing: 'Schreiben Sie eine formelle Zusammenfassung einer wissenschaftlichen Untersuchung.',
        question: 'Warum müssen wissenschaftliche Quellen korrekt angegeben werden?',
        options: [
          'Damit die wissenschaftliche Nachvollziehbarkeit gewährleistet ist.',
          'Damit der Text länger wird.',
          'Damit persönliche Meinungen ersetzt werden.',
          'Damit keine Forschungsfrage benötigt wird.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '2',
    title: 'Professional Communication and Leadership',
    description: 'Master sophisticated communication in professional environments.',
    lessons: [
      {
        title: 'Leadership and Management',
        vocabulary: [
          ['die Führungsqualität', 'leadership quality', 'Gute Führungsqualitäten sind entscheidend.'],
          ['die Verantwortung', 'responsibility', 'Führungskräfte tragen eine große Verantwortung.'],
          ['die Entscheidungsfindung', 'decision-making', 'Eine strukturierte Entscheidungsfindung ist hilfreich.'],
          ['die Zusammenarbeit', 'cooperation', 'Die Zusammenarbeit im Team funktioniert hervorragend.'],
          ['die Konfliktlösung', 'conflict resolution', 'Eine konstruktive Konfliktlösung ist notwendig.'],
        ],
        grammar: 'Nominalisation in formal German',
        grammarExplanation: 'Nominalisation allows verbs and adjectives to become nouns. It is common in professional reports and formal communication.',
        grammarExamples: [
          'Nachdem die Entscheidung getroffen wurde, begann die Umsetzung.',
          'Nach der Entscheidung begann die Umsetzung.',
          'Die erfolgreiche Zusammenarbeit trägt zum Unternehmenserfolg bei.',
        ],
        dialogue: [
          ['Geschäftsführer', 'Wie können wir die Zusammenarbeit verbessern?'],
          ['Mitarbeiterin', 'Meiner Ansicht nach sollten die Verantwortlichkeiten klarer verteilt werden.'],
          ['Geschäftsführer', 'Das klingt sinnvoll. Welche Maßnahmen schlagen Sie vor?'],
          ['Mitarbeiterin', 'Regelmäßige Gespräche könnten die Kommunikation erheblich verbessern.'],
        ],
        reading: 'Moderne Führungskräfte müssen nicht nur wirtschaftliche Entscheidungen treffen, sondern auch soziale Verantwortung übernehmen. Transparente Kommunikation, gegenseitiger Respekt und eine konstruktive Feedbackkultur bilden die Grundlage erfolgreicher Teams.',
        listening: 'Eine gute Führungskraft zeichnet sich dadurch aus, dass sie Entscheidungen nachvollziehbar kommuniziert, Verantwortung übernimmt und die Fähigkeiten ihrer Mitarbeiter gezielt fördert.',
        speaking: 'Diskutieren Sie, welche Eigenschaften eine erfolgreiche Führungskraft besitzen sollte.',
        writing: 'Verfassen Sie einen Bericht über die Bedeutung moderner Führungskompetenzen.',
        question: 'Welche Grundlage unterstützt eine erfolgreiche Zusammenarbeit?',
        options: [
          'Transparente Kommunikation und gegenseitiger Respekt.',
          'Unklare Verantwortlichkeiten.',
          'Fehlende Rückmeldungen.',
          'Einseitige Entscheidungen.',
        ],
        answer: 0,
      },
      {
        title: 'Negotiation and Conflict Resolution',
        vocabulary: [
          ['die Verhandlung', 'negotiation', 'Die Verhandlungen werden nächste Woche fortgesetzt.'],
          ['der Kompromiss', 'compromise', 'Beide Seiten konnten einen Kompromiss finden.'],
          ['das Entgegenkommen', 'accommodation / concession', 'Vielen Dank für Ihr Entgegenkommen.'],
          ['die Einigung', 'agreement', 'Eine endgültige Einigung wurde erzielt.'],
          ['die Meinungsverschiedenheit', 'disagreement', 'Die Meinungsverschiedenheit konnte geklärt werden.'],
        ],
        grammar: 'Concessive and conditional expressions',
        grammarExplanation: 'Use expressions such as selbst wenn, sofern, vorausgesetzt dass and ungeachtet dessen to express complex conditions and concessions.',
        grammarExamples: [
          'Selbst wenn wir unterschiedlicher Meinung sind, sollten wir sachlich bleiben.',
          'Sofern beide Seiten zustimmen, kann die Vereinbarung unterzeichnet werden.',
          'Vorausgesetzt, dass alle Bedingungen erfüllt sind, steht dem Abschluss nichts im Wege.',
        ],
        dialogue: [
          ['Verhandler', 'Wir halten Ihr Angebot für nicht ausreichend.'],
          ['Partnerin', 'Ich kann nachvollziehen, dass Sie andere Vorstellungen haben.'],
          ['Verhandler', 'Könnten Sie uns entgegenkommen?'],
          ['Partnerin', 'Unter bestimmten Voraussetzungen wäre ein Kompromiss denkbar.'],
        ],
        reading: 'Erfolgreiche Verhandlungen beruhen auf gegenseitigem Verständnis und der Bereitschaft, unterschiedliche Interessen miteinander zu vereinbaren. Entscheidend ist, dass beide Parteien ihre Positionen sachlich vertreten.',
        listening: 'Bei schwierigen Verhandlungen ist es wichtig, aufmerksam zuzuhören und die Interessen der anderen Seite zu berücksichtigen. Ein tragfähiger Kompromiss kann langfristig zu einer stabilen Geschäftsbeziehung führen.',
        speaking: 'Beschreiben Sie eine Situation, in der ein Kompromiss notwendig war. Wie wurde das Problem gelöst?',
        writing: 'Schreiben Sie eine formelle E-Mail, in der Sie auf einen Verhandlungsvorschlag reagieren.',
        question: 'Was ist bei einer erfolgreichen Verhandlung besonders wichtig?',
        options: [
          'Die Interessen beider Seiten berücksichtigen.',
          'Die andere Partei ignorieren.',
          'Auf jeden Kompromiss verzichten.',
          'Unrealistische Forderungen stellen.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '3',
    title: 'Society, Politics and Global Challenges',
    description: 'Discuss complex social and political developments.',
    lessons: [
      {
        title: 'Social Inequality and Integration',
        vocabulary: [
          ['die Chancengleichheit', 'equal opportunities', 'Chancengleichheit ist ein wichtiges gesellschaftliches Ziel.'],
          ['die Benachteiligung', 'disadvantage', 'Niemand sollte aufgrund seiner Herkunft benachteiligt werden.'],
          ['die Integration', 'integration', 'Integration erfordert gegenseitiges Verständnis.'],
          ['die Teilhabe', 'participation', 'Gesellschaftliche Teilhabe sollte allen ermöglicht werden.'],
          ['die Ungleichheit', 'inequality', 'Wirtschaftliche Ungleichheit stellt eine Herausforderung dar.'],
        ],
        grammar: 'Relative clauses with prepositions',
        grammarExplanation: 'Relative clauses provide additional information about people, objects and abstract concepts. At C1 level, practise relative pronouns with prepositions.',
        grammarExamples: [
          'Die Gesellschaft, in der wir leben, verändert sich ständig.',
          'Die Menschen, mit denen wir zusammenarbeiten, prägen unseren Alltag.',
          'Die Maßnahmen, auf die sich die Regierung geeinigt hat, werden umgesetzt.',
        ],
        dialogue: [
          ['Moderatorin', 'Wie lässt sich gesellschaftliche Ungleichheit verringern?'],
          ['Experte', 'Ein wichtiger Ansatz besteht darin, Bildungschancen gerechter zu verteilen.'],
          ['Moderatorin', 'Welche Rolle spielt dabei die Politik?'],
          ['Experte', 'Die Politik muss langfristige und nachhaltige Maßnahmen entwickeln.'],
        ],
        reading: 'Gesellschaftliche Ungleichheit beeinflusst zahlreiche Lebensbereiche. Besonders der Zugang zu Bildung, Gesundheitsversorgung und Beschäftigungsmöglichkeiten entscheidet darüber, inwieweit Menschen am gesellschaftlichen Leben teilnehmen können.',
        listening: 'Experten betonen, dass Integration nicht ausschließlich von den Zugewanderten abhängt. Auch gesellschaftliche Institutionen müssen Rahmenbedingungen schaffen, die Begegnung und gleichberechtigte Teilhabe ermöglichen.',
        speaking: 'Inwiefern sollte der Staat für Chancengleichheit in der Gesellschaft sorgen?',
        writing: 'Schreiben Sie einen argumentativen Beitrag über gesellschaftliche Ungleichheit und mögliche Lösungsansätze.',
        question: 'Was fördert gesellschaftliche Integration?',
        options: [
          'Gleichberechtigte Teilhabe und gegenseitiges Verständnis.',
          'Die Ausgrenzung bestimmter Gruppen.',
          'Der eingeschränkte Zugang zu Bildung.',
          'Die Vermeidung gesellschaftlicher Begegnungen.',
        ],
        answer: 0,
      },
      {
        title: 'Democracy and Political Participation',
        vocabulary: [
          ['die Mitbestimmung', 'participation in decision-making', 'Mitbestimmung stärkt demokratische Prozesse.'],
          ['die Gesetzgebung', 'legislation', 'Die Gesetzgebung liegt in der Verantwortung des Parlaments.'],
          ['die Bürgerinitiative', 'citizens’ initiative', 'Eine Bürgerinitiative setzt sich für Veränderungen ein.'],
          ['die Meinungsfreiheit', 'freedom of expression', 'Meinungsfreiheit ist ein demokratisches Grundrecht.'],
          ['die Rechenschaftspflicht', 'accountability', 'Politische Verantwortung beinhaltet Rechenschaftspflicht.'],
        ],
        grammar: 'Indirect speech and reported statements',
        grammarExplanation: 'Konjunktiv I is frequently used to report statements objectively without presenting them as your own opinions.',
        grammarExamples: [
          'Der Minister erklärte, die Reform sei notwendig.',
          'Die Expertin betonte, die Situation habe sich verbessert.',
          'Der Sprecher sagte, weitere Maßnahmen würden geprüft.',
        ],
        dialogue: [
          ['Journalistin', 'Wie beurteilen Sie die politische Beteiligung junger Menschen?'],
          ['Politologe', 'Sie ist von entscheidender Bedeutung für eine lebendige Demokratie.'],
          ['Journalistin', 'Welche Möglichkeiten stehen ihnen zur Verfügung?'],
          ['Politologe', 'Neben Wahlen können sie sich in Initiativen und öffentlichen Diskussionen engagieren.'],
        ],
        reading: 'Demokratische Gesellschaften sind auf die aktive Beteiligung ihrer Bürgerinnen und Bürger angewiesen. Wahlen stellen dabei nur eine Form politischer Mitwirkung dar. Öffentliche Debatten und zivilgesellschaftliches Engagement tragen ebenfalls zur demokratischen Entwicklung bei.',
        listening: 'Politische Beteiligung ermöglicht es Bürgerinnen und Bürgern, gesellschaftliche Entwicklungen mitzugestalten. Voraussetzung dafür ist der Zugang zu verlässlichen Informationen und die Möglichkeit, unterschiedliche Positionen frei zu diskutieren.',
        speaking: 'Welche Möglichkeiten haben Bürgerinnen und Bürger, politische Entscheidungen zu beeinflussen?',
        writing: 'Verfassen Sie einen Leserbrief zur Bedeutung politischer Beteiligung.',
        question: 'Welche Funktion hat politische Beteiligung?',
        options: [
          'Sie ermöglicht die Mitgestaltung gesellschaftlicher Entwicklungen.',
          'Sie verhindert öffentliche Diskussionen.',
          'Sie ersetzt sämtliche demokratischen Institutionen.',
          'Sie schränkt die Meinungsfreiheit grundsätzlich ein.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '4',
    title: 'Science, Technology and Innovation',
    description: 'Analyse technological progress and its consequences.',
    lessons: [
      {
        title: 'Artificial Intelligence and Digital Transformation',
        vocabulary: [
          ['die Automatisierung', 'automation', 'Die Automatisierung verändert zahlreiche Arbeitsbereiche.'],
          ['die Datenverarbeitung', 'data processing', 'Die Datenverarbeitung muss sicher erfolgen.'],
          ['die künstliche Intelligenz', 'artificial intelligence', 'Künstliche Intelligenz entwickelt sich rasant.'],
          ['die Innovation', 'innovation', 'Technologische Innovationen schaffen neue Möglichkeiten.'],
          ['die Datenschutzbestimmung', 'data protection regulation', 'Datenschutzbestimmungen müssen eingehalten werden.'],
        ],
        grammar: 'Extended infinitive clauses with zu',
        grammarExplanation: 'Infinitive clauses allow you to express intentions, purposes and relationships between actions in a concise and sophisticated way.',
        grammarExamples: [
          'Es ist wichtig, persönliche Daten verantwortungsvoll zu verwenden.',
          'Unternehmen investieren, um ihre Arbeitsprozesse zu optimieren.',
          'Anstatt menschliche Entscheidungen vollständig zu ersetzen, sollte Technologie sie unterstützen.',
        ],
        dialogue: [
          ['Moderator', 'Welche Auswirkungen hat künstliche Intelligenz auf den Arbeitsmarkt?'],
          ['Expertin', 'Sie verändert Berufsbilder und schafft gleichzeitig neue Tätigkeitsfelder.'],
          ['Moderator', 'Sollten bestimmte Anwendungen stärker reguliert werden?'],
          ['Expertin', 'Ja, insbesondere wenn sensible personenbezogene Daten verarbeitet werden.'],
        ],
        reading: 'Die digitale Transformation verändert Wirtschaft und Gesellschaft grundlegend. Während automatisierte Systeme zahlreiche Prozesse effizienter gestalten, entstehen gleichzeitig neue Fragen hinsichtlich Datenschutz, Verantwortung und der Zukunft menschlicher Arbeit.',
        listening: 'Künstliche Intelligenz kann die Produktivität steigern und komplexe Aufgaben unterstützen. Dennoch müssen Unternehmen sicherstellen, dass automatisierte Entscheidungen transparent und nachvollziehbar bleiben.',
        speaking: 'Diskutieren Sie Chancen und Risiken künstlicher Intelligenz im Berufsleben.',
        writing: 'Verfassen Sie einen Aufsatz über die gesellschaftlichen Folgen der digitalen Transformation.',
        question: 'Welche Herausforderung entsteht durch den Einsatz künstlicher Intelligenz?',
        options: [
          'Die Gewährleistung von Datenschutz und Transparenz.',
          'Die vollständige Abschaffung aller Innovationen.',
          'Die Vermeidung technischer Entwicklungen.',
          'Der Verzicht auf digitale Kommunikation.',
        ],
        answer: 0,
      },
      {
        title: 'Research, Ethics and Scientific Responsibility',
        vocabulary: [
          ['die Forschungsethik', 'research ethics', 'Forschungsethik spielt eine zentrale Rolle.'],
          ['die Verantwortung', 'responsibility', 'Wissenschaftliche Verantwortung darf nicht unterschätzt werden.'],
          ['die Auswirkung', 'impact', 'Die langfristigen Auswirkungen müssen untersucht werden.'],
          ['die Transparenz', 'transparency', 'Transparenz stärkt das Vertrauen in Forschung.'],
          ['die Erkenntnisgewinnung', 'acquisition of knowledge', 'Erkenntnisgewinnung erfordert sorgfältige Untersuchungen.'],
        ],
        grammar: 'Complex participial constructions',
        grammarExplanation: 'Participial constructions help create concise, formal descriptions in academic and journalistic German.',
        grammarExamples: [
          'Die von internationalen Forschern durchgeführte Studie liefert neue Erkenntnisse.',
          'Die sorgfältig ausgewerteten Daten bestätigen die ursprüngliche Annahme.',
          'Die langfristig angelegten Untersuchungen werden fortgesetzt.',
        ],
        dialogue: [
          ['Forscherin', 'Welche ethischen Fragen müssen wir berücksichtigen?'],
          ['Kollege', 'Insbesondere die möglichen Folgen unserer Forschung für die Gesellschaft.'],
          ['Forscherin', 'Wie können wir Transparenz gewährleisten?'],
          ['Kollege', 'Indem wir unsere Methoden und Ergebnisse offen dokumentieren.'],
        ],
        reading: 'Wissenschaftlicher Fortschritt bringt nicht nur neue Erkenntnisse, sondern auch eine besondere Verantwortung mit sich. Forschende müssen die möglichen Folgen ihrer Arbeit berücksichtigen und ethische Grundsätze konsequent einhalten.',
        listening: 'Die wissenschaftliche Verantwortung endet nicht mit der Veröffentlichung einer Studie. Forschungsergebnisse müssen kritisch überprüft und ihre gesellschaftlichen Auswirkungen langfristig beobachtet werden.',
        speaking: 'Sollten wissenschaftliche Entwicklungen grundsätzlich ethisch begrenzt werden? Begründen Sie Ihre Position.',
        writing: 'Schreiben Sie eine Stellungnahme zur ethischen Verantwortung in der modernen Forschung.',
        question: 'Was gehört zur wissenschaftlichen Verantwortung?',
        options: [
          'Die Berücksichtigung möglicher gesellschaftlicher Folgen.',
          'Die Verheimlichung sämtlicher Forschungsmethoden.',
          'Die Veröffentlichung ungeprüfter Ergebnisse.',
          'Der Verzicht auf ethische Grundsätze.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '5',
    title: 'Environment, Climate and Sustainability',
    description: 'Explore environmental policy and sustainable development.',
    lessons: [
      {
        title: 'Climate Change and Environmental Policy',
        vocabulary: [
          ['der Klimawandel', 'climate change', 'Der Klimawandel betrifft sämtliche Regionen der Welt.'],
          ['die Emissionsreduzierung', 'emission reduction', 'Die Emissionsreduzierung ist dringend erforderlich.'],
          ['die Energiewende', 'energy transition', 'Die Energiewende stellt eine große Herausforderung dar.'],
          ['die Ressourcenschonung', 'resource conservation', 'Ressourcenschonung sollte stärker gefördert werden.'],
          ['die Umweltbelastung', 'environmental impact', 'Die Umweltbelastung muss langfristig reduziert werden.'],
        ],
        grammar: 'Conditional sentences and hypothetical situations',
        grammarExplanation: 'Use Konjunktiv II to discuss hypothetical situations, possible consequences and alternative solutions.',
        grammarExamples: [
          'Wenn mehr erneuerbare Energie genutzt würde, könnten Emissionen sinken.',
          'Wäre die Infrastruktur besser ausgebaut, würden mehr Menschen öffentliche Verkehrsmittel nutzen.',
          'Ohne internationale Zusammenarbeit ließen sich viele Umweltprobleme kaum bewältigen.',
        ],
        dialogue: [
          ['Moderatorin', 'Welche Maßnahmen sind im Kampf gegen den Klimawandel besonders wirksam?'],
          ['Experte', 'Die Förderung erneuerbarer Energien ist ein zentraler Bestandteil.'],
          ['Moderatorin', 'Reichen nationale Maßnahmen aus?'],
          ['Experte', 'Nein, internationale Zusammenarbeit ist unverzichtbar.'],
        ],
        reading: 'Der Klimawandel gehört zu den größten Herausforderungen unserer Zeit. Um seine Folgen einzudämmen, sind langfristige politische Strategien, technologische Innovationen und ein verändertes Konsumverhalten erforderlich.',
        listening: 'Um die Klimaziele zu erreichen, müssen verschiedene Bereiche zusammenarbeiten. Dazu gehören die Energieversorgung, der Verkehr, die Industrie und private Haushalte.',
        speaking: 'Welche Verantwortung tragen Einzelpersonen und Regierungen beim Klimaschutz?',
        writing: 'Verfassen Sie einen argumentativen Text über die Wirksamkeit staatlicher Klimaschutzmaßnahmen.',
        question: 'Warum ist internationale Zusammenarbeit beim Klimaschutz wichtig?',
        options: [
          'Weil Umweltprobleme häufig grenzüberschreitende Auswirkungen haben.',
          'Weil Umweltprobleme nur einzelne Städte betreffen.',
          'Weil nationale Maßnahmen grundsätzlich wirkungslos sind.',
          'Weil internationale Vereinbarungen Innovation verhindern.',
        ],
        answer: 0,
      },
      {
        title: 'Sustainable Economy and Consumer Behaviour',
        vocabulary: [
          ['die Kreislaufwirtschaft', 'circular economy', 'Die Kreislaufwirtschaft reduziert unnötigen Abfall.'],
          ['der Ressourcenverbrauch', 'resource consumption', 'Der Ressourcenverbrauch muss langfristig sinken.'],
          ['die Nachhaltigkeit', 'sustainability', 'Nachhaltigkeit ist ein wichtiges Unternehmensziel.'],
          ['die Wiederverwendung', 'reuse', 'Die Wiederverwendung von Materialien spart Ressourcen.'],
          ['das Konsumverhalten', 'consumer behaviour', 'Das Konsumverhalten beeinflusst die Umwelt erheblich.'],
        ],
        grammar: 'Adversative and restrictive expressions',
        grammarExplanation: 'Use expressions such as wohingegen, während, hingegen, allerdings and dennoch to compare contrasting ideas.',
        grammarExamples: [
          'Während die Nachfrage steigt, bleiben die Ressourcen begrenzt.',
          'Das Produkt ist zwar preiswert, allerdings nicht besonders langlebig.',
          'Die Umstellung ist kostspielig; dennoch lohnt sie sich langfristig.',
        ],
        dialogue: [
          ['Berater', 'Wie können Unternehmen nachhaltiger wirtschaften?'],
          ['Unternehmerin', 'Sie sollten Ressourcen effizienter einsetzen und Abfälle reduzieren.'],
          ['Berater', 'Welche Rolle spielen die Verbraucher?'],
          ['Unternehmerin', 'Durch bewusste Kaufentscheidungen können sie nachhaltige Angebote fördern.'],
        ],
        reading: 'Eine nachhaltige Wirtschaft setzt voraus, dass ökologische, soziale und wirtschaftliche Interessen miteinander in Einklang gebracht werden. Besonders die Kreislaufwirtschaft bietet Möglichkeiten, Rohstoffe effizienter zu nutzen und Abfälle zu reduzieren.',
        listening: 'Verbraucher können durch langlebige Produkte, Reparaturen und bewusste Kaufentscheidungen einen Beitrag zur Nachhaltigkeit leisten. Gleichzeitig müssen Unternehmen transparente Informationen bereitstellen.',
        speaking: 'Ist nachhaltiger Konsum in einer modernen Wirtschaft realistisch? Diskutieren Sie.',
        writing: 'Schreiben Sie einen Beitrag über die Verantwortung von Unternehmen und Verbrauchern für nachhaltigen Konsum.',
        question: 'Was ist ein wesentliches Ziel der Kreislaufwirtschaft?',
        options: [
          'Ressourcen möglichst effizient wiederzuverwenden.',
          'Die Lebensdauer von Produkten zu verkürzen.',
          'Den Verbrauch natürlicher Rohstoffe zu erhöhen.',
          'Die Wiederverwendung von Materialien zu verhindern.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '6',
    title: 'Media, Communication and Public Debate',
    description: 'Develop critical media literacy and sophisticated expression.',
    lessons: [
      {
        title: 'Media Literacy and Misinformation',
        vocabulary: [
          ['die Desinformation', 'disinformation', 'Desinformation kann gesellschaftliche Debatten beeinflussen.'],
          ['die Glaubwürdigkeit', 'credibility', 'Die Glaubwürdigkeit einer Quelle muss überprüft werden.'],
          ['die Berichterstattung', 'reporting', 'Die Berichterstattung sollte ausgewogen sein.'],
          ['die Quellenkritik', 'source criticism', 'Quellenkritik ist im digitalen Zeitalter unverzichtbar.'],
          ['die Meinungsbildung', 'formation of opinion', 'Medien beeinflussen die öffentliche Meinungsbildung.'],
        ],
        grammar: 'Advanced modal particles and nuanced expressions',
        grammarExplanation: 'Words such as durchaus, keineswegs, immerhin, schließlich and offenbar help communicate attitude and nuance.',
        grammarExamples: [
          'Die Informationen sind durchaus glaubwürdig.',
          'Diese Behauptung ist keineswegs wissenschaftlich belegt.',
          'Offenbar wurde die ursprüngliche Meldung missverstanden.',
        ],
        dialogue: [
          ['Journalist', 'Wie lässt sich die Glaubwürdigkeit einer Nachricht überprüfen?'],
          ['Redakteurin', 'Zunächst sollte man die ursprüngliche Quelle untersuchen.'],
          ['Journalist', 'Was ist mit Beiträgen in sozialen Medien?'],
          ['Redakteurin', 'Dort ist besondere Vorsicht geboten, da Informationen häufig ungeprüft verbreitet werden.'],
        ],
        reading: 'Die zunehmende Verbreitung digitaler Medien ermöglicht einen schnellen Informationsaustausch. Gleichzeitig steigt das Risiko, dass falsche oder irreführende Informationen verbreitet werden. Kritische Medienkompetenz ist daher unverzichtbar.',
        listening: 'Mediennutzer sollten Informationen aus unterschiedlichen Quellen vergleichen und auf die Herkunft von Nachrichten achten. Eine emotionale Darstellung allein ist kein Beweis für die Richtigkeit einer Meldung.',
        speaking: 'Welche Verantwortung tragen soziale Medien bei der Verbreitung von Informationen?',
        writing: 'Schreiben Sie einen Kommentar über die Bedeutung kritischer Medienkompetenz.',
        question: 'Wie lässt sich die Glaubwürdigkeit einer Nachricht überprüfen?',
        options: [
          'Durch Quellenkritik und den Vergleich verschiedener Informationen.',
          'Durch die Anzahl emotionaler Kommentare.',
          'Durch die ungeprüfte Weiterleitung der Nachricht.',
          'Durch die ausschließliche Nutzung einer einzigen Quelle.',
        ],
        answer: 0,
      },
      {
        title: 'Public Speaking and Persuasive Communication',
        vocabulary: [
          ['die Überzeugungskraft', 'persuasiveness', 'Eine klare Argumentation erhöht die Überzeugungskraft.'],
          ['die rhetorische Strategie', 'rhetorical strategy', 'Die rhetorische Strategie sollte zum Publikum passen.'],
          ['die Einwandbehandlung', 'handling objections', 'Eine gute Einwandbehandlung stärkt die Diskussion.'],
          ['die Kernaussage', 'central message', 'Die Kernaussage muss deutlich formuliert werden.'],
          ['die Verständlichkeit', 'clarity / comprehensibility', 'Verständlichkeit ist bei Präsentationen entscheidend.'],
        ],
        grammar: 'Sophisticated discourse markers',
        grammarExplanation: 'Discourse markers help structure presentations, clarify arguments and guide listeners through complex information.',
        grammarExamples: [
          'Zunächst möchte ich auf die Ursachen eingehen.',
          'Darüber hinaus ist ein weiterer Aspekt zu berücksichtigen.',
          'Abschließend lässt sich festhalten, dass mehrere Faktoren eine Rolle spielen.',
        ],
        dialogue: [
          ['Moderator', 'Wie bereitet man eine überzeugende Präsentation vor?'],
          ['Referentin', 'Zunächst sollte man die zentrale Botschaft klar definieren.'],
          ['Moderator', 'Wie geht man mit kritischen Fragen um?'],
          ['Referentin', 'Man sollte ruhig bleiben und sachlich auf die Einwände eingehen.'],
        ],
        reading: 'Überzeugende Kommunikation erfordert nicht nur Fachwissen, sondern auch die Fähigkeit, komplexe Inhalte verständlich zu vermitteln. Eine klare Struktur und passende Beispiele helfen dem Publikum, zentrale Aussagen besser einzuordnen.',
        listening: 'Bei einer Präsentation sollte zunächst das Ziel definiert werden. Anschließend werden die wichtigsten Argumente logisch angeordnet und durch Beispiele oder Daten unterstützt.',
        speaking: 'Halten Sie eine kurze Präsentation über die Bedeutung überzeugender Kommunikation im Berufsleben.',
        writing: 'Verfassen Sie eine Stellungnahme zu der Frage, ob Rhetorik wichtiger ist als Fachwissen.',
        question: 'Was verbessert die Verständlichkeit einer Präsentation?',
        options: [
          'Eine klare Struktur und passende Beispiele.',
          'Unzusammenhängende Argumente.',
          'Der Verzicht auf eine zentrale Aussage.',
          'Möglichst komplizierte Formulierungen ohne Erklärung.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '7',
    title: 'Culture, Literature and Human Behaviour',
    description: 'Interpret complex cultural ideas and human perspectives.',
    lessons: [
      {
        title: 'Cultural Identity and Social Change',
        vocabulary: [
          ['die kulturelle Identität', 'cultural identity', 'Kulturelle Identität entwickelt sich im Laufe des Lebens.'],
          ['der Wertewandel', 'change in values', 'Der Wertewandel beeinflusst gesellschaftliche Strukturen.'],
          ['die Weltanschauung', 'worldview', 'Unterschiedliche Weltanschauungen sollten respektiert werden.'],
          ['die Zugehörigkeit', 'belonging', 'Das Gefühl der Zugehörigkeit ist wichtig.'],
          ['die Vielfalt', 'diversity', 'Kulturelle Vielfalt bereichert die Gesellschaft.'],
        ],
        grammar: 'Subjunctive II for nuanced opinions',
        grammarExplanation: 'Konjunktiv II allows you to express polite disagreement, hypothetical possibilities and carefully qualified opinions.',
        grammarExamples: [
          'Ich würde dieser Einschätzung nur teilweise zustimmen.',
          'Man könnte argumentieren, dass kulturelle Vielfalt neue Perspektiven eröffnet.',
          'Es wäre wünschenswert, unterschiedliche Traditionen stärker zu berücksichtigen.',
        ],
        dialogue: [
          ['Kulturwissenschaftlerin', 'Wie verändert sich kulturelle Identität in einer globalisierten Welt?'],
          ['Kollege', 'Sie wird zunehmend durch unterschiedliche Einflüsse geprägt.'],
          ['Kulturwissenschaftlerin', 'Führt das zwangsläufig zu einem Verlust traditioneller Werte?'],
          ['Kollege', 'Nicht unbedingt. Tradition und Veränderung können durchaus miteinander vereinbar sein.'],
        ],
        reading: 'Kulturelle Identität ist kein unveränderliches Konzept. Sie entwickelt sich durch persönliche Erfahrungen, gesellschaftliche Veränderungen und den Austausch mit anderen Kulturen. Gerade in einer globalisierten Welt entstehen neue Formen kultureller Zugehörigkeit.',
        listening: 'Kulturelle Vielfalt kann gesellschaftliche Entwicklung fördern, sofern unterschiedliche Perspektiven respektiert werden. Dabei ist es wichtig, sowohl gemeinsame Werte als auch individuelle Unterschiede anzuerkennen.',
        speaking: 'Inwiefern verändert Globalisierung die kulturelle Identität eines Menschen?',
        writing: 'Verfassen Sie einen argumentativen Text über Tradition und gesellschaftlichen Wandel.',
        question: 'Wie entwickelt sich kulturelle Identität?',
        options: [
          'Durch persönliche Erfahrungen und gesellschaftliche Einflüsse.',
          'Sie bleibt grundsätzlich unverändert.',
          'Ausschließlich durch staatliche Vorschriften.',
          'Ohne Kontakt zu anderen Menschen.',
        ],
        answer: 0,
      },
      {
        title: 'Literature and Interpretation',
        vocabulary: [
          ['die Erzählperspektive', 'narrative perspective', 'Die Erzählperspektive beeinflusst die Wahrnehmung der Handlung.'],
          ['die Symbolik', 'symbolism', 'Die Symbolik des Romans ist vielschichtig.'],
          ['die Mehrdeutigkeit', 'ambiguity', 'Die Mehrdeutigkeit eröffnet verschiedene Interpretationsmöglichkeiten.'],
          ['die Charakterentwicklung', 'character development', 'Die Charakterentwicklung steht im Mittelpunkt.'],
          ['die Gesellschaftskritik', 'social criticism', 'Das Werk enthält deutliche Gesellschaftskritik.'],
        ],
        grammar: 'Literary interpretation and reported viewpoints',
        grammarExplanation: "Use Konjunktiv I and precise interpretative language to distinguish an author's position from your own interpretation.",
        grammarExamples: [
          'Der Autor verdeutliche, wie stark gesellschaftliche Erwartungen das Individuum beeinflussen.',
          'Die Hauptfigur scheine zunehmend an ihren Entscheidungen zu zweifeln.',
          'Das Symbol könne als Ausdruck innerer Unsicherheit verstanden werden.',
        ],
        dialogue: [
          ['Dozentin', 'Welche Bedeutung hat die Erzählperspektive in diesem Roman?'],
          ['Student', 'Sie beeinflusst maßgeblich, wie die Leser die Ereignisse wahrnehmen.'],
          ['Dozentin', 'Welche Rolle spielt die Symbolik?'],
          ['Student', 'Sie eröffnet zusätzliche Interpretationsebenen.'],
        ],
        reading: 'Literarische Werke spiegeln häufig gesellschaftliche Entwicklungen und individuelle Konflikte wider. Ihre Interpretation erfordert Aufmerksamkeit für sprachliche Gestaltung, Erzählperspektive und symbolische Elemente.',
        listening: 'Bei einer literarischen Interpretation sollte zwischen dem Inhalt eines Werkes und seiner möglichen Bedeutung unterschieden werden. Unterschiedliche Lesarten können nebeneinander bestehen, sofern sie nachvollziehbar begründet werden.',
        speaking: 'Erklären Sie, warum literarische Werke unterschiedlich interpretiert werden können.',
        writing: 'Verfassen Sie eine kurze literarische Analyse eines Romans oder einer Kurzgeschichte.',
        question: 'Was ermöglicht eine differenzierte literarische Interpretation?',
        options: [
          'Die Untersuchung von Sprache, Symbolik und Erzählperspektive.',
          'Die ausschließliche Wiedergabe der Handlung.',
          'Die Vermeidung persönlicher Überlegungen.',
          'Die Annahme, dass es nur eine mögliche Interpretation gibt.',
        ],
        answer: 0,
      },
    ],
  },
  {
    section: '8',
    title: 'C1 Examination Preparation and Advanced Practice',
    description: 'Consolidate your knowledge and prepare for the Goethe-Zertifikat C1.',
    lessons: [
      {
        title: 'Advanced Argumentation and Exam Strategies',
        vocabulary: [
          ['die Stellungnahme', 'statement / opinion', 'Eine überzeugende Stellungnahme benötigt klare Argumente.'],
          ['die Schlussfolgerung', 'conclusion', 'Die Schlussfolgerung sollte logisch sein.'],
          ['die Gegenargumentation', 'counterargument', 'Eine Gegenargumentation stärkt die Analyse.'],
          ['die Differenzierung', 'differentiation', 'Eine differenzierte Betrachtung ist notwendig.'],
          ['die Begründung', 'justification', 'Jede Behauptung benötigt eine nachvollziehbare Begründung.'],
        ],
        grammar: 'Advanced sentence combinations and argument structure',
        grammarExplanation: 'C1 writing requires precise connections between claims, evidence, counterarguments and conclusions.',
        grammarExamples: [
          'Einerseits bietet die Digitalisierung erhebliche Vorteile, andererseits entstehen neue Risiken.',
          'Dies lässt sich insbesondere dadurch erklären, dass gesellschaftliche Strukturen im Wandel sind.',
          'Daraus ergibt sich die Schlussfolgerung, dass langfristige Lösungen erforderlich sind.',
        ],
        dialogue: [
          ['Prüferin', 'Wie würden Sie Ihre Position zu diesem Thema zusammenfassen?'],
          ['Kandidat', 'Ich vertrete die Auffassung, dass langfristige Lösungen kurzfristigen Maßnahmen vorzuziehen sind.'],
          ['Prüferin', 'Welche Gegenargumente würden Sie berücksichtigen?'],
          ['Kandidat', 'Man muss einräumen, dass finanzielle und organisatorische Hindernisse bestehen.'],
        ],
        reading: 'Eine differenzierte Argumentation berücksichtigt unterschiedliche Perspektiven und vermeidet vorschnelle Schlussfolgerungen. Besonders überzeugend sind Texte, in denen Behauptungen durch konkrete Beispiele und nachvollziehbare Begründungen gestützt werden.',
        listening: 'In anspruchsvollen Prüfungsaufgaben kommt es darauf an, Hauptaussagen von Einzelheiten zu unterscheiden. Auch die Haltung des Sprechers und die Beziehung zwischen verschiedenen Argumenten müssen erkannt werden.',
        speaking: 'Nehmen Sie begründet Stellung zu der Frage, ob lebenslanges Lernen in der modernen Gesellschaft unverzichtbar ist.',
        writing: 'Verfassen Sie einen strukturierten argumentativen Aufsatz mit Einleitung, Hauptteil, Gegenargumenten und Schlussfolgerung.',
        question: 'Was macht eine differenzierte Argumentation aus?',
        options: [
          'Die Berücksichtigung unterschiedlicher Perspektiven und nachvollziehbarer Begründungen.',
          'Die Wiederholung derselben Behauptung.',
          'Der Verzicht auf Gegenargumente.',
          'Ausschließlich emotionale Aussagen.',
        ],
        answer: 0,
      },
      {
        title: 'Goethe C1 Examination Simulation',
        vocabulary: [
          ['die Prüfungsanforderung', 'examination requirement', 'Die Prüfungsanforderungen sollten genau verstanden werden.'],
          ['die Bearbeitungszeit', 'working time', 'Die Bearbeitungszeit muss sinnvoll eingeteilt werden.'],
          ['die Textkohärenz', 'text coherence', 'Die Textkohärenz ist ein wichtiges Bewertungskriterium.'],
          ['die Sprachkompetenz', 'language competence', 'Die Sprachkompetenz wird in verschiedenen Bereichen geprüft.'],
          ['die Selbstkorrektur', 'self-correction', 'Eine sorgfältige Selbstkorrektur verbessert die Textqualität.'],
        ],
        grammar: 'Integrated C1 grammar review',
        grammarExplanation: 'Review complex sentence structures, passive voice, reported speech, nominalisation, participial constructions and Konjunktiv II.',
        grammarExamples: [
          'Die Ergebnisse, die gestern veröffentlicht wurden, sind inzwischen ausgewertet worden.',
          'Der Experte erklärte, die Entwicklung sei langfristig positiv.',
          'Obwohl zahlreiche Herausforderungen bestehen, könnten gezielte Maßnahmen erfolgreich sein.',
        ],
        dialogue: [
          ['Prüfer', 'Warum haben Sie sich für diese Position entschieden?'],
          ['Kandidat', 'Ich halte sie für überzeugend, da sie sowohl wirtschaftliche als auch gesellschaftliche Aspekte berücksichtigt.'],
          ['Prüfer', 'Wie würden Sie auf einen gegenteiligen Standpunkt reagieren?'],
          ['Kandidat', 'Ich würde zunächst die Argumente prüfen und anschließend sachlich darauf eingehen.'],
        ],
        reading: 'Die erfolgreiche Teilnahme an einer anspruchsvollen Sprachprüfung erfordert nicht nur umfangreiche Sprachkenntnisse, sondern auch eine gezielte Vorbereitung. Besonders wichtig sind ein differenzierter Wortschatz, Textverständnis und die Fähigkeit, komplexe Sachverhalte klar auszudrücken.',
        listening: 'Bei einer fortgeschrittenen Hörverstehensaufgabe sollten Kandidaten sowohl die zentralen Aussagen als auch die Haltung und Absichten der Sprecher erkennen. Eine strukturierte Notiztechnik kann dabei hilfreich sein.',
        speaking: 'Halten Sie einen strukturierten Kurzvortrag zu einem gesellschaftlichen oder wissenschaftlichen Thema und verteidigen Sie anschließend Ihre Position.',
        writing: 'Verfassen Sie einen anspruchsvollen argumentativen Text zu einem aktuellen gesellschaftlichen Thema. Achten Sie auf Struktur, Kohärenz, sprachliche Präzision und differenzierte Argumente.',
        question: 'Welche Fähigkeiten sind für eine erfolgreiche C1-Prüfung besonders wichtig?',
        options: [
          'Fortgeschrittenes Sprachverständnis und differenzierte Ausdrucksfähigkeit.',
          'Nur das Auswendiglernen einzelner Wörter.',
          'Der Verzicht auf komplexe Satzstrukturen.',
          'Ausschließlich einfache Alltagsgespräche.',
        ],
        answer: 0,
      },
    ],
  },
];

/* =========================================================
   GERMAN AUDIO
========================================================= */

function AudioButton({ text: speechText, label = '🔊 Anhören' }) {
  const [playing, setPlaying] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Audio playback is not supported by this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'de-DE';
    utterance.rate = 0.88;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const germanVoice = voices.find(
      (voice) => voice.lang.toLowerCase().startsWith('de')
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
      onClick={speak}
      className="secondary-button"
      style={{
        padding: '7px 12px',
        fontSize: '13px',
        margin: '5px 5px 5px 0',
      }}
      aria-label={`Play German audio: ${speechText}`}
    >
      {playing ? '🔊 Playing...' : label}
    </button>
  );
}

/* =========================================================
   MAIN COURSE
========================================================= */

export default function C1Course() {
  const [activeSection, setActiveSection] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState('Lesson');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('deutschbridge_c1_progress')) || [];
    } catch {
      return [];
    }
  });

  const section = courseData[activeSection];
  const lesson = section.lessons[activeLesson];

  const lessonId = `${activeSection}-${activeLesson}`;

  useEffect(() => {
    localStorage.setItem(
      'deutschbridge_c1_progress',
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const totalLessons = courseData.reduce(
    (total, item) => total + item.lessons.length,
    0
  );

  const progress = Math.round(
    (completedLessons.length / totalLessons) * 100
  );

  const selectLesson = (sectionIndex, lessonIndex) => {
    setActiveSection(sectionIndex);
    setActiveLesson(lessonIndex);
    setActiveTab('Lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markComplete = () => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons((previous) => [...previous, lessonId]);
    }
  };

  const nextLesson = () => {
    if (activeLesson === 0) {
      selectLesson(activeSection, 1);
    } else if (activeSection < courseData.length - 1) {
      selectLesson(activeSection + 1, 0);
    }
  };

  const previousLesson = () => {
    if (activeLesson === 1) {
      selectLesson(activeSection, 0);
    } else if (activeSection > 0) {
      selectLesson(activeSection - 1, 1);
    }
  };

  const tabs = [
    'Lesson',
    'Vocabulary',
    'Grammar',
    'Dialogue',
    'Reading',
    'Listening',
    'Speaking',
    'Writing',
    'Quiz',
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '10px' }}>
      {/* COURSE HEADER */}
      <div
        style={{
          background: 'linear-gradient(120deg, #102a43, #087f8c)',
          color: 'white',
          padding: '30px',
          borderRadius: '16px',
          marginBottom: '25px',
        }}
      >
        <span className="badge">DEUTSCHBRIDGE C1</span>

        <h1 style={{ color: 'white', marginTop: '15px' }}>
          C1 – Advanced German
        </h1>

        <p style={{ color: '#e0f2f1', lineHeight: 1.8 }}>
          Develop advanced German communication skills, master complex
          language structures and prepare for the Goethe-Zertifikat C1.
        </p>

        <div style={{ marginTop: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: 'white',
              fontSize: '14px',
            }}
          >
            <span>Course Progress</span>
            <strong>{progress}%</strong>
          </div>

          <div
            style={{
              height: '10px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '20px',
              overflow: 'hidden',
              marginTop: '8px',
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: '#35c5bd',
                transition: 'width .3s ease',
              }}
            />
          </div>

          <small style={{ color: '#d0eeee' }}>
            {completedLessons.length} of {totalLessons} lessons completed
          </small>
        </div>
      </div>

      {/* SECTION NAVIGATION */}
      <div className="content-card">
        <h2>C1 Learning Sections</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px',
          }}
        >
          {courseData.map((item, index) => (
            <button
              key={item.section}
              onClick={() => selectLesson(index, 0)}
              className={
                activeSection === index
                  ? 'primary-button'
                  : 'secondary-button'
              }
              style={{
                textAlign: 'left',
                padding: '13px',
                lineHeight: 1.5,
              }}
            >
              <strong>Section {item.section}</strong>
              <br />
              <span style={{ fontSize: '13px' }}>{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* SECTION DESCRIPTION */}
      <div className="content-card">
        <p className="eyebrow">SECTION {section.section} OF 8</p>
        <h2>{section.title}</h2>
        <p>{section.description}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {section.lessons.map((item, index) => (
            <button
              key={item.title}
              onClick={() => selectLesson(activeSection, index)}
              className={
                activeLesson === index
                  ? 'primary-button'
                  : 'secondary-button'
              }
            >
              Lesson {index + 1}
              {completedLessons.includes(`${activeSection}-${index}`)
                ? ' ✓'
                : ''}
            </button>
          ))}
        </div>
      </div>

      {/* LESSON HEADER */}
      <div className="content-card">
        <p className="eyebrow">
          C1 · SECTION {section.section} · LESSON {activeLesson + 1}
        </p>

        <h1 className="page-title">{lesson.title}</h1>

        <span className="badge">
          {completedLessons.includes(lessonId)
            ? '✓ Completed'
            : 'In Progress'}
        </span>
      </div>

      {/* LESSON TABS */}
      <div
        style={{
          display: 'flex',
          gap: '9px',
          flexWrap: 'wrap',
          marginBottom: '22px',
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={
              activeTab === tab
                ? 'primary-button'
                : 'secondary-button'
            }
            style={{ padding: '10px 15px' }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* LESSON CONTENT */}
      <div className="content-card">
        {activeTab === 'Lesson' && (
          <>
            <h2>Welcome to this C1 lesson</h2>

            <p>
              This lesson develops your advanced German skills through
              vocabulary, grammar, communication and examination practice.
            </p>

            <h3>What you will practise</h3>

            <ul style={{ lineHeight: 2 }}>
              <li>Advanced vocabulary and precise expression</li>
              <li>Complex grammar and sentence structures</li>
              <li>Reading comprehension</li>
              <li>Listening comprehension</li>
              <li>Academic and professional communication</li>
              <li>Goethe C1 examination skills</li>
            </ul>

            <button
              className="primary-button"
              onClick={() => setActiveTab('Vocabulary')}
            >
              Start Lesson →
            </button>
          </>
        )}

        {activeTab === 'Vocabulary' && (
          <>
            <h2>Advanced Vocabulary</h2>
            <p>Study the vocabulary and listen to each German example.</p>

            {lesson.vocabulary.map(([word, meaning, example]) => (
              <div
                key={word}
                className="grammar-lesson"
                style={{ marginBottom: '18px' }}
              >
                <h3>{word}</h3>
                <AudioButton text={word} />

                <p>
                  <strong>English:</strong> {meaning}
                </p>

                <div className="grammar-example">
                  <p>{example}</p>
                  <AudioButton text={example} />
                </div>
              </div>
            ))}
          </>
        )}

        {activeTab === 'Grammar' && (
          <>
            <h2>{lesson.grammar}</h2>

            <p>{lesson.grammarExplanation}</p>

            <h3>Examples</h3>

            {lesson.grammarExamples.map((example, index) => (
              <div className="grammar-example" key={index}>
                <p>{example}</p>
                <AudioButton text={example} />
              </div>
            ))}
          </>
        )}

        {activeTab === 'Dialogue' && (
          <>
            <h2>Professional Conversation</h2>

            {lesson.dialogue.map(([speaker, sentence], index) => (
              <div
                key={index}
                style={{
                  background: index % 2 === 0 ? '#f0f8fa' : '#f2faf6',
                  padding: '18px',
                  borderRadius: '10px',
                  marginBottom: '13px',
                }}
              >
                <strong style={{ color: '#078e89' }}>{speaker}</strong>
                <p style={{ fontSize: '17px', marginBottom: '5px' }}>
                  {sentence}
                </p>
                <AudioButton text={sentence} />
              </div>
            ))}
          </>
        )}

        {activeTab === 'Reading' && (
          <>
            <h2>Reading Comprehension</h2>

            <p>
              Read the following passage carefully. Pay attention to
              the main argument, supporting details and the author's position.
            </p>

            <div className="reading-card">
              <p style={{ fontSize: '17px', lineHeight: 2 }}>
                {lesson.reading}
              </p>

              <AudioButton
                text={lesson.reading}
                label="🔊 Listen to Reading"
              />
            </div>

            <h3>Reading Strategy</h3>
            <p>
              Identify the main idea first. Then examine the supporting
              arguments, examples and conclusions.
            </p>
          </>
        )}

        {activeTab === 'Listening' && (
          <>
            <h2>Listening Comprehension</h2>

            <p>
              Listen to the German passage carefully. Try to understand
              the central message before reading the text.
            </p>

            <div className="listening-card">
              <div className="audio-controls">
                <h3>German Listening Exercise</h3>

                <AudioButton
                  text={lesson.listening}
                  label="▶ Play Listening Exercise"
                />

                <button
                  className="secondary-button"
                  onClick={() => {
                    if ('speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                  }}
                >
                  ⏹ Stop
                </button>
              </div>

              <h3>Listening Questions</h3>

              <p>
                What is the central message of the listening passage?
              </p>

              <p>
                Which arguments or examples support the main message?
              </p>

              <details className="transcript">
                <summary>Show Listening Transcript</summary>
                <p>{lesson.listening}</p>
                <AudioButton text={lesson.listening} />
              </details>
            </div>
          </>
        )}

        {activeTab === 'Speaking' && (
          <>
            <h2>Speaking Practice</h2>

            <p>
              Prepare a structured response. Present your argument,
              provide examples and respond to possible counterarguments.
            </p>

            <div className="speaking-card">
              <p className="eyebrow">C1 SPEAKING TASK</p>

              <h3>Deine Aufgabe</h3>

              <p style={{ fontSize: '18px', lineHeight: 1.9 }}>
                {lesson.speaking}
              </p>

              <AudioButton
                text={lesson.speaking}
                label="🔊 Listen to Speaking Task"
              />

              <h3>Suggested Structure</h3>

              <ol style={{ lineHeight: 2 }}>
                <li>Introduce the topic.</li>
                <li>Present your main argument.</li>
                <li>Explain your position with examples.</li>
                <li>Consider an alternative viewpoint.</li>
                <li>Present a clear conclusion.</li>
              </ol>
            </div>
          </>
        )}

        {activeTab === 'Writing' && (
          <WritingPractice
            key={lessonId}
            lesson={lesson}
          />
        )}

        {activeTab === 'Quiz' && (
          <>
            <h2>Lesson Assessment</h2>

            <p>
              Select the correct answer to test your understanding.
            </p>

            <div className="practice-question">
              <h3>{lesson.question}</h3>

              <AudioButton
                text={lesson.question}
                label="🔊 Listen to Question"
              />

              <div style={{ display: 'grid', gap: '12px', marginTop: '20px' }}>
                {lesson.options.map((option, index) => {
                  const isSelected = answers[lessonId] === index;
                  const isCorrect = lesson.answer === index;
                  const hasSubmitted = submitted[lessonId];

                  return (
                    <div key={index}>
                      <button
                        onClick={() => {
                          if (hasSubmitted) return;

                          setAnswers((previous) => ({
                            ...previous,
                            [lessonId]: index,
                          }));
                        }}
                        className={`practice-option ${
                          isSelected ? 'selected' : ''
                        } ${
                          hasSubmitted && isCorrect ? 'correct' : ''
                        } ${
                          hasSubmitted && isSelected && !isCorrect
                            ? 'incorrect'
                            : ''
                        }`}
                        style={{ width: '100%' }}
                      >
                        {String.fromCharCode(65 + index)}. {option}
                      </button>
                    </div>
                  );
                })}
              </div>

              {!submitted[lessonId] ? (
                <button
                  className="primary-button"
                  disabled={answers[lessonId] === undefined}
                  onClick={() => {
                    setSubmitted((previous) => ({
                      ...previous,
                      [lessonId]: true,
                    }));
                  }}
                >
                  Submit Answer
                </button>
              ) : (
                <div className="practice-feedback">
                  {answers[lessonId] === lesson.answer ? (
                    <strong style={{ color: '#16834a' }}>
                      ✓ Excellent! Your answer is correct.
                    </strong>
                  ) : (
                    <strong style={{ color: '#c0392b' }}>
                      Not quite. Review the correct answer and try to
                      understand the explanation.
                    </strong>
                  )}

                  <p>
                    Correct answer:{' '}
                    {lesson.options[lesson.answer]}
                  </p>

                  <button
                    className="secondary-button"
                    onClick={() => {
                      setAnswers((previous) => ({
                        ...previous,
                        [lessonId]: undefined,
                      }));

                      setSubmitted((previous) => ({
                        ...previous,
                        [lessonId]: false,
                      }));
                    }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* LESSON NAVIGATION */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '35px',
        }}
      >
        <button
          className="secondary-button"
          onClick={previousLesson}
          disabled={activeSection === 0 && activeLesson === 0}
        >
          ← Previous Lesson
        </button>

        <button
          className="primary-button"
          onClick={markComplete}
          disabled={completedLessons.includes(lessonId)}
        >
          {completedLessons.includes(lessonId)
            ? '✓ Lesson Completed'
            : 'Mark Lesson Complete'}
        </button>

        <button
          className="primary-button"
          onClick={nextLesson}
          disabled={activeSection === 7 && activeLesson === 1}
        >
          Next Lesson →
        </button>
      </div>

      {/* COURSE COMPLETION */}
      {completedLessons.length === totalLessons && (
        <div className="content-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '55px' }}>🏆</div>

          <h2>Congratulations!</h2>

          <p>
            You have completed all 16 lessons of the DeutschBridge C1 course.
          </p>

          <span className="badge">C1 COURSE COMPLETED</span>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   WRITING PRACTICE WITH SAVED RESPONSES
========================================================= */

function WritingPractice({ lesson }) {
  const storageKey = `deutschbridge_c1_writing_${lesson.title}`;

  const [writing, setWriting] = useState(() => {
    try {
      return localStorage.getItem(storageKey) || '';
    } catch {
      return '';
    }
  });

  const saveWriting = (value) => {
    setWriting(value);

    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // Writing remains available in the current session.
    }
  };

  return (
    <>
      <h2>Advanced Writing Practice</h2>

      <p>
        Develop a structured response using precise vocabulary,
        complex sentence structures and convincing arguments.
      </p>

      <div className="writing-card">
        <p className="eyebrow">C1 WRITING TASK</p>

        <p style={{ fontSize: '17px', lineHeight: 1.9 }}>
          {lesson.writing}
        </p>

        <AudioButton
          text={lesson.writing}
          label="🔊 Listen to Writing Task"
        />

        <h3>Your Response</h3>

        <textarea
          value={writing}
          onChange={(event) => saveWriting(event.target.value)}
          placeholder="Schreiben Sie hier Ihren Text..."
          rows={12}
          style={{ width: '100%' }}
        />

        <p style={{ color: '#078e89', fontSize: '14px' }}>
          ✓ Your writing is saved automatically.
        </p>

        <p style={{ color: '#8293a3', fontSize: '13px' }}>
          Word count: {writing.trim() ? writing.trim().split(/\s+/).length : 0}
        </p>
      </div>

      <div className="content-card">
        <h3>C1 Writing Checklist</h3>

        <ul style={{ lineHeight: 2 }}>
          <li>Is your introduction clear?</li>
          <li>Are your arguments logically organised?</li>
          <li>Have you included relevant examples?</li>
          <li>Have you used advanced vocabulary appropriately?</li>
          <li>Are your grammatical structures accurate?</li>
          <li>Does your conclusion follow logically?</li>
        </ul>
      </div>
    </>
  );
}