import { useState } from 'react';

const vocabulary = [
  { german: 'Hallo', english: 'Hello', pronunciation: 'HAH-loh' },
  { german: 'Guten Morgen', english: 'Good morning', pronunciation: 'GOO-ten MOR-gen' },
  { german: 'Guten Tag', english: 'Good day / Hello', pronunciation: 'GOO-ten TAHK' },
  { german: 'Guten Abend', english: 'Good evening', pronunciation: 'GOO-ten AH-bent' },
  { german: 'Gute Nacht', english: 'Good night', pronunciation: 'GOO-teh NAKHT' },
  { german: 'Tschüss', english: 'Bye', pronunciation: 'CHUESS' },
  { german: 'Auf Wiedersehen', english: 'Goodbye', pronunciation: 'owf VEE-der-zay-en' },
  { german: 'Bis bald', english: 'See you soon', pronunciation: 'bis balt' },
  { german: 'Danke', english: 'Thank you', pronunciation: 'DAHN-keh' },
  { german: 'Bitte', english: 'Please / You are welcome', pronunciation: 'BIT-teh' },
  { german: 'Ja', english: 'Yes', pronunciation: 'YAH' },
  { german: 'Nein', english: 'No', pronunciation: 'NINE' },
  { german: 'Entschuldigung', english: 'Excuse me / Sorry', pronunciation: 'ent-SHOOL-dee-goong' },
  { german: 'Wie heißt du?', english: 'What is your name?', pronunciation: 'vee hyst doo' },
  { german: 'Ich heiße...', english: 'My name is...', pronunciation: 'ikh HY-suh' },
  { german: 'Wie geht es dir?', english: 'How are you?', pronunciation: 'vee gayt es deer' },
  { german: 'Mir geht es gut.', english: 'I am fine.', pronunciation: 'meer gayt es goot' },
  { german: 'Sehr gut.', english: 'Very good.', pronunciation: 'zair goot' },
  { german: 'Nicht schlecht.', english: 'Not bad.', pronunciation: 'nikht shlekht' },
  { german: 'Und dir?', 'english': 'And you?', pronunciation: 'oont deer' },
];

const questions = [
  {
    question: 'What does "Guten Morgen" mean?',
    options: ['Good night', 'Good morning', 'Good evening'],
    answer: 'Good morning',
  },
  {
    question: 'How do you say "Thank you" in German?',
    options: ['Bitte', 'Danke', 'Tschüss'],
    answer: 'Danke',
  },
  {
    question: 'What does "Wie heißt du?" mean?',
    options: ['How are you?', 'Where are you?', 'What is your name?'],
    answer: 'What is your name?',
  },
  {
    question: 'What is the German word for "Goodbye"?',
    options: ['Auf Wiedersehen', 'Guten Tag', 'Bitte'],
    answer: 'Auf Wiedersehen',
  },
  {
    question: 'What does "Mir geht es gut" mean?',
    options: ['I am tired', 'I am fine', 'I am hungry'],
    answer: 'I am fine',
  },
];

const grammarExamples = [
  { pronoun: 'Ich', meaning: 'I', form: 'bin', sentence: 'Ich bin Issah.', translation: 'I am Issah.' },
  { pronoun: 'Du', meaning: 'You (informal)', form: 'bist', sentence: 'Du bist nett.', translation: 'You are nice.' },
  { pronoun: 'Er', meaning: 'He', form: 'ist', sentence: 'Er ist Ali.', translation: 'He is Ali.' },
  { pronoun: 'Sie', meaning: 'She', form: 'ist', sentence: 'Sie ist Anna.', translation: 'She is Anna.' },
  { pronoun: 'Es', meaning: 'It', form: 'ist', sentence: 'Es ist gut.', translation: 'It is good.' },
  { pronoun: 'Wir', meaning: 'We', form: 'sind', sentence: 'Wir sind Freunde.', translation: 'We are friends.' },
  { pronoun: 'Ihr', meaning: 'You (plural)', form: 'seid', sentence: 'Ihr seid nett.', translation: 'You are nice.' },
  { pronoun: 'Sie', meaning: 'They', form: 'sind', sentence: 'Sie sind hier.', translation: 'They are here.' },
  { pronoun: 'Sie', meaning: 'You (formal)', form: 'sind', sentence: 'Sie sind Herr Müller.', translation: 'You are Mr Müller.' },
];

