import { useState } from 'react';
import './App.css';

import A1Course from './A1Course';
import A2Course from './A2Course';
import B1Course from './B1Course';
import B2Course from './B2Course';
import C1Course from './C1Course';
import C2Course from './C2Course';

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // =========================================
  // COURSE COMPONENTS
  // =========================================

  const courseComponents = {
    'A1 Course': A1Course,
    'A2 Course': A2Course,
    'B1 Course': B1Course,
    'B2 Course': B2Course,
    'C1 Course': C1Course,
    'C2 Course': C2Course,
  };

  // =========================================
  // COURSE INFORMATION
  // =========================================

  const courses = [
    {
      level: 'A1',
      name: 'Beginner',
      description: 'Start learning German from zero.',
      icon: '🌱',
      status: 'Available',
    },
    {
      level: 'A2',
      name: 'Elementary',
      description: 'Build your everyday German.',
      icon: '🌿',
      status: 'Available',
    },
    {
      level: 'B1',
      name: 'Intermediate',
      description: 'Communicate independently in German.',
      icon: '🌳',
      status: 'Available',
    },
    {
      level: 'B2',
      name: 'Upper Intermediate',
      description: 'Develop confident German communication.',
      icon: '🌲',
      status: 'Available',
    },
    {
      level: 'C1',
      name: 'Advanced',
      description: 'Use German confidently in complex situations.',
      icon: '🏆',
      status: 'Available',
    },
    {
      level: 'C2',
      name: 'Proficient',
      description: 'Master advanced German.',
      icon: '🎓',
      status: 'Available',
    },
  ];

  // =========================================
  // SIDEBAR MENU
  // =========================================

  const menuItems = [
    { name: 'Dashboard', icon: '🏠' },
    { name: 'Courses', icon: '📚' },
    { name: 'A1 Course', icon: '🌱' },
    { name: 'A2 Course', icon: '🌿' },
    { name: 'B1 Course', icon: '🌳' },
    { name: 'B2 Course', icon: '🌲' },
    { name: 'C1 Course', icon: '🏆' },
    { name: 'C2 Course', icon: '🎓' },
  ];

  // =========================================
  // NAVIGATION
  // =========================================

  const openCourse = (level) => {
    setActivePage(`${level} Course`);
  };

  const navigateTo = (page) => {
    setActivePage(page);

    if (window.innerWidth <= 760) {
      setSidebarOpen(false);
    }
  };

  // =========================================
  // SHARED STYLES
  // =========================================

  const pageStyle = {
    minHeight: '100vh',
    background: '#f4f7fb',
    color: '#102a43',
    fontFamily: 'Arial, sans-serif',
  };

  const buttonStyle = {
    border: 'none',
    cursor: 'pointer',
    fontSize: '15px',
    borderRadius: '10px',
    fontFamily: 'inherit',
  };

  const cardStyle = {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 18px rgba(16, 42, 67, 0.06)',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '18px',
  };

  // =========================================
  // ACTIVE COURSE
  // =========================================

  const ActiveCourse = courseComponents[activePage];

  return (
    <div style={pageStyle}>
      <style>
        {`
          .db-layout {
            display: flex;
            min-height: 100vh;
            width: 100%;
          }

          .db-sidebar {
            flex-shrink: 0;
            position: relative;
            z-index: 20;
          }

          .db-main {
            flex: 1;
            min-width: 0;
          }

          .db-header {
            position: sticky;
            top: 0;
            z-index: 10;
          }

          .db-content {
            padding: 30px;
          }

          .db-course-wrapper {
            padding: 20px;
            min-width: 0;
          }

          .db-menu-button:hover {
            background: #087f8c !important;
            color: #ffffff !important;
          }

          .db-action-button {
            transition: transform 0.2s ease, opacity 0.2s ease;
          }

          .db-action-button:hover {
            transform: translateY(-2px);
            opacity: 0.92;
          }

          .db-course-card {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }

          .db-course-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 24px rgba(16, 42, 67, 0.12) !important;
          }

          @media (max-width: 760px) {
            .db-layout {
              display: block;
            }

            .db-sidebar {
              position: fixed;
              top: 0;
              left: 0;
              bottom: 0;
              height: 100vh;
              box-shadow: 5px 0 20px rgba(0,0,0,0.15);
            }

            .db-main {
              width: 100%;
            }

            .db-content {
              padding: 20px 15px;
            }

            .db-course-wrapper {
              padding: 12px;
            }

            .db-header {
              padding: 14px !important;
            }

            .db-header h2 {
              font-size: 16px !important;
            }

            .db-welcome {
              padding: 25px !important;
            }

            .db-welcome h1 {
              font-size: 23px !important;
            }

            .db-badge {
              display: none;
            }
          }

          @media (max-width: 420px) {
            .db-content {
              padding: 15px 10px;
            }

            .db-course-wrapper {
              padding: 8px;
            }

            .db-welcome {
              padding: 20px !important;
            }
          }
        `}
      </style>

      <div className="db-layout">

        {/* =====================================
            SIDEBAR
        ===================================== */}

        <aside
          className="db-sidebar"
          style={{
            width: sidebarOpen ? '250px' : '0',
            minWidth: sidebarOpen ? '250px' : '0',
            background: '#102a43',
            color: '#ffffff',
            transition: 'all 0.25s ease',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              padding: '28px 20px',
              fontSize: '25px',
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
            }}
          >
            Deutsch
            <span style={{ color: '#08a6a6' }}>Bridge</span>
          </div>

          <div style={{ padding: '0 12px' }}>
            <p
              style={{
                color: '#9fb3c8',
                fontSize: '11px',
                fontWeight: 'bold',
                letterSpacing: '1.5px',
                padding: '10px',
              }}
            >
              MAIN MENU
            </p>

            {menuItems.map((item) => {
              const selected = activePage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => navigateTo(item.name)}
                  className="db-menu-button"
                  style={{
                    ...buttonStyle,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '13px',
                    width: '100%',
                    padding: '14px',
                    marginBottom: '6px',
                    textAlign: 'left',
                    whiteSpace: 'nowrap',
                    color: selected ? '#ffffff' : '#cbd5e1',
                    background: selected ? '#08a6a6' : 'transparent',
                    fontWeight: selected ? 'bold' : 'normal',
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 'auto',
              padding: '20px',
              color: '#9fb3c8',
              fontSize: '12px',
              whiteSpace: 'nowrap',
            }}
          >
            DeutschBridge
            <br />
            Learn German step by step.
          </div>
        </aside>

        {/* =====================================
            MAIN AREA
        ===================================== */}

        <main className="db-main">

          {/* TOP BAR */}

          <header
            className="db-header"
            style={{
              background: '#ffffff',
              padding: '16px 25px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #e5eaf0',
              gap: '15px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                minWidth: 0,
              }}
            >
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle sidebar"
                style={{
                  ...buttonStyle,
                  background: '#edf2f7',
                  padding: '10px 14px',
                  color: '#102a43',
                  fontSize: '20px',
                  flexShrink: 0,
                }}
              >
                ☰
              </button>

              <div style={{ minWidth: 0 }}>
                <h2 style={{ margin: 0, fontSize: '19px' }}>
                  {activePage}
                </h2>

                <small style={{ color: '#718096' }}>
                  Your German learning journey
                </small>
              </div>
            </div>

            <div
              className="db-badge"
              style={{
                background: '#e6fffa',
                color: '#087f7f',
                padding: '9px 14px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: 'bold',
                whiteSpace: 'nowrap',
              }}
            >
              🇩🇪 Deutsch Learning
            </div>
          </header>

          {/* =====================================
              DASHBOARD
          ===================================== */}

          {activePage === 'Dashboard' && (
            <section className="db-content">

              <div
                className="db-welcome"
                style={{
                  background: 'linear-gradient(120deg, #102a43, #087f8c)',
                  color: '#ffffff',
                  padding: '35px',
                  borderRadius: '20px',
                  marginBottom: '30px',
                }}
              >
                <h1 style={{ marginTop: 0, fontSize: '30px' }}>
                  Willkommen bei DeutschBridge! 🇩🇪
                </h1>

                <p style={{ fontSize: '16px', lineHeight: 1.7 }}>
                  Learn German from beginner to advanced level.
                  Study vocabulary, grammar, listening, speaking,
                  reading and writing at your own pace.
                </p>

                <p style={{ fontSize: '14px', lineHeight: 1.7 }}>
                  From A1 to C2, build your German skills step by step
                  and prepare for the Goethe-Zertifikat examinations.
                </p>

                <button
                  onClick={() => navigateTo('Courses')}
                  className="db-action-button"
                  style={{
                    ...buttonStyle,
                    background: '#08a6a6',
                    color: '#ffffff',
                    padding: '13px 22px',
                    fontWeight: 'bold',
                    marginTop: '10px',
                  }}
                >
                  Explore Courses →
                </button>
              </div>

              <h2 style={{ marginBottom: '20px' }}>
                Your Learning Levels
              </h2>

              <div style={gridStyle}>
                {courses.map((course) => (
                  <div
                    key={course.level}
                    className="db-course-card"
                    style={cardStyle}
                  >
                    <div style={{ fontSize: '35px' }}>
                      {course.icon}
                    </div>

                    <h3 style={{ marginBottom: '5px' }}>
                      {course.level} – {course.name}
                    </h3>

                    <p
                      style={{
                        color: '#718096',
                        fontSize: '14px',
                        lineHeight: 1.6,
                        minHeight: '45px',
                      }}
                    >
                      {course.description}
                    </p>

                    <div
                      style={{
                        color: '#087f7f',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        marginBottom: '14px',
                      }}
                    >
                      ● {course.status}
                    </div>

                    <button
                      onClick={() => openCourse(course.level)}
                      className="db-action-button"
                      style={{
                        ...buttonStyle,
                        padding: '11px 16px',
                        width: '100%',
                        background: '#08a6a6',
                        color: '#ffffff',
                        fontWeight: 'bold',
                      }}
                    >
                      Start Learning
                    </button>
                  </div>
                ))}
              </div>

              {/* LEARNING PATH */}

              <div
                style={{
                  ...cardStyle,
                  marginTop: '30px',
                }}
              >
                <h2 style={{ marginTop: 0 }}>
                  Your German Learning Path
                </h2>

                <p
                  style={{
                    color: '#718096',
                    lineHeight: 1.7,
                  }}
                >
                  Progress through six German proficiency levels,
                  from your first German words to advanced academic
                  and professional communication.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginTop: '20px',
                  }}
                >
                  {courses.map((course) => (
                    <button
                      key={course.level}
                      onClick={() => openCourse(course.level)}
                      className="db-action-button"
                      style={{
                        ...buttonStyle,
                        background: '#edf7f7',
                        color: '#087f7f',
                        padding: '12px 18px',
                        fontWeight: 'bold',
                      }}
                    >
                      {course.icon} {course.level}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* =====================================
              COURSES PAGE
          ===================================== */}

          {activePage === 'Courses' && (
            <section className="db-content">
              <h1>German Courses</h1>

              <p
                style={{
                  color: '#718096',
                  marginBottom: '25px',
                }}
              >
                Choose your German learning level.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '20px',
                }}
              >
                {courses.map((course) => (
                  <div
                    key={course.level}
                    className="db-course-card"
                    style={cardStyle}
                  >
                    <div style={{ fontSize: '40px' }}>
                      {course.icon}
                    </div>

                    <h2>{course.level}</h2>

                    <h3>{course.name}</h3>

                    <p
                      style={{
                        color: '#718096',
                        lineHeight: 1.6,
                        minHeight: '45px',
                      }}
                    >
                      {course.description}
                    </p>

                    <button
                      onClick={() => openCourse(course.level)}
                      className="db-action-button"
                      style={{
                        ...buttonStyle,
                        width: '100%',
                        padding: '13px',
                        background: '#08a6a6',
                        color: '#ffffff',
                        fontWeight: 'bold',
                      }}
                    >
                      Open {course.level} Course
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* =====================================
              ALL SIX COURSE PAGES
          ===================================== */}

          {ActiveCourse && (
            <section className="db-course-wrapper">
              <ActiveCourse />
            </section>
          )}

          {/* =====================================
              FALLBACK PAGE
          ===================================== */}

          {!ActiveCourse &&
            activePage !== 'Dashboard' &&
            activePage !== 'Courses' && (
              <section className="db-content">
                <div style={cardStyle}>
                  <h2>Page not found</h2>

                  <p style={{ color: '#718096' }}>
                    Please select a page from the sidebar.
                  </p>

                  <button
                    onClick={() => navigateTo('Dashboard')}
                    style={{
                      ...buttonStyle,
                      background: '#08a6a6',
                      color: '#ffffff',
                      padding: '12px 20px',
                    }}
                  >
                    Return to Dashboard
                  </button>
                </div>
              </section>
            )}

        </main>
      </div>
    </div>
  );
}