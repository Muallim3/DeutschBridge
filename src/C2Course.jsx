import { useEffect, useState } from 'react';
import './App.css';

/* =========================================
   DEUTSCHBRIDGE – C2 GERMAN COURSE
   Goethe-Zertifikat C2 Preparation
========================================= */

const courseData = [
  {
    section: '1. Sprachliche Meisterschaft',
    description: 'Nuanced expression, precision and sophisticated German.',
    lessons: [
      {
        title: 'Nuancen und Bedeutungsunterschiede',
        vocabulary: [
          ['die Nuance', 'subtle distinction'],
          ['die Mehrdeutigkeit', 'ambiguity'],
          ['präzise', 'precise'],
          ['vielschichtig', 'multifaceted'],
          ['die Konnotation', 'connotation'],
          ['die Ausdruckskraft', 'expressiveness'],
          ['differenziert', 'differentiated'],
          ['der Bedeutungsumfang', 'range of meaning'],
        ],
        grammar: 'Advanced Modalität und Ausdrucksnuancen',
        grammarExplanation:
          'At C2 level, speakers use subtle grammatical structures to communicate certainty, possibility, distance, criticism and personal evaluation.',
        grammarExamples: [
          'Es dürfte kaum zu bestreiten sein, dass Sprache unser Denken beeinflusst.',
          'Man hätte durchaus argumentieren können, dass diese Entscheidung vermeidbar gewesen wäre.',
          'Es wäre keineswegs übertrieben, von einem grundlegenden Wandel zu sprechen.',
        ],
        dialogue: [
          ['A', 'Ich halte diese Interpretation für durchaus nachvollziehbar.'],
          ['B', 'Allerdings greift sie meines Erachtens etwas zu kurz.'],
          ['A', 'Inwiefern würden Sie das genauer differenzieren?'],
          ['B', 'Man müsste zunächst zwischen Ursache und Wirkung unterscheiden.'],
        ],
        reading: [
          'Sprachliche Präzision ist weit mehr als die bloße Kenntnis zahlreicher Wörter.',
          'Entscheidend ist vielmehr die Fähigkeit, Bedeutungsnuancen situationsgerecht einzusetzen.',
          'Wer komplexe Sachverhalte differenziert darstellen möchte, muss sowohl den Kontext als auch die möglichen Konnotationen einzelner Begriffe berücksichtigen.',
        ],
        listening: [
          'Die Fähigkeit, sprachliche Feinheiten zu erkennen, zeichnet eine besonders fortgeschrittene Sprachkompetenz aus.',
          'Dabei geht es nicht nur um Grammatik, sondern auch um Stil, Kontext und kommunikative Absicht.',
        ],
        speaking: [
          'Erklären Sie, weshalb sprachliche Präzision in wissenschaftlichen Diskussionen wichtig ist.',
          'Vergleichen Sie die Wirkung einer direkten und einer indirekten Aussage.',
          'Diskutieren Sie, ob Mehrdeutigkeit in der Kommunikation grundsätzlich problematisch ist.',
        ],
        writing:
          'Verfassen Sie einen differenzierten Essay über die Bedeutung sprachlicher Präzision in einer zunehmend digitalen Gesellschaft.',
        question:
          'Welche Fähigkeit ist für eine differenzierte Ausdrucksweise besonders wichtig?',
        options: [
          'Die Verwendung möglichst vieler Fremdwörter.',
          'Die bewusste Auswahl situationsgerechter Ausdrücke.',
          'Der vollständige Verzicht auf komplexe Satzstrukturen.',
          'Die ausschließliche Verwendung kurzer Sätze.',
        ],
        answer: 1,
      },
      {
        title: 'Stilistische Flexibilität',
        vocabulary: [
          ['der Sprachstil', 'language style'],
          ['die Registervariation', 'register variation'],
          ['sachlich', 'objective'],
          ['eloquent', 'eloquent'],
          ['der Sprachgebrauch', 'language usage'],
          ['die Prägnanz', 'conciseness'],
          ['gehoben', 'elevated'],
          ['die Angemessenheit', 'appropriateness'],
        ],
        grammar: 'Nominalstil und Verbalstil',
        grammarExplanation:
          'C2 speakers should move confidently between nominal and verbal constructions depending on the purpose, audience and context.',
        grammarExamples: [
          'Die Umsetzung der Reform erfolgte trotz erheblicher Widerstände.',
          'Obwohl zahlreiche Widerstände auftraten, setzte man die Reform um.',
          'Die zunehmende Digitalisierung verändert die gesellschaftlichen Strukturen grundlegend.',
        ],
        dialogue: [
          ['A', 'Für diesen Bericht würde ich einen sachlichen Stil empfehlen.'],
          ['B', 'Einverstanden. Die Formulierungen sollten dennoch prägnant bleiben.'],
          ['A', 'Bei der Präsentation können wir etwas freier formulieren.'],
          ['B', 'Das hängt letztlich von der Zielgruppe ab.'],
        ],
        reading: [
          'Stilistische Flexibilität gehört zu den wichtigsten Merkmalen einer souveränen Sprachverwendung.',
          'Ein wissenschaftlicher Text verlangt andere sprachliche Mittel als ein persönlicher Kommentar.',
          'Die bewusste Anpassung des Sprachregisters ermöglicht es, Inhalte überzeugend und adressatengerecht zu vermitteln.',
        ],
        listening: [
          'Ein gehobener Sprachstil ist nicht automatisch ein Zeichen für besonders gute Kommunikation.',
          'Vielmehr kommt es darauf an, ob die sprachlichen Mittel dem jeweiligen Kommunikationsziel entsprechen.',
        ],
        speaking: [
          'Beschreiben Sie Unterschiede zwischen formeller und informeller Kommunikation.',
          'Erläutern Sie, wann ein gehobener Sprachstil angemessen ist.',
          'Nehmen Sie Stellung zur Bedeutung sprachlicher Flexibilität.',
        ],
        writing:
          'Schreiben Sie einen argumentativen Text über die Bedeutung stilistischer Flexibilität im Berufsleben.',
        question:
          'Wovon sollte die Wahl des Sprachregisters hauptsächlich abhängen?',
        options: [
          'Ausschließlich vom persönlichen Geschmack.',
          'Von der Länge des Textes.',
          'Von Zielgruppe, Situation und Kommunikationsziel.',
          'Von der Anzahl der verwendeten Fremdwörter.',
        ],
        answer: 2,
      },
    ],
  },

  {
    section: '2. Wissenschaft und Forschung',
    description: 'Academic argumentation, research and critical analysis.',
    lessons: [
      {
        title: 'Wissenschaftliche Argumentation',
        vocabulary: [
          ['die Hypothese', 'hypothesis'],
          ['die Evidenz', 'evidence'],
          ['die Schlussfolgerung', 'conclusion'],
          ['die Prämisse', 'premise'],
          ['der Forschungsansatz', 'research approach'],
          ['die Erkenntnis', 'finding'],
          ['die Validität', 'validity'],
          ['die Widerlegung', 'refutation'],
        ],
        grammar: 'Komplexe Konzessiv- und Kausalstrukturen',
        grammarExplanation:
          'Use sophisticated subordinate clauses to establish relationships between arguments, evidence, limitations and conclusions.',
        grammarExamples: [
          'Obgleich die Ergebnisse vielversprechend erscheinen, bedarf es weiterer Untersuchungen.',
          'Insofern die Hypothese zutrifft, müssten sich vergleichbare Ergebnisse nachweisen lassen.',
          'Zumal die Datenlage unvollständig ist, sollte man voreilige Schlussfolgerungen vermeiden.',
        ],
        dialogue: [
          ['A', 'Wie beurteilen Sie die Aussagekraft dieser Untersuchung?'],
          ['B', 'Die Ergebnisse sind durchaus relevant, allerdings ist die Stichprobe begrenzt.'],
          ['A', 'Würden Sie die Hypothese dennoch als bestätigt ansehen?'],
          ['B', 'Nicht uneingeschränkt. Weitere empirische Untersuchungen wären erforderlich.'],
        ],
        reading: [
          'Wissenschaftliche Erkenntnisse entstehen selten durch isolierte Beobachtungen.',
          'Vielmehr werden Hypothesen formuliert, systematisch überprüft und gegebenenfalls widerlegt.',
          'Die Qualität einer wissenschaftlichen Untersuchung hängt deshalb wesentlich von der Nachvollziehbarkeit ihrer Methoden ab.',
        ],
        listening: [
          'Eine wissenschaftliche Schlussfolgerung muss stets im Verhältnis zur verfügbaren Evidenz betrachtet werden.',
          'Insbesondere bei begrenzten Datensätzen ist methodische Zurückhaltung geboten.',
        ],
        speaking: [
          'Diskutieren Sie die Grenzen empirischer Forschung.',
          'Erklären Sie den Unterschied zwischen Korrelation und Kausalität.',
          'Bewerten Sie die Bedeutung wissenschaftlicher Transparenz.',
        ],
        writing:
          'Verfassen Sie eine wissenschaftlich orientierte Stellungnahme zur Frage, inwiefern Forschung gesellschaftliche Entscheidungen beeinflussen sollte.',
        question:
          'Was ist bei der Bewertung wissenschaftlicher Ergebnisse besonders wichtig?',
        options: [
          'Die persönliche Überzeugung des Forschers.',
          'Die Nachvollziehbarkeit der Methode und die Qualität der Evidenz.',
          'Die Anzahl der veröffentlichten Meinungen.',
          'Die Popularität der Untersuchung.',
        ],
        answer: 1,
      },
      {
        title: 'Kritische Analyse von Forschungsergebnissen',
        vocabulary: [
          ['die Methodik', 'methodology'],
          ['die Stichprobe', 'sample'],
          ['die Verzerrung', 'bias'],
          ['die Reproduzierbarkeit', 'reproducibility'],
          ['die Datengrundlage', 'data basis'],
          ['der Erkenntnisgewinn', 'gain in knowledge'],
          ['die Einschränkung', 'limitation'],
          ['die Aussagekraft', 'significance'],
        ],
        grammar: 'Indirekte Rede und wissenschaftliche Distanz',
        grammarExplanation:
          'Use Konjunktiv I, reporting expressions and cautious language to distinguish reported findings from your own assessment.',
        grammarExamples: [
          'Die Forscher berichten, die Ergebnisse seien statistisch signifikant.',
          'Die Studie lege nahe, dass weitere Faktoren berücksichtigt werden müssten.',
          'Es lasse sich daraus jedoch nicht zwangsläufig eine Kausalität ableiten.',
        ],
        dialogue: [
          ['A', 'Die Studie behauptet, dass die Maßnahme erfolgreich gewesen sei.'],
          ['B', 'Das mag zutreffen, sofern die Datengrundlage repräsentativ ist.'],
          ['A', 'Die Autoren weisen selbst auf methodische Einschränkungen hin.'],
          ['B', 'Diese sollten bei der Interpretation unbedingt berücksichtigt werden.'],
        ],
        reading: [
          'Die kritische Bewertung wissenschaftlicher Ergebnisse setzt ein Verständnis ihrer methodischen Grundlagen voraus.',
          'Insbesondere mögliche Verzerrungen und Einschränkungen müssen offengelegt werden.',
          'Nur so lässt sich beurteilen, in welchem Umfang die Ergebnisse verallgemeinert werden können.',
        ],
        listening: [
          'Die Reproduzierbarkeit gilt als ein wesentliches Qualitätsmerkmal wissenschaftlicher Forschung.',
          'Wenn unabhängige Untersuchungen vergleichbare Ergebnisse erzielen, stärkt dies das Vertrauen in die ursprünglichen Erkenntnisse.',
        ],
        speaking: [
          'Bewerten Sie die Bedeutung der Reproduzierbarkeit in der Forschung.',
          'Erörtern Sie mögliche Ursachen wissenschaftlicher Verzerrungen.',
          'Nehmen Sie Stellung zur Veröffentlichung negativer Forschungsergebnisse.',
        ],
        writing:
          'Schreiben Sie einen analytischen Bericht über Chancen und Grenzen wissenschaftlicher Studien.',
        question:
          'Warum müssen methodische Einschränkungen berücksichtigt werden?',
        options: [
          'Damit Forschungsergebnisse grundsätzlich verworfen werden.',
          'Damit die Aussagekraft der Ergebnisse realistisch beurteilt werden kann.',
          'Damit Studien kürzer werden.',
          'Damit wissenschaftliche Diskussionen vermieden werden.',
        ],
        answer: 1,
      },
    ],
  },

  {
    section: '3. Gesellschaft, Politik und Ethik',
    description: 'Complex social questions and ethical reasoning.',
    lessons: [
      {
        title: 'Gesellschaftlicher Wandel und Verantwortung',
        vocabulary: [
          ['der Strukturwandel', 'structural change'],
          ['die Chancengleichheit', 'equal opportunities'],
          ['die Teilhabe', 'participation'],
          ['die Solidarität', 'solidarity'],
          ['die Selbstbestimmung', 'self-determination'],
          ['die Ungleichheit', 'inequality'],
          ['die Verantwortungsethik', 'ethics of responsibility'],
          ['der Interessenkonflikt', 'conflict of interest'],
        ],
        grammar: 'Irreale Bedingungen und hypothetische Argumentation',
        grammarExplanation:
          'At C2 level, hypothetical constructions allow speakers to explore complex social alternatives and their consequences.',
        grammarExamples: [
          'Wäre die Bildung gerechter verteilt, könnten soziale Unterschiede langfristig abnehmen.',
          'Hätte man frühzeitig reagiert, wären manche Folgen vermeidbar gewesen.',
          'An die Stelle kurzfristiger Interessen müsste eine langfristige Verantwortung treten.',
        ],
        dialogue: [
          ['A', 'Welche Verantwortung trägt der Staat gegenüber benachteiligten Gruppen?'],
          ['B', 'Er sollte Rahmenbedingungen schaffen, die gesellschaftliche Teilhabe ermöglichen.'],
          ['A', 'Reicht eine formale Gleichbehandlung dafür aus?'],
          ['B', 'Nicht unbedingt. Unterschiedliche Ausgangslagen müssen ebenfalls berücksichtigt werden.'],
        ],
        reading: [
          'Gesellschaftlicher Wandel stellt politische Institutionen und Individuen gleichermaßen vor neue Herausforderungen.',
          'Fragen der Chancengleichheit lassen sich nicht allein durch formale Regelungen lösen.',
          'Vielmehr bedarf es langfristiger Maßnahmen, die strukturelle Benachteiligungen erkennen und abbauen.',
        ],
        listening: [
          'Eine gerechte Gesellschaft zeichnet sich nicht ausschließlich durch gleiche Rechte aus.',
          'Entscheidend ist auch, ob Menschen tatsächlich die Möglichkeit haben, diese Rechte wahrzunehmen.',
        ],
        speaking: [
          'Diskutieren Sie, ob Chancengleichheit vollständig erreichbar ist.',
          'Erläutern Sie die Verantwortung des Einzelnen gegenüber der Gesellschaft.',
          'Bewerten Sie die Rolle staatlicher Institutionen beim sozialen Ausgleich.',
        ],
        writing:
          'Verfassen Sie einen differenzierten Essay über das Spannungsverhältnis zwischen individueller Freiheit und gesellschaftlicher Verantwortung.',
        question:
          'Warum reicht formale Gleichbehandlung nicht immer aus?',
        options: [
          'Weil unterschiedliche Ausgangsbedingungen bestehen können.',
          'Weil Gesetze grundsätzlich unwichtig sind.',
          'Weil individuelle Freiheit abgeschafft werden muss.',
          'Weil gesellschaftliche Teilhabe keine Bedeutung hat.',
        ],
        answer: 0,
      },
      {
        title: 'Ethische Dilemmata und Entscheidungsfindung',
        vocabulary: [
          ['das Dilemma', 'dilemma'],
          ['die Gewissensentscheidung', 'decision of conscience'],
          ['die Verhältnismäßigkeit', 'proportionality'],
          ['der Interessenausgleich', 'balancing of interests'],
          ['die moralische Verpflichtung', 'moral obligation'],
          ['die Abwägung', 'weighing up'],
          ['die Zumutbarkeit', 'reasonableness'],
          ['der Grundsatz', 'principle'],
        ],
        grammar: 'Konzessive und adversative Ausdrucksformen',
        grammarExplanation:
          'Use structures such as ungeachtet dessen, nichtsdestotrotz, wohingegen and wenngleich to express contrasting ethical positions.',
        grammarExamples: [
          'Wenngleich die Entscheidung rechtlich zulässig ist, bleibt sie ethisch umstritten.',
          'Die Maßnahme ist wirtschaftlich sinnvoll; nichtsdestotrotz wirft sie moralische Fragen auf.',
          'Ungeachtet der möglichen Vorteile dürfen die Risiken nicht außer Acht gelassen werden.',
        ],
        dialogue: [
          ['A', 'Wie würden Sie in einem solchen ethischen Konflikt entscheiden?'],
          ['B', 'Zunächst müsste ich die betroffenen Interessen gegeneinander abwägen.'],
          ['A', 'Kann es dabei überhaupt eine objektiv richtige Lösung geben?'],
          ['B', 'Nicht immer. Entscheidend ist, dass die Entscheidung nachvollziehbar begründet wird.'],
        ],
        reading: [
          'Ethische Dilemmata entstehen häufig dann, wenn unterschiedliche moralische Verpflichtungen miteinander in Konflikt geraten.',
          'Eine verantwortungsvolle Entscheidung erfordert deshalb die sorgfältige Abwägung möglicher Konsequenzen.',
          'Dabei müssen sowohl individuelle Rechte als auch gesellschaftliche Interessen berücksichtigt werden.',
        ],
        listening: [
          'Moralische Entscheidungen lassen sich nicht immer auf einfache Regeln reduzieren.',
          'Gerade in komplexen Situationen ist es notwendig, unterschiedliche Perspektiven einzubeziehen.',
        ],
        speaking: [
          'Erörtern Sie, ob moralische Entscheidungen objektiv bewertet werden können.',
          'Diskutieren Sie die Grenzen persönlicher Verantwortung.',
          'Beschreiben Sie ein mögliches ethisches Dilemma und entwickeln Sie Lösungsansätze.',
        ],
        writing:
          'Schreiben Sie einen argumentativen Essay über die Bedeutung ethischer Verantwortung in modernen Gesellschaften.',
        question:
          'Was ist bei einem ethischen Dilemma besonders wichtig?',
        options: [
          'Eine möglichst schnelle Entscheidung ohne Prüfung.',
          'Die Berücksichtigung unterschiedlicher Interessen und Konsequenzen.',
          'Die vollständige Vermeidung jeder Verantwortung.',
          'Die ausschließliche Orientierung an wirtschaftlichen Vorteilen.',
        ],
        answer: 1,
      },
    ],
  },

  {
    section: '4. Wirtschaft, Technologie und Innovation',
    description: 'Economic transformation and technological developments.',
    lessons: [
      {
        title: 'Digitale Transformation und Zukunft der Arbeit',
        vocabulary: [
          ['die Automatisierung', 'automation'],
          ['der Fachkräftemangel', 'shortage of skilled workers'],
          ['die Wertschöpfung', 'value creation'],
          ['die Arbeitsmarktentwicklung', 'labour market development'],
          ['die Umstrukturierung', 'restructuring'],
          ['die Effizienzsteigerung', 'increase in efficiency'],
          ['die Anpassungsfähigkeit', 'adaptability'],
          ['die Qualifikationsanforderung', 'qualification requirement'],
        ],
        grammar: 'Partizipialkonstruktionen und Satzverdichtung',
        grammarExplanation:
          'Use participial constructions to create concise, information-rich sentences typical of advanced academic and professional German.',
        grammarExamples: [
          'Die zunehmend automatisierten Arbeitsprozesse verändern zahlreiche Berufsbilder.',
          'Die durch künstliche Intelligenz unterstützten Systeme eröffnen neue Möglichkeiten.',
          'Vor neue Herausforderungen gestellt, müssen sich Unternehmen kontinuierlich anpassen.',
        ],
        dialogue: [
          ['A', 'Wie wird sich die Automatisierung auf den Arbeitsmarkt auswirken?'],
          ['B', 'Einige Tätigkeiten werden wegfallen, während neue Berufsfelder entstehen dürften.'],
          ['A', 'Welche Kompetenzen werden künftig besonders gefragt sein?'],
          ['B', 'Vor allem Anpassungsfähigkeit und die Bereitschaft zum lebenslangen Lernen.'],
        ],
        reading: [
          'Die digitale Transformation verändert nicht nur technische Abläufe, sondern auch wirtschaftliche Strukturen.',
          'Unternehmen müssen ihre Geschäftsmodelle an neue technologische Möglichkeiten anpassen.',
          'Gleichzeitig gewinnt die kontinuierliche Weiterbildung von Beschäftigten zunehmend an Bedeutung.',
        ],
        listening: [
          'Die Automatisierung kann die Produktivität erheblich steigern.',
          'Allerdings hängt es von politischen und wirtschaftlichen Rahmenbedingungen ab, wie die entstehenden Vorteile verteilt werden.',
        ],
        speaking: [
          'Diskutieren Sie Chancen und Risiken der Automatisierung.',
          'Bewerten Sie die Bedeutung lebenslangen Lernens.',
          'Erörtern Sie, ob technologische Innovation zwangsläufig zu mehr Wohlstand führt.',
        ],
        writing:
          'Verfassen Sie einen analytischen Beitrag über die Auswirkungen künstlicher Intelligenz auf die Arbeitswelt.',
        question:
          'Welche Herausforderung entsteht durch die digitale Transformation?',
        options: [
          'Die Notwendigkeit kontinuierlicher Anpassung und Weiterbildung.',
          'Die vollständige Abschaffung aller Dienstleistungen.',
          'Die Unmöglichkeit technologischer Innovation.',
          'Der Wegfall jeglicher wirtschaftlicher Veränderungen.',
        ],
        answer: 0,
      },
      {
        title: 'Wirtschaftliche Zusammenhänge und Globalisierung',
        vocabulary: [
          ['die Lieferkette', 'supply chain'],
          ['die Wettbewerbsfähigkeit', 'competitiveness'],
          ['die Marktregulierung', 'market regulation'],
          ['die Konjunktur', 'economic cycle'],
          ['die Handelspolitik', 'trade policy'],
          ['die Abhängigkeit', 'dependency'],
          ['die Ressourceneffizienz', 'resource efficiency'],
          ['die Wirtschaftsdynamik', 'economic dynamics'],
        ],
        grammar: 'Komplexe Vergleichs- und Verhältnisstrukturen',
        grammarExplanation:
          'Express economic relationships precisely using je ... desto, insofern als, im Vergleich zu and in dem Maße, in dem.',
        grammarExamples: [
          'Je stärker die internationalen Lieferketten verflochten sind, desto größer können gegenseitige Abhängigkeiten werden.',
          'Die wirtschaftliche Entwicklung verläuft anders, als ursprünglich prognostiziert wurde.',
          'In dem Maße, in dem Märkte globalisiert werden, verändern sich auch nationale Wirtschaftsstrukturen.',
        ],
        dialogue: [
          ['A', 'Welche Vorteile bietet die wirtschaftliche Globalisierung?'],
          ['B', 'Sie eröffnet Unternehmen neue Märkte und kann den Wettbewerb fördern.'],
          ['A', 'Welche Risiken sollten dabei nicht unterschätzt werden?'],
          ['B', 'Insbesondere einseitige Abhängigkeiten und die Verletzlichkeit internationaler Lieferketten.'],
        ],
        reading: [
          'Die Globalisierung hat die wirtschaftlichen Beziehungen zwischen Staaten grundlegend verändert.',
          'Internationale Arbeitsteilung ermöglicht Effizienzgewinne, führt jedoch zugleich zu neuen Abhängigkeiten.',
          'Die Herausforderung besteht darin, wirtschaftliche Offenheit mit langfristiger Stabilität zu verbinden.',
        ],
        listening: [
          'Globale Lieferketten sind häufig effizient, können jedoch durch politische Konflikte oder Naturkatastrophen beeinträchtigt werden.',
          'Deshalb gewinnen Diversifizierung und strategische Planung an Bedeutung.',
        ],
        speaking: [
          'Bewerten Sie die Vor- und Nachteile internationaler Arbeitsteilung.',
          'Diskutieren Sie die Bedeutung wirtschaftlicher Unabhängigkeit.',
          'Erörtern Sie, ob Globalisierung stärker reguliert werden sollte.',
        ],
        writing:
          'Schreiben Sie einen Essay über die Zukunft der wirtschaftlichen Globalisierung.',
        question:
          'Welches Risiko können stark verflochtene Lieferketten mit sich bringen?',
        options: [
          'Die vollständige Abschaffung des internationalen Handels.',
          'Eine erhöhte Anfälligkeit gegenüber externen Störungen.',
          'Die automatische Verbesserung aller Arbeitsbedingungen.',
          'Die Unabhängigkeit sämtlicher Volkswirtschaften.',
        ],
        answer: 1,
      },
    ],
  },

  {
    section: '5. Umwelt, Klima und Nachhaltigkeit',
    description: 'Environmental policy and sustainable development.',
    lessons: [
      {
        title: 'Klimapolitik und globale Verantwortung',
        vocabulary: [
          ['die Klimaneutralität', 'climate neutrality'],
          ['der Emissionsausstoß', 'emissions output'],
          ['die Energiewende', 'energy transition'],
          ['die Anpassungsstrategie', 'adaptation strategy'],
          ['die Ressourcenknappheit', 'resource scarcity'],
          ['die Dekarbonisierung', 'decarbonisation'],
          ['die Klimagerechtigkeit', 'climate justice'],
          ['die Folgenabschätzung', 'impact assessment'],
        ],
        grammar: 'Finale und konsekutive Satzverbindungen',
        grammarExplanation:
          'Express purpose and consequences precisely using damit, sodass, weshalb, infolgedessen and mit dem Ziel, dass.',
        grammarExamples: [
          'Die Emissionen müssen reduziert werden, damit die Klimaziele erreichbar bleiben.',
          'Die Temperaturen steigen weiter, sodass Anpassungsmaßnahmen unverzichtbar werden.',
          'Mit dem Ziel, langfristige Schäden zu begrenzen, investieren zahlreiche Staaten in erneuerbare Energien.',
        ],
        dialogue: [
          ['A', 'Welche Maßnahmen halten Sie für besonders wirksam?'],
          ['B', 'Entscheidend wäre eine Kombination aus technologischer Innovation und politischen Anreizen.'],
          ['A', 'Sollten Entwicklungsländer dieselben Verpflichtungen übernehmen?'],
          ['B', 'Ihre unterschiedlichen wirtschaftlichen Voraussetzungen müssen dabei berücksichtigt werden.'],
        ],
        reading: [
          'Die Bewältigung des Klimawandels erfordert eine internationale Zusammenarbeit.',
          'Dabei stehen Staaten vor der Aufgabe, ökologische Notwendigkeiten mit wirtschaftlicher Entwicklung in Einklang zu bringen.',
          'Eine gerechte Klimapolitik muss deshalb sowohl historische Verantwortung als auch gegenwärtige Handlungsmöglichkeiten berücksichtigen.',
        ],
        listening: [
          'Klimaschutzmaßnahmen können langfristig erhebliche wirtschaftliche Vorteile mit sich bringen.',
          'Allerdings müssen die Kosten und Nutzen so verteilt werden, dass gesellschaftliche Akzeptanz erhalten bleibt.',
        ],
        speaking: [
          'Diskutieren Sie die Verantwortung wirtschaftlich starker Staaten.',
          'Bewerten Sie die Wirksamkeit individueller Klimaschutzmaßnahmen.',
          'Erörtern Sie das Spannungsverhältnis zwischen Wirtschaftswachstum und Nachhaltigkeit.',
        ],
        writing:
          'Verfassen Sie eine fundierte Stellungnahme zur Frage, wie internationale Klimapolitik gerechter gestaltet werden kann.',
        question:
          'Was ist für eine gerechte Klimapolitik besonders wichtig?',
        options: [
          'Alle Staaten unabhängig von ihren Voraussetzungen gleich zu behandeln.',
          'Historische Verantwortung und unterschiedliche Handlungsmöglichkeiten zu berücksichtigen.',
          'Wirtschaftliche Entwicklung grundsätzlich zu verhindern.',
          'Internationale Zusammenarbeit zu vermeiden.',
        ],
        answer: 1,
      },
      {
        title: 'Nachhaltige Entwicklung und Ressourcenmanagement',
        vocabulary: [
          ['die Kreislaufwirtschaft', 'circular economy'],
          ['die Wiederverwertbarkeit', 'recyclability'],
          ['der Ressourcenverbrauch', 'resource consumption'],
          ['die Ökobilanz', 'environmental footprint'],
          ['die Entsorgung', 'disposal'],
          ['die Langlebigkeit', 'durability'],
          ['die Rohstoffgewinnung', 'raw material extraction'],
          ['die Umweltverträglichkeit', 'environmental compatibility'],
        ],
        grammar: 'Passivvarianten und unpersönliche Konstruktionen',
        grammarExplanation:
          'Use passive constructions, sich lassen and sein + zu + infinitive to express processes, requirements and possibilities impersonally.',
        grammarExamples: [
          'Der Ressourcenverbrauch lässt sich durch konsequente Wiederverwendung reduzieren.',
          'Die Materialien sind fachgerecht zu entsorgen.',
          'Durch langlebige Produkte kann die Abfallmenge verringert werden.',
        ],
        dialogue: [
          ['A', 'Wie lässt sich eine nachhaltigere Wirtschaft erreichen?'],
          ['B', 'Produkte müssten langlebiger gestaltet und Ressourcen effizienter genutzt werden.'],
          ['A', 'Ist Recycling allein ausreichend?'],
          ['B', 'Nein. Noch wichtiger ist es, Abfälle von vornherein zu vermeiden.'],
        ],
        reading: [
          'Eine nachhaltige Wirtschaft setzt voraus, dass Ressourcen innerhalb ökologischer Grenzen genutzt werden.',
          'Die Kreislaufwirtschaft verfolgt das Ziel, Materialien möglichst lange im Wirtschaftssystem zu halten.',
          'Dafür müssen Produktionsprozesse, Konsumgewohnheiten und Entsorgungssysteme grundlegend überdacht werden.',
        ],
        listening: [
          'Die Wiederverwendung von Materialien kann den Bedarf an neuen Rohstoffen erheblich reduzieren.',
          'Allerdings müssen Produkte bereits bei ihrer Entwicklung auf Reparierbarkeit und Langlebigkeit ausgerichtet werden.',
        ],
        speaking: [
          'Erklären Sie das Prinzip der Kreislaufwirtschaft.',
          'Diskutieren Sie die Verantwortung von Unternehmen und Verbrauchern.',
          'Bewerten Sie die Bedeutung langlebiger Produkte.',
        ],
        writing:
          'Schreiben Sie einen Fachartikel über die Möglichkeiten und Grenzen der Kreislaufwirtschaft.',
        question:
          'Welches Ziel verfolgt die Kreislaufwirtschaft?',
        options: [
          'Den möglichst schnellen Verbrauch natürlicher Ressourcen.',
          'Die möglichst lange Nutzung und Wiederverwendung von Materialien.',
          'Die vollständige Abschaffung industrieller Produktion.',
          'Die Erhöhung vermeidbarer Abfälle.',
        ],
        answer: 1,
      },
    ],
  },

  {
    section: '6. Medien, Kultur und Kommunikation',
    description: 'Media criticism, cultural interpretation and public debate.',
    lessons: [
      {
        title: 'Medienkritik und Informationskompetenz',
        vocabulary: [
          ['die Desinformation', 'disinformation'],
          ['die Quellenkritik', 'source criticism'],
          ['die Meinungsbildung', 'opinion formation'],
          ['die Nachrichtenkompetenz', 'news literacy'],
          ['die Glaubwürdigkeit', 'credibility'],
          ['die Manipulation', 'manipulation'],
          ['die Berichterstattung', 'reporting'],
          ['die Medienlandschaft', 'media landscape'],
        ],
        grammar: 'Distanzierende und relativierende Ausdrucksweisen',
        grammarExplanation:
          'Use cautious formulations to distinguish facts, interpretations, assumptions and reported claims.',
        grammarExamples: [
          'Es lässt sich nicht ohne Weiteres feststellen, ob diese Behauptung zutrifft.',
          'Die Darstellung scheint auf einer unvollständigen Quellenlage zu beruhen.',
          'Es wäre voreilig, daraus eine allgemeingültige Schlussfolgerung zu ziehen.',
        ],
        dialogue: [
          ['A', 'Wie zuverlässig sind Informationen in sozialen Netzwerken?'],
          ['B', 'Das lässt sich pauschal kaum beurteilen.'],
          ['A', 'Welche Kriterien würden Sie zur Überprüfung heranziehen?'],
          ['B', 'Vor allem die Herkunft der Information, ihre Belege und unabhängige Bestätigungen.'],
        ],
        reading: [
          'Die zunehmende Verbreitung digitaler Medien hat den Zugang zu Informationen erheblich erleichtert.',
          'Gleichzeitig wird es schwieriger, verlässliche Nachrichten von gezielter Desinformation zu unterscheiden.',
          'Eine kritische Medienkompetenz ist daher für die demokratische Meinungsbildung unverzichtbar.',
        ],
        listening: [
          'Die Geschwindigkeit digitaler Kommunikation kann dazu führen, dass Informationen ungeprüft weiterverbreitet werden.',
          'Eine sorgfältige Quellenprüfung bleibt deshalb eine zentrale Voraussetzung verantwortungsvollen Medienkonsums.',
        ],
        speaking: [
          'Diskutieren Sie die Verantwortung sozialer Netzwerke für die Verbreitung von Informationen.',
          'Erläutern Sie, wie Desinformation erkannt werden kann.',
          'Bewerten Sie die Bedeutung unabhängiger Medien.',
        ],
        writing:
          'Verfassen Sie einen analytischen Kommentar über die Auswirkungen digitaler Medien auf die öffentliche Meinungsbildung.',
        question:
          'Welche Maßnahme hilft besonders gegen Desinformation?',
        options: [
          'Informationen möglichst schnell weiterzuleiten.',
          'Quellen kritisch zu prüfen und Belege zu vergleichen.',
          'Ausschließlich persönliche Meinungen zu berücksichtigen.',
          'Auf unabhängige Informationen zu verzichten.',
        ],
        answer: 1,
      },
      {
        title: 'Literatur, Kunst und kulturelle Interpretation',
        vocabulary: [
          ['die Deutungsebene', 'level of interpretation'],
          ['das Leitmotiv', 'leitmotif'],
          ['die Symbolik', 'symbolism'],
          ['die Erzählperspektive', 'narrative perspective'],
          ['die Rezeption', 'reception'],
          ['der ästhetische Anspruch', 'aesthetic standard'],
          ['die Gesellschaftskritik', 'social criticism'],
          ['der Interpretationsspielraum', 'room for interpretation'],
        ],
        grammar: 'Konjunktiv I und interpretative Ausdrucksformen',
        grammarExplanation:
          "Use reported speech and cautious interpretative language to distinguish an author's position from your own analysis.",
        grammarExamples: [
          'Der Autor verdeutliche, wie stark gesellschaftliche Erwartungen das Individuum beeinflussen.',
          'Die Hauptfigur scheine zunehmend an ihren Entscheidungen zu zweifeln.',
          'Das Symbol könne als Ausdruck innerer Unsicherheit verstanden werden.',
        ],
        dialogue: [
          ['A', 'Wie interpretieren Sie das zentrale Motiv des Romans?'],
          ['B', 'Es könnte als Ausdruck eines inneren Konflikts verstanden werden.'],
          ['A', 'Würden Sie diese Deutung als eindeutig betrachten?'],
          ['B', 'Keineswegs. Der Text eröffnet mehrere plausible Interpretationsebenen.'],
        ],
        reading: [
          'Literarische Werke spiegeln häufig gesellschaftliche Spannungen und individuelle Konflikte wider.',
          'Ihre Bedeutung erschöpft sich jedoch nicht in einer einzigen Interpretation.',
          'Vielmehr ermöglicht die Mehrdeutigkeit literarischer Sprache unterschiedliche Perspektiven auf menschliche Erfahrungen.',
        ],
        listening: [
          'Die Interpretation eines Kunstwerks hängt sowohl von seinen formalen Eigenschaften als auch vom kulturellen Kontext ab.',
          'Unterschiedliche Generationen können deshalb zu verschiedenen Deutungen gelangen.',
        ],
        speaking: [
          'Diskutieren Sie, ob Kunst eine gesellschaftliche Verantwortung trägt.',
          'Erklären Sie, warum literarische Werke unterschiedlich interpretiert werden können.',
          'Bewerten Sie den Einfluss des kulturellen Hintergrunds auf die Kunstrezeption.',
        ],
        writing:
          'Verfassen Sie eine literaturkritische Analyse, in der Sie die Bedeutung eines Symbols und seine möglichen Interpretationen untersuchen.',
        question:
          'Warum kann ein literarisches Werk unterschiedliche Interpretationen zulassen?',
        options: [
          'Weil literarische Sprache häufig mehrere Bedeutungsebenen eröffnet.',
          'Weil Texte grundsätzlich keine erkennbare Struktur haben.',
          'Weil der kulturelle Kontext bedeutungslos ist.',
          'Weil jede Interpretation automatisch richtig ist.',
        ],
        answer: 0,
      },
    ],
  },

  {
    section: '7. Berufliche und akademische Exzellenz',
    description: 'Professional leadership, negotiation and formal communication.',
    lessons: [
      {
        title: 'Verhandlungen und überzeugende Kommunikation',
        vocabulary: [
          ['die Verhandlungsführung', 'negotiation management'],
          ['der Kompromiss', 'compromise'],
          ['die Interessenvertretung', 'representation of interests'],
          ['der Handlungsspielraum', 'room for manoeuvre'],
          ['die Einigung', 'agreement'],
          ['die Gesprächsstrategie', 'conversation strategy'],
          ['das Entgegenkommen', 'accommodation'],
          ['die Verbindlichkeit', 'binding nature'],
        ],
        grammar: 'Höfliche Distanz und diplomatische Formulierungen',
        grammarExplanation:
          'C2 professional communication requires the ability to disagree, negotiate and make proposals without sounding unnecessarily confrontational.',
        grammarExamples: [
          'Es wäre möglicherweise sinnvoll, einen alternativen Lösungsansatz in Betracht zu ziehen.',
          'Dürfte ich an dieser Stelle einen ergänzenden Vorschlag unterbreiten?',
          'Wir wären Ihnen dankbar, wenn Sie diesen Aspekt nochmals prüfen könnten.',
        ],
        dialogue: [
          ['A', 'Wir würden gerne über die vorgeschlagenen Vertragsbedingungen sprechen.'],
          ['B', 'Selbstverständlich. Welche Punkte sehen Sie als besonders kritisch an?'],
          ['A', 'Vor allem die zeitliche Verpflichtung erscheint uns zu weitreichend.'],
          ['B', 'Vielleicht könnten wir diesbezüglich eine für beide Seiten tragfähige Lösung finden.'],
        ],
        reading: [
          'Erfolgreiche Verhandlungen beruhen nicht ausschließlich auf der Durchsetzung eigener Interessen.',
          'Vielmehr erfordern sie die Fähigkeit, unterschiedliche Perspektiven zu erkennen und gemeinsame Handlungsspielräume auszuloten.',
          'Eine sachliche und zugleich diplomatische Kommunikation trägt wesentlich zu tragfähigen Vereinbarungen bei.',
        ],
        listening: [
          'In komplexen Verhandlungen ist es wichtig, zwischen Positionen und tatsächlichen Interessen zu unterscheiden.',
          'Wer die Interessen der Gegenseite versteht, kann häufig konstruktivere Lösungen entwickeln.',
        ],
        speaking: [
          'Simulieren Sie eine anspruchsvolle berufliche Verhandlung.',
          'Erklären Sie, wie man sachlich widersprechen kann.',
          'Diskutieren Sie die Bedeutung von Kompromissen im Berufsleben.',
        ],
        writing:
          'Verfassen Sie eine formelle geschäftliche Stellungnahme, in der Sie auf einen Vertragsvorschlag reagieren und eigene Bedingungen diplomatisch formulieren.',
        question:
          'Was ist für eine erfolgreiche Verhandlung besonders wichtig?',
        options: [
          'Die Interessen der Gegenseite vollständig zu ignorieren.',
          'Die eigenen Positionen ohne Begründung durchzusetzen.',
          'Unterschiedliche Interessen zu verstehen und Lösungen auszuloten.',
          'Jede Form von Kompromiss zu vermeiden.',
        ],
        answer: 2,
      },
      {
        title: 'Führung, Verantwortung und Konfliktmanagement',
        vocabulary: [
          ['die Führungsverantwortung', 'leadership responsibility'],
          ['die Konfliktbewältigung', 'conflict resolution'],
          ['die Entscheidungsbefugnis', 'decision-making authority'],
          ['die Delegation', 'delegation'],
          ['die Teamdynamik', 'team dynamics'],
          ['die Vermittlung', 'mediation'],
          ['die Verantwortungsübernahme', 'taking responsibility'],
          ['die Konsensbildung', 'consensus building'],
        ],
        grammar: 'Komplexe Relativ- und Infinitivkonstruktionen',
        grammarExplanation:
          'Use extended relative clauses and infinitive constructions to express complex relationships and professional responsibilities precisely.',
        grammarExamples: [
          'Mitarbeitende, deren Kompetenzen gezielt gefördert werden, übernehmen häufig mehr Verantwortung.',
          'Es ist entscheidend, Konflikte frühzeitig anzusprechen, um eine Eskalation zu verhindern.',
          'Führungskräfte haben die Aufgabe, Rahmenbedingungen zu schaffen, innerhalb derer Teams eigenständig arbeiten können.',
        ],
        dialogue: [
          ['A', 'Wie würden Sie mit einem anhaltenden Konflikt im Team umgehen?'],
          ['B', 'Zunächst würde ich versuchen, die unterschiedlichen Interessen sichtbar zu machen.'],
          ['A', 'Was geschieht, wenn keine Einigung erzielt werden kann?'],
          ['B', 'Dann wäre eine neutrale Vermittlung möglicherweise sinnvoll.'],
        ],
        reading: [
          'Moderne Führung erfordert mehr als die bloße Verteilung von Aufgaben.',
          'Führungskräfte müssen Vertrauen schaffen, Konflikte konstruktiv bearbeiten und individuelle Kompetenzen fördern.',
          'Eine nachhaltige Teamkultur entsteht insbesondere dann, wenn Verantwortung geteilt und Kommunikation transparent gestaltet wird.',
        ],
        listening: [
          'Konflikte innerhalb eines Teams müssen nicht zwangsläufig negative Folgen haben.',
          'Werden sie konstruktiv bearbeitet, können sie sogar Innovation und gegenseitiges Verständnis fördern.',
        ],
        speaking: [
          'Diskutieren Sie unterschiedliche Führungsstile.',
          'Erläutern Sie, wie Konflikte konstruktiv gelöst werden können.',
          'Bewerten Sie die Bedeutung emotionaler Intelligenz in Führungspositionen.',
        ],
        writing:
          'Schreiben Sie einen analytischen Bericht über die Voraussetzungen erfolgreicher Führung in internationalen Teams.',
        question:
          'Wann können Konflikte innerhalb eines Teams positive Auswirkungen haben?',
        options: [
          'Wenn sie ignoriert werden.',
          'Wenn sie konstruktiv bearbeitet und unterschiedliche Perspektiven berücksichtigt werden.',
          'Wenn einzelne Personen dauerhaft ausgeschlossen werden.',
          'Wenn Kommunikation vollständig vermieden wird.',
        ],
        answer: 1,
      },
    ],
  },

  {
    section: '8. Goethe-Zertifikat C2 Prüfungsvorbereitung',
    description: 'Advanced examination practice and full language performance.',
    lessons: [
      {
        title: 'C2 Lese- und Hörverstehen',
        vocabulary: [
          ['die Textkohärenz', 'text coherence'],
          ['die Argumentationsstruktur', 'argument structure'],
          ['die Kernaussage', 'central message'],
          ['die implizite Bedeutung', 'implicit meaning'],
          ['der Standpunkt', 'position'],
          ['die Schlussfolgerung', 'conclusion'],
          ['die Textintention', 'text intention'],
          ['die Informationsverdichtung', 'information density'],
        ],
        grammar: 'Textanalyse und komplexe Bedeutungsbeziehungen',
        grammarExplanation:
          'At C2 level, reading and listening require understanding explicit information, implied meanings, rhetorical intention and subtle argumentation.',
        grammarExamples: [
          'Die Aussage lässt sich nur im Zusammenhang mit dem vorherigen Argument vollständig verstehen.',
          'Zwischen den beiden Positionen besteht ein grundlegender Widerspruch.',
          'Der Sprecher deutet an, dass die eigentliche Problematik bislang unterschätzt worden sei.',
        ],
        dialogue: [
          ['A', 'Was war Ihrer Meinung nach die zentrale Aussage des Beitrags?'],
          ['B', 'Der Sprecher kritisierte vor allem die einseitige Betrachtungsweise.'],
          ['A', 'Wurde diese Kritik ausdrücklich formuliert?'],
          ['B', 'Nicht vollständig. Sie ergab sich hauptsächlich aus dem argumentativen Zusammenhang.'],
        ],
        reading: [
          'Die Fähigkeit zum differenzierten Leseverstehen zeigt sich insbesondere im Umgang mit komplexen Texten.',
          'Fortgeschrittene Leserinnen und Leser erkennen nicht nur explizite Informationen, sondern auch implizite Bedeutungen und rhetorische Strategien.',
          'Dabei ist es entscheidend, die Argumentationsstruktur eines Textes zu erfassen und zwischen Haupt- und Nebenargumenten zu unterscheiden.',
        ],
        listening: [
          'Bei anspruchsvollen Hörtexten kommt es häufig darauf an, unterschiedliche Positionen voneinander abzugrenzen.',
          'Besonders wichtig ist es, ironische, kritische oder indirekte Aussagen im jeweiligen Kontext zu verstehen.',
        ],
        speaking: [
          'Fassen Sie die Kernaussage eines anspruchsvollen Vortrags zusammen.',
          'Analysieren Sie die Argumentationsstrategie eines Redners.',
          'Erklären Sie, wie implizite Bedeutungen erkannt werden können.',
        ],
        writing:
          'Verfassen Sie eine strukturierte Analyse eines anspruchsvollen Sachtextes. Arbeiten Sie die Hauptthese, Argumentationsstruktur und sprachlichen Mittel heraus.',
        question:
          'Was zeichnet das Leseverstehen auf C2-Niveau besonders aus?',
        options: [
          'Das Erkennen einzelner Wörter ohne Kontext.',
          'Das Verstehen expliziter und impliziter Bedeutungen sowie komplexer Argumentationen.',
          'Das ausschließliche Lesen kurzer Alltagstexte.',
          'Das Vermeiden anspruchsvoller Texte.',
        ],
        answer: 1,
      },
      {
        title: 'C2 Schreiben und Sprechen',
        vocabulary: [
          ['die Stellungnahme', 'position statement'],
          ['die Erörterung', 'discussion'],
          ['die Prägnanz', 'conciseness'],
          ['die Überzeugungskraft', 'persuasiveness'],
          ['die Differenziertheit', 'nuance'],
          ['die Gesprächsführung', 'conversation management'],
          ['die Argumentationslinie', 'line of argument'],
          ['die sprachliche Souveränität', 'linguistic mastery'],
        ],
        grammar: 'Ganzheitliche Sprachbeherrschung und Prüfungsausdruck',
        grammarExplanation:
          'C2 requires flexible control of complex sentence structures, precise vocabulary, coherent argumentation and appropriate register.',
        grammarExamples: [
          'Angesichts der Vielschichtigkeit des Problems erscheint eine pauschale Bewertung wenig zielführend.',
          'Ungeachtet der nachvollziehbaren Einwände sollte die langfristige Perspektive stärker berücksichtigt werden.',
          'Es ist keineswegs auszuschließen, dass sich die gegenwärtige Entwicklung als Wendepunkt erweisen könnte.',
        ],
        dialogue: [
          ['A', 'Welche Aspekte würden Sie in Ihrer Präsentation besonders hervorheben?'],
          ['B', 'Zunächst die gesellschaftlichen Auswirkungen, anschließend die wirtschaftlichen Konsequenzen.'],
          ['A', 'Wie würden Sie auf eine abweichende Position reagieren?'],
          ['B', 'Ich würde die Gegenargumente aufgreifen und anschließend meine eigene Position differenziert begründen.'],
        ],
        reading: [
          'Eine überzeugende Argumentation zeichnet sich durch eine klare Struktur, sachliche Begründungen und eine differenzierte Auseinandersetzung mit Gegenpositionen aus.',
          'Dabei sollte die sprachliche Gestaltung stets dem Kommunikationsziel entsprechen.',
          'Auf höchstem Kompetenzniveau geht es nicht darum, möglichst kompliziert zu formulieren, sondern komplexe Gedanken präzise und wirkungsvoll auszudrücken.',
        ],
        listening: [
          'In einer anspruchsvollen Diskussion wird erwartet, dass Gesprächsteilnehmende spontan auf Gegenargumente reagieren können.',
          'Dabei sollten sie ihre Position überzeugend vertreten, ohne die Perspektive anderer zu übergehen.',
        ],
        speaking: [
          'Halten Sie einen strukturierten Vortrag zu einer gesellschaftlichen Streitfrage.',
          'Verteidigen Sie eine Position gegenüber kritischen Rückfragen.',
          'Reagieren Sie spontan auf Gegenargumente und entwickeln Sie Ihre Argumentation weiter.',
        ],
        writing:
          'Schreiben Sie eine anspruchsvolle Erörterung zu folgender Frage: Inwiefern sollte individuelle Freiheit zugunsten gesellschaftlicher Verantwortung eingeschränkt werden dürfen? Begründen Sie Ihre Position differenziert und berücksichtigen Sie Gegenargumente.',
        question:
          'Was kennzeichnet eine überzeugende C2-Argumentation?',
        options: [
          'Eine möglichst große Anzahl komplizierter Wörter.',
          'Eine klare Struktur, differenzierte Argumente und sprachliche Präzision.',
          'Die vollständige Vermeidung von Gegenargumenten.',
          'Eine ausschließlich emotionale Ausdrucksweise.',
        ],
        answer: 1,
      },
    ],
  },
];