const dialogue = [
  { speaker: 'Anna', german: 'Hallo!', english: 'Hello!' },
  { speaker: 'Ali', german: 'Hallo! Wie heißt du?', english: 'Hello! What is your name?' },
  { speaker: 'Anna', german: 'Ich heiße Anna. Und du?', english: 'My name is Anna. And you?' },
  { speaker: 'Ali', german: 'Ich heiße Ali.', english: 'My name is Ali.' },
  { speaker: 'Anna', german: 'Wie geht es dir?', english: 'How are you?' },
  { speaker: 'Ali', german: 'Mir geht es gut, danke. Und dir?', english: 'I am fine, thank you. And you?' },
  { speaker: 'Anna', german: 'Sehr gut, danke!', english: 'Very good, thank you!' },
  { speaker: 'Ali', german: 'Auf Wiedersehen!', english: 'Goodbye!' },
  { speaker: 'Anna', german: 'Tschüss!', english: 'Bye!' },
];

const listeningQuestions = [
  {
    question: 'What is the woman’s name?',
    options: ['Anna', 'Maria', 'Sarah'],
    answer: 'Anna',
  },
  {
    question: 'What is the man’s name?',
    options: ['David', 'Ali', 'Peter'],
    answer: 'Ali',
  },
  {
    question: 'How is Ali feeling?',
    options: ['Bad', 'Tired', 'Fine'],
    answer: 'Fine',
  },
];

const tabs = [
  'Overview',
  'Vocabulary',
  'Conversation',
  'Grammar',
  'Listening',
  'Speaking',
  'Writing',
  'Exercises',
];

