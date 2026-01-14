document.addEventListener('DOMContentLoaded', () => {
  // 1. Animation au survol des cartes
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
      card.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // 2. Quiz Interactif
  const quizData = [
    {
      question: "En quelle année le Maroc a-t-il atteint les demi-finales de la Coupe du Monde ?",
      options: ["2018", "2022", "2014"],
      correct: 1
    },
    {
      question: "Quelle est la couleur principale du drapeau marocain ?",
      options: ["Vert", "Rouge", "Blanc"],
      correct: 1
    }
  ];

  const quizContainer = document.getElementById('quiz-container');
  if (quizContainer) {
    let quizHTML = '<h3>Petit Quiz Football</h3>';
    quizData.forEach((q, index) => {
      quizHTML += `
        <div class="quiz-item" style="margin-bottom: 20px;">
          <p><strong>${index + 1}. ${q.question}</strong></p>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            ${q.options.map((opt, i) => `
              <button class="quiz-opt" data-quiz="${index}" data-opt="${i}" style="padding: 8px 16px; cursor: pointer; border-radius: 6px; border: 2px solid #ddd; background: white; font-weight: bold; transition: all 0.2s;">
                ${opt}
              </button>
            `).join('')}
          </div>
          <p id="result-${index}" style="display:none; font-weight:bold; margin-top:10px;"></p>
        </div>
      `;
    });
    quizContainer.innerHTML = quizHTML;

    document.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const qIdx = e.target.getAttribute('data-quiz');
        const oIdx = parseInt(e.target.getAttribute('data-opt'));
        const resultEl = document.getElementById(`result-${qIdx}`);
        
        // Reset colors for current question buttons
        document.querySelectorAll(`.quiz-opt[data-quiz="${qIdx}"]`).forEach(b => {
          b.style.borderColor = '#ddd';
          b.style.background = 'white';
        });

        if (oIdx === quizData[qIdx].correct) {
          resultEl.innerText = "Correct ! 🎉";
          resultEl.style.color = "#006233";
          e.target.style.borderColor = "#006233";
          e.target.style.background = "#e6f4ea";
        } else {
          resultEl.innerText = "Essaye encore ! ❌";
          resultEl.style.color = "#c1272d";
          e.target.style.borderColor = "#c1272d";
          e.target.style.background = "#fce8e8";
        }
        resultEl.style.display = "block";
      });
    });
  }

  // 3. Compteur de supporters (simulation)
  const countEl = document.getElementById('supporter-count');
  if (countEl) {
    let count = 1500420;
    setInterval(() => {
      count += Math.floor(Math.random() * 5);
      countEl.innerText = count.toLocaleString();
    }, 3000);
  }

  // 4. Message de bienvenue dans la console
  console.log("%c🇲🇦 Vive le Maroc !", "color: #c1272d; font-size: 20px; font-weight: bold;");
});