const BASE_URL = 'http://10.0.2.2:8000'; // for Android emulator
// const BASE_URL = 'http://192.168.x.x:8000'; // use your PC's IP for real device

export const registerStudent = async (name, phone, classNumber) => {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      email: `${phone}@gyaanyatra.com`, // convert phone to fake email
      password: phone, // use phone as password
      class_number: classNumber,
    }),
  });
  return await response.json();
};

export const loginStudent = async (phone) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: `${phone}@gyaanyatra.com`,
      password: phone,
    }),
  });
  return await response.json();
};

export const getSubjects = async (classNumber) => {
  const response = await fetch(`${BASE_URL}/content/subjects/${classNumber}`);
  return await response.json();
};

export const getChapters = async (subjectId) => {
  const response = await fetch(`${BASE_URL}/content/chapters/${subjectId}`);
  return await response.json();
};

export const getNotes = async (chapterId) => {
  const response = await fetch(`${BASE_URL}/content/notes/${chapterId}`);
  return await response.json();
};

export const getQuestions = async (chapterId) => {
  const response = await fetch(`${BASE_URL}/content/questions/${chapterId}`);
  return await response.json();
};

export const updateProgress = async (studentId, chapterId, quizScore, notesRead) => {
  const response = await fetch(`${BASE_URL}/progress/update/${studentId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chapter_id: chapterId,
      quiz_score: quizScore,
      notes_read: notesRead,
    }),
  });
  return await response.json();
};

export const getProgress = async (studentId) => {
  const response = await fetch(`${BASE_URL}/progress/${studentId}`);
  return await response.json();
};