// Add questions here using a realm key, question type, options, answer index, and solution steps.
const practiceQuestions = [
  {
    realm: 'north',
    type: 'Conceptual',
    question: 'A beam is in rotational equilibrium about a pivot. What must be true of the net torque about that pivot?',
    options: ['It must be zero.', 'It must point upward.', 'It must equal the beam’s weight.', 'It must be greater than zero.'],
    answer: 0,
    solution: [
      'Rotational equilibrium means angular acceleration is zero.',
      'By the rotational form of Newton’s second law, net torque equals the rate of change of angular momentum.',
      'Therefore, the net torque about the pivot is zero: clockwise and counterclockwise torques balance.'
    ]
  },
  {
    realm: 'north',
    type: 'Problem-solving · numerical',
    question: 'A perpendicular 20.0 N force acts 0.30 m from a pivot. What torque magnitude does it produce?',
    options: ['0.067 N·m', '6.0 N·m', '20.3 N·m', '60 N·m'],
    answer: 1,
    solution: [
      'Use the torque magnitude equation τ = rF sin θ.',
      'The force is perpendicular, so sin 90° = 1.',
      'τ = (0.30 m)(20.0 N) = 6.0 N·m.'
    ]
  },
  {
    realm: 'storm',
    type: 'Conceptual',
    question: 'If the distance between two masses doubles while their masses stay the same, how does the gravitational force change?',
    options: ['It doubles.', 'It becomes half as large.', 'It becomes one-quarter as large.', 'It stays the same.'],
    answer: 2,
    solution: [
      'Newton’s law of gravitation has an inverse-square dependence on separation: F ∝ 1/r².',
      'Replacing r with 2r gives Fnew = Fold/(2²).',
      'The force becomes one-quarter of its original value.'
    ]
  },
  {
    realm: 'storm',
    type: 'Problem-solving · numerical',
    question: 'For objects orbiting the same central mass, a planet’s orbital radius (semimajor axis) becomes twice as large. By what factor does its period change?',
    options: ['√2 (about 1.41)', '2', '2√2 (about 2.83)', '4'],
    answer: 2,
    solution: [
      'Kepler’s third law for the same central mass gives T² ∝ a³.',
      'If a becomes 2a, then Tnew²/Told² = 2³ = 8.',
      'Taking the square root gives Tnew/Told = √8 = 2√2, about 2.83.'
    ]
  },
  {
    realm: 'dragonstone',
    type: 'Conceptual',
    question: 'An initially neutral object gains electrons. What is its net charge afterward?',
    options: ['Positive, because electrons are positive.', 'Negative, because it has gained negative charge.', 'Still neutral, because charge cannot move.', 'It depends only on the object’s mass.'],
    answer: 1,
    solution: [
      'Electrons carry negative electric charge.',
      'Gaining electrons adds negative charge to the object.',
      'The object therefore has a net negative charge.'
    ]
  },
  {
    realm: 'dragonstone',
    type: 'Problem-solving · numerical',
    question: 'A total charge of 12 C passes a point in 3.0 s. What is the average current?',
    options: ['0.25 A', '4.0 A', '9.0 A', '36 A'],
    answer: 1,
    solution: [
      'Average current is I = ΔQ/Δt.',
      'Substitute 12 C and 3.0 s: I = 12 C / 3.0 s.',
      'The current is 4.0 A, since 1 A = 1 C/s.'
    ]
  },
  {
    realm: 'crownlands',
    type: 'Conceptual',
    question: 'By convention, which way does the electric field point at a location?',
    options: ['In the direction of force on a positive test charge.', 'In the direction of force on an electron.', 'Always toward the nearest charge.', 'Perpendicular to the electric force.'],
    answer: 0,
    solution: [
      'Electric field direction is defined using the force on a positive test charge.',
      'A positive source charge produces a field pointing away from it; a negative source charge produces a field pointing toward it.',
      'A negative test charge experiences force opposite the field direction.'
    ]
  },
  {
    realm: 'crownlands',
    type: 'Problem-solving · numerical',
    question: 'Two point charges, +2.0 μC and +3.0 μC, are 0.30 m apart in air. Approximately what is the force magnitude? Use k = 8.99 × 10⁹ N·m²/C².',
    options: ['0.060 N', '0.60 N', '6.0 N', '60 N'],
    answer: 1,
    solution: [
      'Use Coulomb’s law: F = k|q₁q₂|/r².',
      'Convert the charges: 2.0 μC = 2.0 × 10⁻⁶ C and 3.0 μC = 3.0 × 10⁻⁶ C.',
      'F = (8.99 × 10⁹)(6.0 × 10⁻¹²)/(0.30)² ≈ 0.60 N. Both charges are positive, so the force is repulsive.'
    ]
  },
  {
    realm: 'citadel',
    type: 'Problem-solving · numerical',
    question: 'A 12 J change in electric potential energy occurs for a 3.0 C charge. What is the potential difference?',
    options: ['0.25 V', '4.0 V', '9.0 V', '36 V'],
    answer: 1,
    solution: [
      'Potential difference is ΔV = ΔU/q.',
      'Substitute 12 J and 3.0 C: ΔV = 12 J / 3.0 C.',
      'The potential difference is 4.0 V because 1 V = 1 J/C.'
    ]
  },
  {
    realm: 'citadel',
    type: 'Conceptual',
    question: 'A dielectric completely fills the space between the plates of an ideal capacitor. What happens to its capacitance if the plate geometry stays the same?',
    options: ['It increases.', 'It decreases to zero.', 'It stays unchanged for every dielectric.', 'It becomes equal to the charge.'],
    answer: 0,
    solution: [
      'For a parallel-plate capacitor filled with a dielectric, C = κε₀A/d.',
      'A dielectric’s relative permittivity κ is greater than 1 for common insulating materials.',
      'With plate area and separation fixed, adding the dielectric increases capacitance.'
    ]
  }
];

