import React from 'react';


const educationData = [
  {
    institution: 'Unitec Institute of Technology',
    degree: 'Master of Technology',
    status: 'Currently Studying',
  },
  {
    institution: 'Waikato Institute of Technology',
    degree: 'Bachelor of Applied Information Technology',
    specialization: 'Software Development Pathway',
    graduation: 'May 2026',
  },
  {
    institution: 'University of Nairobi',
    degree: 'Bachelors of Computer Science',
    completed: 'First Year',
  },
  {
    institution: 'S.C.L.P SAMAJ SCHOOL - Nairobi',
    qualifications: [
      {
        degree: 'International A Levels - PEARSON',
        specialization: 'ENGINEERING AND COMPUTING',
        graduation: 'JULY 2021',
      },
      {
        degree: 'IGCSE O Levels - EDEXCEL',
        specialization: 'SCIENCES AND COMPUTING',
        graduation: 'JULY 2019',
      },
    ],
  },
];
const Education = () => {
    return (
        <div>
        <div className="pgtitle" id="education">
          <h1>Education</h1>
        </div>
        <ul className="listtg"> {/* Styled list */}
          {educationData.map((item, index) => (
            <li key={index} className="education-item"> {/* Add a new class for items */}
              <h2 className="redtitle">{item.institution}</h2> {/* Highlight institution */}
              {(item.qualifications || [item]).map((q, i) => (
                <div key={i} className="qualification">
                  <p>
                    <strong>{q.degree}</strong>
                    {q.specialization && ` - ${q.specialization}`}
                  </p>
                  {q.graduation && <p>Graduation: {q.graduation}</p>}
                  {q.completed && <p>Completed {q.completed}</p>}
                  {q.status && <p className="edu-status">{q.status}</p>}
                </div>
              ))}
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
export default Education;
