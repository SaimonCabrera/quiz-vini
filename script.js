document.addEventListener("DOMContentLoaded", function () {
    const options = document.querySelectorAll(".option");
    const submitButton = document.getElementById("submit");
    const resultContainer = document.getElementById("result");
    const questionContainers = document.querySelectorAll(".question-container");
    const totalQuestions = questionContainers.length;
    const answers = {};

    function allQuestionsAnswered() {
        for (let i = 0; i < totalQuestions; i++) {
            if (!answers[i]) return false;
        }
        return true;
    }

    function updateSubmitButton() {
        submitButton.style.display = allQuestionsAnswered() ? "block" : "none";
    }

    options.forEach((option) => {
        option.addEventListener("click", function () {
            const questionContainer = this.closest(".question-container");
            const questionIndex = Array.from(questionContainers).indexOf(questionContainer);

            if (questionIndex === -1) return;

            const previouslySelected = questionContainer.querySelector(".selected");
            if (previouslySelected) {
                previouslySelected.classList.remove("selected");
            }

            this.classList.add("selected");
            answers[questionIndex] = this.dataset.correspondencia;

            updateSubmitButton();

            if (questionIndex < totalQuestions - 1) {
                questionContainers[questionIndex + 1].scrollIntoView({ behavior: "smooth" });
            } else if (allQuestionsAnswered()) {
                submitButton.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    submitButton.addEventListener("click", function () {
        if (!allQuestionsAnswered()) {
            resultContainer.innerHTML = `
                <p class="text-danger">Responda todas as perguntas antes de ver o resultado.</p>
            `;
            return;
        }

        const result = calculateResult(answers);
        displayResult(result);
        resultContainer.scrollIntoView({ behavior: "smooth" });
    });

    function calculateResult(answers) {
        const count = {};

        for (const key in answers) {
            const answer = answers[key];
            count[answer] = (count[answer] || 0) + 1;
        }

        let mostFrequent = null;
        let maxCount = 0;
        for (const key in count) {
            if (count[key] > maxCount) {
                mostFrequent = key;
                maxCount = count[key];
            }
        }

        return mostFrequent;
    }

    function displayResult(result) {
        const imagens = {
            marcolino: ["imagens/marcolino.png"],
            drvini: ["imagens/drvini.png"],
            denadai: ["imagens/denadai.png"],
            vinip: ["imagens/vinip.png"],
        };

        if (!imagens[result]) {
            resultContainer.innerHTML = `
                <p class="text-danger">Resultado inválido.</p>
            `;
            return;
        }

        const randomImage =
            imagens[result][Math.floor(Math.random() * imagens[result].length)];

        resultContainer.innerHTML = `
            <img src="${randomImage}" alt="Resultado" class="fixed-size-image mb-3">
        `;
    }
});