export default function A1Lesson1() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [showTranslations, setShowTranslations] = useState(true);
  const [answers, setAnswers] = useState({});
  const [listeningAnswers, setListeningAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [completed, setCompleted] = useState(
    localStorage.getItem('deutschbridge-a1-lesson1-completed') === 'true'
  );
  const [writing, setWriting] = useState('');
  const [speakingText, setSpeakingText] = useState('');
  const [showGrammar, setShowGrammar] = useState(false);

  const styles = {
    page: {
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '24px',
      color: '#243b53',
      fontFamily: 'inherit',
    },
    card: {
      background: '#ffffff',
      border: '1px solid #e5edf3',
      borderRadius: '16px',
      padding: '22px',
      marginBottom: '18px',
      boxShadow: '0 4px 14px rgba(16,42,67,0.04)',
    },
    title: {
      fontSize: '30px',
      fontWeight: 800,
      marginBottom: '8px',
      color: '#102a43',
    },
    subtitle: {
      color: '#627d98',
      lineHeight: 1.7,
    },
    button: {
      border: 'none',
      borderRadius: '9px',
      padding: '11px 17px',
      background: '#08a6a6',
      color: '#ffffff',
      fontWeight: 700,
      cursor: 'pointer',
      margin: '4px',
    },
    secondary: {
      border: '1px solid #d9e2ec',
      borderRadius: '9px',
      padding: '10px 15px',
      background: '#ffffff',
      color: '#334e68',
      cursor: 'pointer',
      fontWeight: 600,
      margin: '4px',
    },
    heading: {
      fontSize: '21px',
      fontWeight: 800,
      marginBottom: '14px',
      color: '#102a43',
    },
  };

  function speak(text) {
    if (!('speechSynthesis' in window)) {
      alert('Speech playback is not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  function calculateScore() {
    return questions.reduce(
      (score, question, index) =>
        score + (answers[index] === question.answer ? 1 : 0),
      0
    );
  }

  function calculateListeningScore() {
    return listeningQuestions.reduce(
      (score, question, index) =>
        score + (listeningAnswers[index] === question.answer ? 1 : 0),
      0
    );
  }

  function finishLesson() {
    localStorage.setItem('deutschbridge-a1-lesson1-completed', 'true');
    setCompleted(true);
  }

  function resetExercises() {
    setAnswers({});
    setListeningAnswers({});
    setShowResults(false);
  }

  const tabButton = (tab) => ({
    ...styles.secondary,
    background: activeTab === tab ? '#08a6a6' : '#ffffff',
    color: activeTab === tab ? '#ffffff' : '#334e68',
    borderColor: activeTab === tab ? '#08a6a6' : '#d9e2ec',
  });

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={{ color: '#08a6a6', fontWeight: 800, marginBottom: '10px' }}>
          DEUTSCHBRIDGE · A1 BEGINNER · LESSON 1
        </div>

        <h1 style={styles.title}>
          Greetings and Introductions
        </h1>

        <h2 style={{ fontSize: '20px', color: '#486581', marginTop: 0 }}>
          Begrüßungen und Vorstellungen
        </h2>

        <p style={styles.subtitle}>
          Learn how to greet people, introduce yourself, ask someone's name
          and have your first simple conversation in German.
        </p>

        <div style={{
          background: '#e6fffa',
          borderRadius: '10px',
          padding: '14px',
          marginTop: '18px',
        }}>
          <strong>Lesson progress:</strong>{' '}
          {completed ? 'Completed ✓' : 'In progress'}
          <div style={{
            height: '9px',
            background: '#d9e2ec',
            borderRadius: '20px',
            marginTop: '10px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: completed ? '100%' : '0%',
              background: '#08a6a6',
              transition: 'width 0.3s',
            }} />
          </div>
        </div>
      </div>

      <div style={{
        ...styles.card,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '5px',
      }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            style={tabButton(tab)}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <>
          <div style={styles.card}>
            <h2 style={styles.heading}>What you will learn</h2>
            <ul style={{ lineHeight: 2, paddingLeft: '22px' }}>
              <li>Greet people in German.</li>
              <li>Introduce yourself and ask someone's name.</li>
              <li>Ask and answer "How are you?"</li>
              <li>Understand basic German personal pronouns.</li>
              <li>Use the German verb <strong>sein</strong> (to be).</li>
              <li>Have a short conversation with another person.</li>
            </ul>
          </div>

          <div style={styles.card}>
            <h2 style={styles.heading}>Important expressions</h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {[
                ['Hallo!', 'Hello!'],
                ['Ich heiße Issah.', 'My name is Issah.'],
                ['Wie heißt du?', 'What is your name?'],
                ['Mir geht es gut.', 'I am fine.'],
              ].map(([german, english]) => (
                <div key={german} style={{
                  padding: '14px',
                  background: '#f0fdfa',
                  borderRadius: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}>
                  <div>
                    <strong>{german}</strong>
                    <div style={{ color: '#627d98', marginTop: '5px' }}>
                      {english}
                    </div>
                  </div>
                  <button
                    style={styles.button}
                    onClick={() => speak(german)}
                  >
                    🔊 Listen
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'Vocabulary' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>A1 Lesson 1 Vocabulary</h2>

          <p style={styles.subtitle}>
            Learn these expressions. Use the speaker button to hear
            the German pronunciation.
          </p>

          <button
            style={styles.secondary}
            onClick={() => setShowTranslations(!showTranslations)}
          >
            {showTranslations ? 'Hide translations' : 'Show translations'}
          </button>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '12px',
            marginTop: '18px',
          }}>
            {vocabulary.map((item, index) => (
              <div key={index} style={{
                border: '1px solid #e5edf3',
                borderRadius: '12px',
                padding: '16px',
                background: '#ffffff',
              }}>
                <div style={{ color: '#829ab1', fontSize: '12px' }}>
                  WORD {index + 1}
                </div>

                <h3 style={{
                  margin: '8px 0',
                  color: '#102a43',
                  fontSize: '19px',
                }}>
                  {item.german}
                </h3>

                {showTranslations && (
                  <>
                    <div style={{ color: '#486581' }}>
                      {item.english}
                    </div>
                    <div style={{
                      fontSize: '13px',
                      color: '#829ab1',
                      marginTop: '7px',
                    }}>
                      Pronunciation: {item.pronunciation}
                    </div>
                  </>
                )}

                <button
                  style={styles.button}
                  onClick={() => speak(item.german)}
                >
                  🔊 Listen
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Conversation' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>Conversation: Meeting Someone</h2>

          <p style={styles.subtitle}>
            Read the conversation between Anna and Ali.
            Listen to each sentence and repeat it aloud.
          </p>

          {dialogue.map((line, index) => (
            <div key={index} style={{
              padding: '15px',
              marginBottom: '10px',
              background: line.speaker === 'Anna' ? '#f0fdfa' : '#f0f4f8',
              borderRadius: '12px',
            }}>
              <strong style={{ color: '#08a6a6' }}>
                {line.speaker}
              </strong>

              <h3 style={{ margin: '7px 0' }}>
                {line.german}
              </h3>

              <p style={{
                color: '#627d98',
                margin: '5px 0',
              }}>
                {line.english}
              </p>

              <button
                style={styles.secondary}
                onClick={() => speak(line.german)}
              >
                🔊 Listen
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Grammar' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>Grammar: The Verb SEIN</h2>

          <p style={styles.subtitle}>
            The German verb <strong>sein</strong> means <strong>to be</strong>.
            It is one of the most important verbs in German.
          </p>

          <div style={{
            background: '#f0fdfa',
            padding: '17px',
            borderRadius: '12px',
            margin: '18px 0',
          }}>
            <h3 style={{ marginTop: 0 }}>Conjugation of SEIN</h3>

            {[
              ['ich', 'bin'],
              ['du', 'bist'],
              ['er / sie / es', 'ist'],
              ['wir', 'sind'],
              ['ihr', 'seid'],
              ['sie / Sie', 'sind'],
            ].map(([pronoun, verb]) => (
              <div key={pronoun} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px',
                borderBottom: '1px solid #d9e2ec',
              }}>
                <strong>{pronoun}</strong>
                <strong style={{ color: '#08a6a6' }}>{verb}</strong>
              </div>
            ))}
          </div>

          <button
            style={styles.button}
            onClick={() => setShowGrammar(!showGrammar)}
          >
            {showGrammar ? 'Hide examples' : 'Show example sentences'}
          </button>

          {showGrammar && (
            <div style={{ marginTop: '15px' }}>
              {grammarExamples.map((item, index) => (
                <div key={index} style={{
                  padding: '13px',
                  borderBottom: '1px solid #e5edf3',
                }}>
                  <strong>{item.pronoun}</strong> = {item.meaning}
                  <p style={{ margin: '7px 0' }}>
                    <strong>{item.sentence}</strong>
                  </p>
                  <span style={{ color: '#627d98' }}>
                    {item.translation}
                  </span>
                  <button
                    style={styles.secondary}
                    onClick={() => speak(item.sentence)}
                  >
                    🔊
                  </button>
                </div>
              ))}
            </div>
          )}

          <div style={{
            background: '#fff8e6',
            borderRadius: '12px',
            padding: '16px',
            marginTop: '20px',
          }}>
            <strong>Remember:</strong>
            <p style={{ marginBottom: 0 }}>
              German personal pronouns are important because the form of
              the verb changes depending on the subject.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'Listening' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>Listening Comprehension</h2>

          <p style={styles.subtitle}>
            Listen to the conversation and answer the questions.
          </p>

          <button
            style={styles.button}
            onClick={() => speak(
              dialogue.map((line) => line.german).join('. ')
            )}
          >
            ▶ Play complete conversation
          </button>

          <div style={{ marginTop: '20px' }}>
            {listeningQuestions.map((question, index) => (
              <div key={index} style={{
                padding: '16px',
                background: '#f8fafc',
                borderRadius: '12px',
                marginBottom: '14px',
              }}>
                <strong>
                  {index + 1}. {question.question}
                </strong>

                {question.options.map((option) => (
                  <label key={option} style={{
                    display: 'block',
                    padding: '10px',
                    marginTop: '7px',
                    cursor: 'pointer',
                    background: listeningAnswers[index] === option
                      ? '#e6fffa'
                      : '#ffffff',
                    borderRadius: '8px',
                  }}>
                    <input
                      type="radio"
                      name={`listening-${index}`}
                      checked={listeningAnswers[index] === option}
                      onChange={() => setListeningAnswers({
                        ...listeningAnswers,
                        [index]: option,
                      })}
                    />{' '}
                    {option}
                  </label>
                ))}
              </div>
            ))}
          </div>

          <div>
            Listening score: {calculateListeningScore()} / 3
          </div>
        </div>
      )}

      {activeTab === 'Speaking' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>Speaking Practice</h2>

          <p style={styles.subtitle}>
            Practise introducing yourself in German.
          </p>

          <div style={{
            background: '#f0fdfa',
            padding: '17px',
            borderRadius: '12px',
            lineHeight: 2,
          }}>
            <strong>Say these sentences aloud:</strong>
            <div>Hallo!</div>
            <div>Ich heiße Issah.</div>
            <div>Ich komme aus Ghana.</div>
            <div>Ich wohne in Malta.</div>
            <div>Mir geht es gut, danke.</div>
          </div>

          <button
            style={styles.button}
            onClick={() => speak(
              'Hallo. Ich heiße Issah. Ich komme aus Ghana. Ich wohne in Malta. Mir geht es gut, danke.'
            )}
          >
            🔊 Listen to pronunciation
          </button>

          <h3 style={{ marginTop: '25px' }}>
            Your speaking preparation
          </h3>

          <textarea
            value={speakingText}
            onChange={(e) => setSpeakingText(e.target.value)}
            placeholder="Write what you would say when introducing yourself..."
            style={{
              width: '100%',
              minHeight: '110px',
              padding: '13px',
              borderRadius: '10px',
              border: '1px solid #d9e2ec',
              font: 'inherit',
              boxSizing: 'border-box',
            }}
          />

          <button
            style={styles.button}
            onClick={() => speak(speakingText)}
            disabled={!speakingText.trim()}
          >
            🔊 Listen to my text
          </button>
        </div>
      )}

      {activeTab === 'Writing' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>Writing Practice</h2>

          <p style={styles.subtitle}>
            Write a short introduction about yourself in German.
          </p>

          <div style={{
            background: '#f0fdfa',
            padding: '17px',
            borderRadius: '12px',
            marginBottom: '18px',
            lineHeight: 1.9,
          }}>
            <strong>Example:</strong>
            <p>Hallo! Ich heiße Issah.</p>
            <p>Ich komme aus Ghana.</p>
            <p>Ich wohne in Malta.</p>
            <p>Mir geht es gut. Danke!</p>
          </div>

          <label style={{ fontWeight: 700 }}>
            Write your own introduction:
          </label>

          <textarea
            value={writing}
            onChange={(e) => setWriting(e.target.value)}
            placeholder="Hallo! Ich heiße..."
            style={{
              width: '100%',
              minHeight: '180px',
              padding: '14px',
              marginTop: '10px',
              borderRadius: '10px',
              border: '1px solid #d9e2ec',
              font: 'inherit',
              boxSizing: 'border-box',
            }}
          />

          <p style={{ color: '#829ab1', fontSize: '13px' }}>
            Words written: {writing.trim() ? writing.trim().split(/\s+/).length : 0}
          </p>

          <button
            style={styles.button}
            onClick={() => speak(writing)}
            disabled={!writing.trim()}
          >
            🔊 Listen to your writing
          </button>
        </div>
      )}

      {activeTab === 'Exercises' && (
        <div style={styles.card}>
          <h2 style={styles.heading}>A1 Lesson 1 – Final Test</h2>

          <p style={styles.subtitle}>
            Answer all five questions to test your understanding.
          </p>

          {questions.map((question, index) => (
            <div key={index} style={{
              padding: '16px',
              background: '#f8fafc',
              borderRadius: '12px',
              marginBottom: '15px',
            }}>
              <strong>
                {index + 1}. {question.question}
              </strong>

              {question.options.map((option) => (
                <label key={option} style={{
                  display: 'block',
                  padding: '10px',
                  marginTop: '7px',
                  background: answers[index] === option
                    ? '#e6fffa'
                    : '#ffffff',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    checked={answers[index] === option}
                    onChange={() => {
                      setAnswers({
                        ...answers,
                        [index]: option,
                      });
                      setShowResults(false);
                    }}
                  />{' '}
                  {option}
                </label>
              ))}

              {showResults && (
                <p style={{
                  color: answers[index] === question.answer
                    ? '#16803c'
                    : '#c53030',
                  fontWeight: 700,
                }}>
                  {answers[index] === question.answer
                    ? '✓ Correct!'
                    : `✗ Correct answer: ${question.answer}`}
                </p>
              )}
            </div>
          ))}

          <button
            style={styles.button}
            onClick={() => setShowResults(true)}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Check my answers
          </button>

          {showResults && (
            <div style={{
              padding: '18px',
              marginTop: '18px',
              background: '#e6fffa',
              borderRadius: '12px',
            }}>
              <h3>
                Your score: {calculateScore()} / 5
              </h3>

              <p>
                {calculateScore() === 5
                  ? 'Excellent! You answered everything correctly.'
                  : calculateScore() >= 3
                    ? 'Good work! Review your mistakes and try again.'
                    : 'Keep practising. Review the lesson and try again.'}
              </p>

              <button
                style={styles.button}
                onClick={resetExercises}
              >
                Try again
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{
        ...styles.card,
        textAlign: 'center',
      }}>
        <h2 style={styles.heading}>Complete A1 Lesson 1</h2>

        <p style={styles.subtitle}>
          Make sure you have studied the vocabulary, grammar,
          conversation and exercises before completing this lesson.
        </p>

        <button
          style={{
            ...styles.button,
            padding: '14px 25px',
            opacity: completed ? 0.7 : 1,
          }}
          onClick={finishLesson}
          disabled={completed}
        >
          {completed ? '✓ Lesson Completed' : 'Mark Lesson as Completed'}
        </button>
      </div>
    </div>
  );
}