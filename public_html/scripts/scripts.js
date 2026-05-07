document.addEventListener('DOMContentLoaded', function () {
    const CHECKBUTTON = document.getElementById('checkAnswers');
    const RESETBUTTON = document.getElementById('resetTest');
    const RESULTDIV = document.getElementById('result');
    const STARTBUTTON = document.getElementById('startTest');
    const STARTSCREEN = document.getElementById('startScreen');
    const TESTFORM = document.getElementById('litTest');
    const TIMERDISPLAY = document.getElementById('timer');
    const TIMELEFTSPAN = document.getElementById('timeLeft');
    const RESULTSTABLECONTAINER = document.getElementById
            ('resultsTableContainer');
    const RESULTSTABLEBODY = document.getElementById('resultsTableBody');
    const CORRECTANSWERS = {
        q1: 'a',
        q2: 'a',
        q3: ['a', 'c', 'd'],
        q4: 'повесть временных лет',
        q5: 'b',
        q6: 'b',
        q7: ['a', 'c', 'd'],
        q8: 'житие'
    };
    let timer;
    let totalSeconds = 300;
    const SECINMIN = 60;

    /**
     * Функция обновляет значение оставшегося времени каждую секунду и по 
     * истечению времени выводит надпись "Время вышло!"
     * @returns {void} 
     */
    function startTimer() {
        timer = setInterval(() => {
            totalSeconds--;
            var minutes = Math.floor(totalSeconds / SECINMIN);
            var seconds = totalSeconds % SECINMIN;
            TIMELEFTSPAN.textContent = minutes.toString().padStart(2, '0') + 
                    ':'+ seconds.toString().padStart(2, '0');
            if (totalSeconds <= 0) {
                clearInterval(timer);
                TIMELEFTSPAN.textContent = 'Время вышло!';
                checkAnswers();
            }
        }, 1000);
    }

    /**
     * Функция обрабатывает ответы пользователя и преобразует их в строки 
     * @param {type} form
     * @param {type} questionName
     * @returns {string} 
     */
    function getAnswer(form, questionName) {
        var inputs = form.querySelectorAll('[name="' + questionName + '"]');
        if (!inputs.length)
            return null;
        var type = inputs[0].type;
        switch (type) {
            case 'radio':
                return Array.from(inputs).find(input => input.checked)
                ?.value || "";
            case 'checkbox':
                return Array.from(inputs)
                        .filter(input => input.checked)
                        .map(input => input.value);
            case 'text':
                return inputs[0].value.trim().toLowerCase();
            case 'select-one':
                return inputs[0].value;
            default:
                return null;
        }
    }

    /**
     * Функция сравнивает ответы пользователя с правильными ответами 
     * @param {type} questionName
     * @param {type} userAnswer
     * @returns {boolean} 
     */
    function checkAnswer(questionName, userAnswer) {
        var correct = CORRECTANSWERS[questionName];
        if (Array.isArray(correct)) {
            return JSON.stringify(correct) === JSON.stringify(userAnswer);
        }
        return userAnswer === correct;
    }

    /**
     * Функция останавливает таймер, выключает элементы теста, формирует 
     * таблицу результатов 
     * @returns {void} 
     */
    function checkAnswers() {
        clearInterval(timer);
        TESTFORM.querySelectorAll('input, select').forEach(el =>
        el.disabled = true);
        CHECKBUTTON.disabled = true;
        var tableBody = document.getElementById('resultsTableBody');
        tableBody.innerHTML = '';
        for (let i = 1; i <= 8; i++) {
            const answer = getAnswer(TESTFORM, 'q' + i);
            const isCorrect = checkAnswer('q' + i, answer);
            const newRow = tableBody.insertRow();
            const questionNumCell = newRow.insertCell(0);
            const userAnswerCell = newRow.insertCell(1);
            const correctAnswerCell = newRow.insertCell(2);
            questionNumCell.textContent = i;
            userAnswerCell.textContent = answer;
            correctAnswerCell.textContent = CORRECTANSWERS['q' + i];
            newRow.className = isCorrect ? 'correct-answer' :
                    'incorrect-answer';
        }
        TESTFORM.style.display = 'none';
        TIMERDISPLAY.style.display = 'none';
        RESULTSTABLECONTAINER.style.display = 'block';
        RESETBUTTON.style.display = 'block';
    }

    /**
     * Функция возвращает пользователя на начальный экран с кнопкой запуска 
     * теста, включая элементы теста, запуская таймер заново
     * @returns {void} 
     */
    function resetTest() {
        TESTFORM.reset();
        TESTFORM.querySelectorAll('input, select').forEach(el =>
            el.disabled = false);
        CHECKBUTTON.disabled = false;
        STARTSCREEN.style.display = 'block';
        TESTFORM.style.display = 'none';
        TIMERDISPLAY.style.display = 'none';
        RESULTSTABLECONTAINER.style.display = 'none';
        RESETBUTTON.style.display = 'none';
        clearInterval(timer);
        totalSeconds = 300;
        TIMELEFTSPAN.textContent = '05:00';
    }
    
    STARTBUTTON.addEventListener('click', () => {
        STARTSCREEN.style.display = 'none';
        TESTFORM.style.display = 'block';
        TIMERDISPLAY.style.display = 'block';
        startTimer();
    });
    CHECKBUTTON.addEventListener('click', checkAnswers);
    RESETBUTTON.addEventListener('click', resetTest);
});