/* =========================================
   GERMAN AUDIO COMPONENT
========================================= */

function AudioButton({ text, label = 'Anhören' }) {
  const [speaking, setSpeaking] = useState(false);

  const playAudio = () => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      window.alert('Your browser does not support German audio playback.');
      return;
    }

    window.speechSynthesis.cancel();
    setSpeaking(false);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.88;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const germanVoice = voices.find(
      (voice) => voice.lang.toLowerCase().startsWith('de-de')
    ) || voices.find(
      (voice) => voice.lang.toLowerCase().startsWith('de')
    );

    if (germanVoice) {
      utterance.voice = germanVoice;
    }

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={playAudio}
      title="German audio playback"
      aria-label={`Play German audio: ${text}`}
      style={{
        border: 'none',
        background: '#e6fffa',
        color: '#087f7f',
        borderRadius: '8px',
        padding: '6px 10px',
        cursor: 'pointer',
        fontSize: '13px',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {speaking ? '🔊 Playing' : `🔊 ${label}`}
    </button>
  );
}

/* =========================================
   AUDIO TEXT DISPLAY
========================================= */

function GermanText({ text, style = {} }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '8px',
        ...style,
      }}
    >
      <span style={{ flex: '1 1 200px' }}>{text}</span>
      <AudioButton text={text} />
    </div>
  );
}