const realmSelect = document.querySelector('#quiz-realm');
const startButton = document.querySelector('#start-quiz');
const quizContent = document.querySelector('#quiz-content');
const scoreDisplay = document.querySelector('#quiz-score');
let questions = [];
let questionIndex = 0;
let score = 0;
let answered = false;

const updateScore = () => {
  scoreDisplay.textContent = `Score: ${score} / ${questions.length}`;
};

const renderQuestion = () => {
  if (questionIndex >= questions.length) {
    quizContent.replaceChildren();
    const result = document.createElement('p');
    result.className = 'quiz-question';
    result.textContent = `Practice complete. Your score is ${score} out of ${questions.length}.`;
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.className = 'resource-button';
    restart.textContent = 'TRY AGAIN';
    restart.addEventListener('click', startQuiz);
    quizContent.append(result, restart);
    return;
  }

  answered = false;
  const item = questions[questionIndex];
  quizContent.replaceChildren();

  const progress = document.createElement('p');
  progress.className = 'resource-label';
  progress.textContent = `${item.type} question · ${questionIndex + 1} of ${questions.length}`;
  const prompt = document.createElement('h3');
  prompt.className = 'quiz-question';
  prompt.textContent = item.question;

  const fieldset = document.createElement('fieldset');
  fieldset.className = 'quiz-options';
  const legend = document.createElement('legend');
  legend.className = 'resource-label';
  legend.textContent = 'Choose one answer';
  fieldset.append(legend);

  item.options.forEach((option, index) => {
    const label = document.createElement('label');
    label.className = 'quiz-option';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'quiz-answer';
    radio.value = String(index);
    label.append(radio, document.createTextNode(option));
    fieldset.append(label);
  });

  const feedback = document.createElement('p');
  feedback.className = 'quiz-feedback';
  feedback.setAttribute('aria-live', 'polite');
  const actions = document.createElement('div');
  actions.className = 'quiz-actions';
  const submit = document.createElement('button');
  submit.type = 'button';
  submit.className = 'resource-button';
  submit.textContent = 'CHECK ANSWER';
  const reveal = document.createElement('button');
  reveal.type = 'button';
  reveal.className = 'resource-button';
  reveal.textContent = 'SHOW STEP-BY-STEP SOLUTION';
  reveal.disabled = true;
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'resource-button';
  next.textContent = questionIndex === questions.length - 1 ? 'FINISH PRACTICE' : 'NEXT QUESTION';
  next.hidden = true;

  const solution = document.createElement('div');
  solution.className = 'quiz-solution';
  solution.hidden = true;

  submit.addEventListener('click', () => {
    if (answered) return;
    const selected = fieldset.querySelector('input:checked');
    if (!selected) {
      feedback.textContent = 'Choose an answer before checking.';
      return;
    }
    answered = true;
    const isCorrect = Number(selected.value) === item.answer;
    if (isCorrect) score += 1;
    updateScore();
    feedback.textContent = isCorrect ? 'Correct. Well done.' : 'Not quite. Review the solution, then continue.';
    reveal.disabled = false;
    next.hidden = false;
    submit.disabled = true;
    fieldset.querySelectorAll('input').forEach(input => { input.disabled = true; });
  });

  reveal.addEventListener('click', () => {
    solution.replaceChildren();
    const list = document.createElement('ol');
    item.solution.forEach(step => {
      const line = document.createElement('li');
      line.textContent = step;
      list.append(line);
    });
    solution.append(list);
    solution.hidden = false;
  });

  next.addEventListener('click', () => {
    questionIndex += 1;
    renderQuestion();
  });

  actions.append(submit, reveal, next);
  quizContent.append(progress, prompt, fieldset, feedback, actions, solution);
};

function startQuiz() {
  const selectedRealm = realmSelect.value;
  questions = practiceQuestions.filter(item => selectedRealm === 'all' || item.realm === selectedRealm);
  questionIndex = 0;
  score = 0;
  updateScore();
  renderQuestion();
}

startButton.addEventListener('click', startQuiz);