/* =========================================
   WRITING PRACTICE
========================================= */

function WritingPractice({ lesson }) {
  const storageKey = `deutschbridge_c2_writing_${lesson.title}`;

  const [writing, setWriting] = useState(() => {
    try {
      return localStorage.getItem(storageKey) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, writing);
    } catch {
      // Continue if browser storage is unavailable.
    }
  }, [writing, storageKey]);

  return (
    <div>
      <h3>✍️ Schreibtraining</h3>

      <p>Ihre Schreibaufgabe:</p>

      <div
        style={{
          background: '#e6fffa',
          padding: '18px',
          borderRadius: '12px',
          marginBottom: '18px',
        }}
      >
        <GermanText text={lesson.writing} />
      </div>

      <textarea
        value={writing}
        onChange={(event) => setWriting(event.target.value)}
        placeholder="Schreiben Sie Ihre Antwort auf Deutsch..."
        aria-label="Your German writing response"
        style={{
          width: '100%',
          minHeight: '230px',
          padding: '15px',
          borderRadius: '10px',
          border: '1px solid #cbd5e1',
          fontSize: '15px',
          lineHeight: 1.7,
          resize: 'vertical',
          boxSizing: 'border-box',
        }}
      />

      <p style={{ color: '#718096', fontSize: '13px' }}>
        Your writing is saved automatically on this device.
      </p>
    </div>
  );
}

/* =========================================
   MAIN C2 COURSE
========================================= */

export default function C2Course() {
  const [sectionIndex, setSectionIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('Lesson');
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('deutschbridge_c2_progress') || '[]'
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const currentSection = courseData[sectionIndex];
  const currentLesson = currentSection.lessons[lessonIndex];

  const lessonId = `${sectionIndex}-${lessonIndex}`;

  const totalLessons = courseData.reduce(
    (total, section) => total + section.lessons.length,
    0
  );

  const progress = Math.round(
    (completedLessons.length / totalLessons) * 100
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        'deutschbridge_c2_progress',
        JSON.stringify(completedLessons)
      );
    } catch {
      // Continue if browser storage is unavailable.
    }
  }, [completedLessons]);

  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
    setActiveTab('Lesson');
  }, [sectionIndex, lessonIndex]);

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

  const markCompleted = () => {
    setCompletedLessons((previous) =>
      previous.includes(lessonId)
        ? previous
        : [...previous, lessonId]
    );
  };

  const selectLesson = (section, lesson) => {
    setSectionIndex(section);
    setLessonIndex(lesson);
  };

  const nextLesson = () => {
    if (lessonIndex < currentSection.lessons.length - 1) {
      setLessonIndex((previous) => previous + 1);
    } else if (sectionIndex < courseData.length - 1) {
      setSectionIndex((previous) => previous + 1);
      setLessonIndex(0);
    }
  };

  const previousLesson = () => {
    if (lessonIndex > 0) {
      setLessonIndex((previous) => previous - 1);
    } else if (sectionIndex > 0) {
      const previousSection = sectionIndex - 1;

      setSectionIndex(previousSection);
      setLessonIndex(
        courseData[previousSection].lessons.length - 1
      );
    }
  };

  const isFirstLesson = sectionIndex === 0 && lessonIndex === 0;

  const isLastLesson =
    sectionIndex === courseData.length - 1 &&
    lessonIndex === currentSection.lessons.length - 1;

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

  const cardStyle = {
    background: '#ffffff',
    padding: '22px',
    borderRadius: '14px',
    marginBottom: '18px',
    boxShadow: '0 3px 12px rgba(16, 42, 67, 0.05)',
    minWidth: 0,
  };

  const headingStyle = {
    color: '#102a43',
    marginTop: 0,
  };

  const primaryButton = {
    background: '#08a6a6',
    color: '#ffffff',
    border: 'none',
    borderRadius: '9px',
    padding: '11px 18px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
  };

  return (
    <div
      style={{
        color: '#102a43',
        fontFamily: 'Arial, sans-serif',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <style>
        {`
          .c2-course-layout {
            display: grid;
            grid-template-columns: minmax(210px, 260px) minmax(0, 1fr);
            gap: 20px;
            align-items: start;
          }

          .c2-course-layout button:focus-visible {
            outline: 3px solid #08a6a6;
            outline-offset: 3px;
          }

          @media (max-width: 760px) {
            .c2-course-layout {
              grid-template-columns: minmax(0, 1fr);
            }
          }
        `}
      </style>

      {/* COURSE HEADER */}

      <div
        style={{
          background: 'linear-gradient(120deg, #102a43, #087f8c)',
          color: '#ffffff',
          padding: '28px',
          borderRadius: '18px',
          marginBottom: '22px',
        }}
      >
        <h1 style={{ marginTop: 0 }}>
          🎓 C2 – Mastery of German
        </h1>

        <p style={{ lineHeight: 1.7 }}>
          Develop exceptional German language skills through
          advanced academic, professional and cultural practice.
        </p>

        <div
          style={{
            background: 'rgba(255,255,255,0.2)',
            height: '10px',
            borderRadius: '10px',
            overflow: 'hidden',
            marginTop: '20px',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: '#20d5c5',
              transition: 'width 0.3s ease',
            }}
          />
        </div>

        <p style={{ marginBottom: 0, fontSize: '13px' }}>
          Course progress: {progress}% – {completedLessons.length} of{' '}
          {totalLessons} lessons completed
        </p>
      </div>

      {/* COURSE LAYOUT */}

      <div className="c2-course-layout">
        {/* SECTION SIDEBAR */}

        <aside style={cardStyle}>
          <h3 style={headingStyle}>C2 Course Content</h3>

          {courseData.map((section, index) => (
            <div key={section.section} style={{ marginBottom: '12px' }}>
              <button
                type="button"
                onClick={() => selectLesson(index, 0)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '9px',
                  background:
                    sectionIndex === index ? '#e6fffa' : '#f4f7fb',
                  color: '#102a43',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  lineHeight: 1.5,
                }}
              >
                {section.section}
              </button>

              {sectionIndex === index && (
                <div style={{ padding: '8px 5px 0 12px' }}>
                  {section.lessons.map((lesson, lessonNumber) => {
                    const id = `${index}-${lessonNumber}`;
                    const completed = completedLessons.includes(id);

                    return (
                      <button
                        type="button"
                        key={lesson.title}
                        onClick={() =>
                          selectLesson(index, lessonNumber)
                        }
                        style={{
                          display: 'block',
                          width: '100%',
                          textAlign: 'left',
                          border: 'none',
                          background:
                            lessonIndex === lessonNumber
                              ? '#102a43'
                              : 'transparent',
                          color:
                            lessonIndex === lessonNumber
                              ? '#ffffff'
                              : '#486581',
                          padding: '10px',
                          borderRadius: '8px',
                          marginBottom: '5px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          lineHeight: 1.5,
                        }}
                      >
                        {completed ? '✅ ' : '📘 '}
                        {lesson.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </aside>

        {/* LESSON CONTENT */}

        <main style={{ minWidth: 0 }}>
          <div style={cardStyle}>
            <small style={{ color: '#087f7f', fontWeight: 'bold' }}>
              {currentSection.section}
            </small>

            <h2 style={{ marginBottom: '8px' }}>
              {currentLesson.title}
            </h2>

            <p style={{ color: '#718096', fontSize: '13px' }}>
              Lesson {lessonIndex + 1} of {currentSection.lessons.length}
              {' · '}
              {completedLessons.includes(lessonId)
                ? 'Completed'
                : 'In progress'}
            </p>

            {/* LESSON TABS */}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '7px',
                borderBottom: '1px solid #e5eaf0',
                paddingBottom: '15px',
                marginTop: '20px',
              }}
            >
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    border: 'none',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    background:
                      activeTab === tab ? '#08a6a6' : '#edf2f7',
                    color:
                      activeTab === tab ? '#ffffff' : '#486581',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* LESSON OVERVIEW */}

          {activeTab === 'Lesson' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>Willkommen auf C2-Niveau!</h3>

              <p>
                This lesson develops your ability to communicate
                precisely, understand complex German and express
                sophisticated ideas.
              </p>

              <h4>Lernziele</h4>

              <ul style={{ lineHeight: 2 }}>
                <li>Expand advanced German vocabulary.</li>
                <li>Master complex grammatical structures.</li>
                <li>Understand demanding written and spoken German.</li>
                <li>Develop persuasive speaking and writing skills.</li>
                <li>Prepare for advanced Goethe examination tasks.</li>
              </ul>

              <h4>Section description</h4>

              <p>{currentSection.description}</p>

              <button
                type="button"
                onClick={() => setActiveTab('Vocabulary')}
                style={primaryButton}
              >
                Begin Lesson →
              </button>
            </div>
          )}

          {/* VOCABULARY */}

          {activeTab === 'Vocabulary' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>📚 C2 Wortschatz</h3>

              {currentLesson.vocabulary.map(([word, meaning]) => (
                <div
                  key={word}
                  style={{
                    padding: '14px 0',
                    borderBottom: '1px solid #edf2f7',
                  }}
                >
                  <GermanText
                    text={word}
                    style={{ fontWeight: 'bold', fontSize: '16px' }}
                  />

                  <p
                    style={{
                      color: '#718096',
                      margin: '7px 0 0',
                      fontSize: '14px',
                    }}
                  >
                    {meaning}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* GRAMMAR */}

          {activeTab === 'Grammar' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>🧠 Grammatik</h3>

              <h4>{currentLesson.grammar}</h4>

              <p style={{ lineHeight: 1.8 }}>
                {currentLesson.grammarExplanation}
              </p>

              <h4>Beispiele</h4>

              {currentLesson.grammarExamples.map((example, index) => (
                <div
                  key={index}
                  style={{
                    background: '#f4f7fb',
                    padding: '14px',
                    borderRadius: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <GermanText text={example} />
                </div>
              ))}
            </div>
          )}

          {/* DIALOGUE */}

          {activeTab === 'Dialogue' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>🗣️ Dialog</h3>

              {currentLesson.dialogue.map(([speaker, sentence], index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    marginBottom: '14px',
                    padding: '14px',
                    borderRadius: '10px',
                    background:
                      speaker === 'A' ? '#e6fffa' : '#f4f7fb',
                  }}
                >
                  <strong>{speaker}:</strong>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <GermanText text={sentence} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* READING */}

          {activeTab === 'Reading' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>📖 Leseverstehen</h3>

              <p style={{ color: '#718096' }}>
                Lesen Sie den Text aufmerksam. Hören Sie sich jeden
                Satz an und achten Sie auf die Argumentation.
              </p>

              {currentLesson.reading.map((sentence, index) => (
                <div
                  key={index}
                  style={{
                    padding: '14px',
                    background: '#f4f7fb',
                    borderRadius: '10px',
                    marginBottom: '12px',
                    lineHeight: 1.8,
                  }}
                >
                  <GermanText text={sentence} />
                </div>
              ))}
            </div>
          )}

          {/* LISTENING */}

          {activeTab === 'Listening' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>🎧 Hörverstehen</h3>

              <p>
                Listen carefully to each German sentence. You can
                replay the audio as often as you need.
              </p>

              {currentLesson.listening.map((sentence, index) => (
                <div
                  key={index}
                  style={{
                    background: '#e6fffa',
                    padding: '17px',
                    borderRadius: '10px',
                    marginBottom: '12px',
                    lineHeight: 1.8,
                  }}
                >
                  <strong>Audio {index + 1}</strong>
                  <GermanText
                    text={sentence}
                    style={{ marginTop: '8px' }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* SPEAKING */}

          {activeTab === 'Speaking' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>🎤 Sprechen</h3>

              <p>
                Answer the following questions aloud in German.
                Develop your arguments and support your opinions
                with examples.
              </p>

              {currentLesson.speaking.map((question, index) => (
                <div
                  key={index}
                  style={{
                    padding: '16px',
                    border: '1px solid #e5eaf0',
                    borderRadius: '10px',
                    marginBottom: '13px',
                  }}
                >
                  <strong>Aufgabe {index + 1}</strong>
                  <GermanText
                    text={question}
                    style={{ marginTop: '10px' }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* WRITING */}

          {activeTab === 'Writing' && (
            <div style={cardStyle}>
              <WritingPractice lesson={currentLesson} />
            </div>
          )}

          {/* QUIZ */}

          {activeTab === 'Quiz' && (
            <div style={cardStyle}>
              <h3 style={headingStyle}>📝 C2 Verständnisprüfung</h3>

              <p>
                Read the question carefully and select the best answer.
              </p>

              <div
                style={{
                  background: '#f4f7fb',
                  padding: '17px',
                  borderRadius: '10px',
                  marginBottom: '18px',
                }}
              >
                <GermanText
                  text={currentLesson.question}
                  style={{ fontWeight: 'bold' }}
                />
              </div>

              {currentLesson.options.map((option, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px',
                    borderRadius: '9px',
                    marginBottom: '10px',
                    border:
                      selectedAnswer === index
                        ? '2px solid #08a6a6'
                        : '1px solid #d9e2ec',
                    background:
                      selectedAnswer === index ? '#e6fffa' : '#ffffff',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAnswer(index);
                      setShowResult(false);
                    }}
                    aria-pressed={selectedAnswer === index}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      textAlign: 'left',
                      border: 'none',
                      background: 'transparent',
                      color: '#102a43',
                      cursor: 'pointer',
                      padding: '3px',
                      fontSize: '14px',
                      minWidth: 0,
                    }}
                  >
                    <strong>{String.fromCharCode(65 + index)}.</strong>
                    <span>{option}</span>
                  </button>

                  <AudioButton text={option} />
                </div>
              ))}

              <button
                type="button"
                onClick={() => setShowResult(true)}
                disabled={selectedAnswer === null}
                style={{
                  ...primaryButton,
                  opacity: selectedAnswer === null ? 0.5 : 1,
                  cursor:
                    selectedAnswer === null ? 'not-allowed' : 'pointer',
                }}
              >
                Check Answer
              </button>

              {showResult && (
                <div
                  role="status"
                  style={{
                    marginTop: '18px',
                    padding: '17px',
                    borderRadius: '10px',
                    background:
                      selectedAnswer === currentLesson.answer
                        ? '#e6fffa'
                        : '#fff5f5',
                  }}
                >
                  {selectedAnswer === currentLesson.answer ? (
                    <strong style={{ color: '#087f7f' }}>
                      ✅ Richtig! Excellent work.
                    </strong>
                  ) : (
                    <strong style={{ color: '#c53030' }}>
                      ❌ Nicht ganz richtig. Try again.
                    </strong>
                  )}

                  <div style={{ marginTop: '12px' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAnswer(null);
                        setShowResult(false);
                      }}
                      style={primaryButton}
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* LESSON NAVIGATION */}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '20px',
              marginBottom: '30px',
            }}
          >
            <button
              type="button"
              onClick={previousLesson}
              disabled={isFirstLesson}
              style={{
                ...primaryButton,
                background: isFirstLesson ? '#cbd5e1' : '#102a43',
                cursor: isFirstLesson ? 'not-allowed' : 'pointer',
              }}
            >
              ← Previous Lesson
            </button>

            <button
              type="button"
              onClick={markCompleted}
              style={{
                ...primaryButton,
                background: completedLessons.includes(lessonId)
                  ? '#087f7f'
                  : '#08a6a6',
              }}
            >
              {completedLessons.includes(lessonId)
                ? '✓ Completed'
                : 'Mark as Completed'}
            </button>

            <button
              type="button"
              onClick={nextLesson}
              disabled={isLastLesson}
              style={{
                ...primaryButton,
                background: isLastLesson ? '#cbd5e1' : '#08a6a6',
                cursor: isLastLesson ? 'not-allowed' : 'pointer',
              }}
            >
              Next Lesson →
            </button>
          </div>

          {isLastLesson && completedLessons.includes(lessonId) && (
            <div
              style={{
                background: '#e6fffa',
                padding: '25px',
                borderRadius: '14px',
                textAlign: 'center',
                marginBottom: '30px',
              }}
            >
              <h2>🎓 Herzlichen Glückwunsch!</h2>
              <p>
                You have completed all C2 lessons. Keep practising
                to strengthen your German language mastery.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}