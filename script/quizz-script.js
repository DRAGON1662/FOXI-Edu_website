const quizzes = {
    kids: [
        { q: "What color is the sky?", options: ["Green", "Blue", "Yellow", "Red", "Я не знаю"], correct: 1 },
        { q: "This is a  🐶.", options: ["dog", "banana", "chair", "pen", "Я не знаю"], correct: 0 },
        { q: "My name ___ Mariia", options: ["am", "is", "do", "good", "Я не знаю"], correct: 1 },
        { q: "How many legs does a cat have?", options: ["Two", "Three", "Four", "Five", "Я не знаю"], correct: 2 },
        { q: "What’s this? 🖊️", options: ["A pen", "A book", "An apple", "A bag", "Я не знаю"], correct: 0 },
        { q: "I ____ to school every day.", options: ["go", "goes", "going", "went", "Я не знаю"], correct: 0 },
        { q: "She has got two ____.", options: ["foot", "feets", "feet", "footes", "Я не знаю"], correct: 2 },
        { q: "Where ____ you from?", options: ["is", "are", "do", "be", "Я не знаю"], correct: 1 },
        { q: "I like ____ ice cream.", options: ["a", "an", "the", "—", "Я не знаю"], correct: 1 },
        { q: "They are playing ____ football.", options: ["in", "at", "—", "on", "Я не знаю"], correct: 2 },
        { q: "Yesterday we ____ to the zoo.", options: ["go", "goes", "went", "going", "Я не знаю"], correct: 2 },
        { q: "I’ve got a friend who ____ in London.", options: ["live", "lives", "living", "is live", "Я не знаю"], correct: 1 },
        { q: "My mother is ____ dinner now.", options: ["cook", "cooks", "cooking", "to cook", "Я не знаю"], correct: 2 },
        { q: "There aren’t ____ apples on the table.", options: ["some", "any", "a", "many", "Я не знаю"], correct: 1 },
        { q: "I can swim, but I ____ run fast.", options: ["don’t", "can’t", "am not", "didn’t", "Я не знаю"], correct: 1 },
        { q: "If it rains, we ____ stay at home.", options: ["will", "would", "can", "must", "Я не знаю"], correct: 0 },
        { q: "I’ve lived here ____ three years.", options: ["for", "since", "during", "from", "Я не знаю"], correct: 0 },
        { q: "I’m interested ____ music.", options: ["on", "in", "at", "for", "Я не знаю"], correct: 1 },
        { q: "She ____ her homework yet.", options: ["hasn’t finished", "didn’t finish", "don’t finish", "not finished", "Я не знаю"], correct: 0 },
        { q: "We ____ tennis when it started to rain.", options: ["play", "played", "were playing", "playing", "Я не знаю"], correct: 2 },
        { q: "I think English is ____ than Maths.", options: ["interesting", "more interesting", "the most interesting", "most interesting", "Я не знаю"], correct: 1 },
        { q: "When I was young, I ____ play outside every day.", options: ["used to", "use to", "am used to", "was used to", "Я не знаю"], correct: 0 },
        { q: "I’ve never ____ such a funny movie!", options: ["see", "saw", "seen", "seeing", "Я не знаю"], correct: 2 },
        { q: "This is the book ____ I told you about.", options: ["who", "which", "what", "where", "Я не знаю"], correct: 1 },
        { q: "If I ____ more time, I would read more books.", options: ["have", "had", "has", "will have", "Я не знаю"], correct: 1 },
        { q: "I wish I ____ go to the concert tomorrow.", options: ["can", "could", "will", "may", "Я не знаю"], correct: 1 },
        { q: "He speaks English very ____.", options: ["good", "well", "better", "best", "Я не знаю"], correct: 1 },
        { q: "She didn’t study hard, ____ she failed the exam.", options: ["so", "but", "because", "although", "Я не знаю"], correct: 0 },
        { q: "The film was really ____ — I almost fell asleep.", options: ["boring", "bored", "interested", "exciting", "Я не знаю"], correct: 0 },
        { q: "If I had known, I ____ helped you.", options: ["will have", "would have", "had", "was", "Я не знаю"], correct: 1 }
    ],
    adults: [
        { q: "I ____ a teacher.", options: ["is", "be", "are", "am", "Я не знаю"], correct: 3 },
        { q: "They ____ from Spain.", options: ["is", "are", "be", "was", "Я не знаю"], correct: 1 },
        { q: "What’s your name? — ____ name is Sarah.", options: ["I", "Me", "My", "Mine", "Я не знаю"], correct: 2 },
        { q: "She ____ coffee in the morning.", options: ["drinks", "drink", "drinking", "drank", "Я не знаю"], correct: 0 },
        { q: "We usually ____ at 7 a.m.", options: ["get up", "gets up", "getting up", "got up", "Я не знаю"], correct: 0 },
        { q: "There ____ some milk in the fridge.", options: ["is", "are", "be", "were", "Я не знаю"], correct: 0 },
        { q: "How ____ apples do you want?", options: ["much", "many", "a lot", "few", "Я не знаю"], correct: 1 },
        { q: "Yesterday I ____ to the cinema.", options: ["go", "goes", "went", "gone", "Я не знаю"], correct: 2 },
        { q: "He hasn’t ____ his homework yet.", options: ["do", "did", "done", "doing", "Я не знаю"], correct: 2 },
        { q: "We ____ to London next month.", options: ["go", "are going", "went", "will go", "Я не знаю"], correct: 1 },
        { q: "This book is ____ interesting than that one.", options: ["more", "much", "most", "very", "Я не знаю"], correct: 0 },
        { q: "She’s the ____ person I know.", options: ["more kind", "kinder", "kindest", "very kind", "Я не знаю"], correct: 2 },
        { q: "I’ve lived here ____ 2015.", options: ["since", "for", "from", "during", "Я не знаю"], correct: 0 },
        { q: "If it rains, we ____ stay at home.", options: ["will", "would", "can", "must", "Я не знаю"], correct: 0 },
        { q: "I’m not hungry. I’ve just ____ lunch.", options: ["have", "had", "have had", "having", "Я не знаю"], correct: 1 },
        { q: "I’m looking forward ____ you soon.", options: ["to see", "seeing", "see", "to seeing", "Я не знаю"], correct: 3 },
        { q: "She said she ____ tired.", options: ["is", "was", "were", "has been", "Я не знаю"], correct: 1 },
        { q: "I wish I ____ more time.", options: ["have", "had", "has", "will have", "Я не знаю"], correct: 1 },
        { q: "He’s taller ____ his brother.", options: ["as", "than", "like", "from", "Я не знаю"], correct: 1 },
        { q: "We ____ dinner when she called.", options: ["have", "were having", "had", "having", "Я не знаю"], correct: 1 },
        { q: "A new supermarket ____ last week by the mayor.", options: ["opens", "opened", "was opened", "has opened", "Я не знаю"], correct: 2 },
        { q: "When I arrived, they ____ already left.", options: ["have", "had", "has", "having", "Я не знаю"], correct: 1 },
        { q: "I’ll call you when I ____ home.", options: ["get", "will get", "got", "getting", "Я не знаю"], correct: 0 },
        { q: "He can’t stand ____ early.", options: ["get up", "to get up", "getting up", "got up", "Я не знаю"], correct: 2 },
        { q: "I’m interested ____ learning English.", options: ["in", "on", "at", "of", "Я не знаю"], correct: 0 },
        { q: "She’s good ____ playing the piano.", options: ["at", "in", "on", "with", "Я не знаю"], correct: 0 },
        { q: "If I ____ more money, I’d buy a car.", options: ["have", "had", "will have", "has", "Я не знаю"], correct: 1 },
        { q: "I’ve never ____ such a beautiful place.", options: ["see", "saw", "seen", "seeing", "Я не знаю"], correct: 2 },
        { q: "It’s time we ____ home.", options: ["go", "went", "going", "have gone", "Я не знаю"], correct: 1 },
        { q: "He’s been working here ____ five years.", options: ["since", "for", "during", "from", "Я не знаю"], correct: 1 },
        { q: "You ____ tell anyone!", options: ["don’t have to", "mustn’t", "shouldn’t to", "can’t to", "Я не знаю"], correct: 1 },
        { q: "I ____ smoke, but I gave up last year.", options: ["used to", "use to", "was used to", "am used to", "Я не знаю"], correct: 0 },
        { q: "The film ____ by millions of people.", options: ["saw", "has seen", "was seen", "seen", "Я не знаю"], correct: 2 },
        { q: "Let’s go out, ____?", options: ["will we", "shall we", "do we", "won’t we", "Я не знаю"], correct: 1 },
        { q: "I’d rather ____ at home tonight.", options: ["stay", "to stay", "staying", "stayed", "Я не знаю"], correct: 0 },
        { q: "Last weekend I visited my friend in the countryside. We had some tea and a nice walk in the forest. I felt so relaxed. What was the weekend like?", options: ["Noisy and stressful", "Busy and tiring", "Quiet and peaceful", "Boring", "Я не знаю"], correct: 2 },
        { q: "Maria usually takes the bus to work, but today she’s driving because it is cold and raining. Why is Maria driving?", options: ["She likes driving", "The bus is late", "The weather is bad", "She lost her ticket", "Я не знаю"], correct: 2 },
        { q: "Tom has lived in Canada for ten years. He moved there when he was twenty. How old is Tom now?", options: ["20", "25", "30", "35", "Я не знаю"], correct: 2 },
        { q: "When we arrived, the waiter had already closed the restaurant. What happened first?", options: ["They arrived", "The restaurant closed", "They ate dinner", "They left", "Я не знаю"], correct: 1 },
        { q: "I’ve never been to Japan, but I’d love to go one day. Has the speaker visited Japan?", options: ["No", "Yes", "Maybe", "Not sure", "Я не знаю"], correct: 0 },
        { q: "London is one of the most visited cities in the world. There are a lot of museums and ancient places to visit. What attracts people to London?", options: ["Its beaches", "Its history", "Its mountains", "Its weather", "Я не знаю"], correct: 1 },
        { q: "Anna didn’t go to work yesterday because she was ill. Why did Anna stay at home?", options: ["She was busy", "She was tired", "She was sick", "She had a day off", "Я не знаю"], correct: 2 },
        { q: "When I got home, my sister had already cooked dinner. What happened first?", options: ["I got home", "My sister cooked dinner", "At the same time", "We ate dinner", "Я не знаю"], correct: 1 },
        { q: "He was sitting with a book, when the phone rang. What was he doing before the phone rang?", options: ["Sleeping", "Reading", "Cooking", "Talking", "Я не знаю"], correct: 1 },
        { q: "By the time we reached the station, the train had left. Did they catch the train?", options: ["Yes", "No", "Maybe", "Not clear", "Я не знаю"], correct: 1 },
        { q: "Although the evidence was compelling, the jury remained unconvinced. What does “compelling” mean?", options: ["Boring", "Weak", "Persuasive", "Irrelevant", "Я не знаю"], correct: 2 },
        { q: "Hardly had I sat down when the phone rang. Which sentence has the same meaning?", options: ["I sat down, and then the phone rang.", "The phone rang just after I sat down.", "I didn’t sit down because the phone rang.", "I was sitting when the phone rang.", "Я не знаю"], correct: 1 },
        { q: "Choose the correct sentence.", options: ["I suggested her  take a taxi.", "I suggested taking a taxi.", "I suggested to take taxi.", "I suggested that to take taxi.", "Я не знаю"], correct: 1 },
        { q: "Choose the sentence with correct word order.", options: ["Never I have seen such beauty.", "Never have I seen such beauty.", "I never have seen such beauty.", "Have never I seen such beauty.", "Я не знаю"], correct: 1 },
        { q: "Despite facing countless obstacles, she persisted, which made her colleagues admire her even more. What can we infer about her?", options: ["She gave up easily.", "She was unpopular.", "She was determined.", "She was lazy.", "Я не знаю"], correct: 2 }
    ],
};

let selectedQuiz = null;
let currentQuestion = 0;
let score = 0;
let userData = {};
let timer; // ⏳ змінна для таймера
let timeRemaining = 0; // у секундах

const startScreen = document.getElementById("startScreen");
const userForm = document.getElementById("userForm");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const questionText = document.getElementById("questionText");
const answersList = document.getElementById("answersList");
const nextBtn = document.getElementById("nextBtn");
const resultText = document.getElementById("resultText");
const engLevel = document.getElementById("engLevel")

function selectQuiz(type) {
    selectedQuiz = quizzes[type];
    startScreen.classList.add("hidden");
    userForm.classList.remove("hidden");
    // phone mask in input
    if (document.getElementById('quizz_phone')) {
        document.getElementById('quizz_phone').addEventListener('input', function (e) {
            var x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }
    
}
const questionCounter = document.createElement("div");
questionCounter.id = "questionCounter";
quizBox.prepend(questionCounter); // додамо над питанням

// Таймер (фіксований)
const timerBox = document.createElement("div");
timerBox.id = "timerBox";
quizBox.prepend(timerBox);


function startQuiz(quizType) {
    if (quizType) {
        selectedQuiz = quizzes[quizType];
    }

    const name = document.getElementById("quizz_name").value.trim();
    const email = document.getElementById("quizz_email").value.trim();
    const phone = document.getElementById("quizz_phone").value.trim();

    if (!name || !email || !phone) {
        alert("Будь ласка, заповніть усі поля!");
        return;
    }
    userData = { name, email, phone };

    // Перевірка на наявність обраного квізу
    if (!selectedQuiz || !Array.isArray(selectedQuiz) || selectedQuiz.length === 0) {
        console.error("startQuiz: selectedQuiz не встановлено або порожній. Виклич selectQuiz('kids') або startQuiz('kids') перед початком.");
        alert("Виникла помилка: не обраний тест. Спробуйте ще раз.");
        return;
    }

    userForm.classList.add("hidden");
    quizBox.classList.remove("hidden");
    currentQuestion = 0;
    score = 0;

    // Встановлення таймера (20 хв kids, 25 хв adults)
    const type = selectedQuiz === quizzes.kids ? "kids" : "adults";
    timeRemaining = type === "kids" ? 20 * 60 : 25 * 60;
    startTimer();

    showQuestion();
}
// --- запуск таймера ---
function startTimer() {
    updateTimerDisplay();
    timer = setInterval(() => {
        timeRemaining--;
        if (timeRemaining <= 0) {
            clearInterval(timer);
            endQuiz();
        }
        updateTimerDisplay();
    }, 1000);
}

// --- оновлення таймера ---
function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerBox.textContent = `⏳ ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}
function showQuestion() {
    nextBtn.disabled = true;

    if (!selectedQuiz || !Array.isArray(selectedQuiz)) {
        console.error("showQuestion: selectedQuiz не встановлено або не масив. selectedQuiz =", selectedQuiz);
        alert("Виникла помилка в тесті. Оновіть сторінку та почніть ще раз.");
        return;
    }

    if (currentQuestion < 0 || currentQuestion >= selectedQuiz.length) {
        console.error("showQuestion: currentQuestion поза діапазоном:", currentQuestion, "len:", selectedQuiz.length);
        alert("Виникла помилка з індексом питання. Спробуйте перезапустити тест.");
        return;
    }

    const q = selectedQuiz[currentQuestion]; 
    questionText.textContent = q.q;
    answersList.innerHTML = "";

    // Лічильник питань
    questionCounter.textContent = `Питання ${currentQuestion + 1} із ${selectedQuiz.length}`;

    q.options.forEach((option, index) => {
        const div = document.createElement("div");
        div.classList.add("answer");
        div.textContent = option;
        div.onclick = () => selectAnswer(index, q.correct, div);
        answersList.appendChild(div);
    });
}


function selectAnswer(index, correctIndex, element) {
    document.querySelectorAll(".answer").forEach(a => a.classList.remove("selected"));
    element.classList.add("selected");
    element.dataset.selected = index;
    nextBtn.disabled = false;
    if (index === correctIndex) score++;
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < selectedQuiz.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

// === Універсальні тексти результатів ===
const resultTexts = {
    kids: [
        {
            min: 0, max: 5,
            html: `
                <h3>🐶 Foxi L1 — Starters (Pre-A1)</h3>
                <p>Вітаємо, ти починаєш свій шлях у світі англійської!<br>
                Ти вже розумієш прості слова, кольори й предмети. Далі тебе чекають ігри, пісні та веселі історії, щоб навчання було легким і радісним.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L1 — English Starters (Pre-A1)</p>
                <p>🎯 <b>Мета:</b> навчитися розуміти прості інструкції, читати та говорити базові фрази.</p>
                <button class="cta-button openModal" data-option="kids-L1">✨ Записатись на курс Foxi L1</button>
            `
        },
        {
            min: 6, max: 10,
            html: `
                <h3>🌱 Foxi L2 — Movers (A1)</h3>
                <p>Ти вже добре знаєш базову англійську!<br>
                Можеш розповісти про себе, родину, школу та улюблені ігри. Час навчитися говорити ще впевненіше й складати повні речення.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L2 — English Movers (A1)</p>
                <p>🎯 <b>Мета:</b> розвиток словника, правильна вимова, перші тексти.</p>
                <button class="cta-button openModal" data-option="kids-L2">🚀 Записатись на курс Foxi L2</button>
            `
        },
        {
            min: 11, max: 15,
            html: `
                <h3>🦋 Foxi L3 — Flyers (A2)</h3>
                <p>Вау! Ти вже справжній комунікатор англійською!<br>
                Ти можеш описати події, писати прості історії й розумієш тексти без допомоги. Попереду — ще більше пригод англійською.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L3 — English Flyers (A2)</p>
                <p>🎯 <b>Мета:</b> вільно розмовляти про щоденні теми, використовувати минулий і теперішній часи.</p>
                <button class="cta-button openModal" data-option="kids-L3">🦋 Записатись на курс Foxi L3</button>
            `
        },
        {
            min: 16, max: 20,
            html: `
                <h3>🌼 Foxi L4 — KET for Schools (A2+)</h3>
                <p>Ти переходиш на новий рівень!<br>
                Ти вже можеш вести короткі діалоги, розумієш основні тексти та фільми англійською. Тепер час навчитися будувати довші речення й висловлювати свої думки.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L4 — KET English (A2+)</p>
                <p>🎯 <b>Мета:</b> розуміння складніших розмов і побудова логічних висловлювань.</p>
                <button class="cta-button openModal" data-option="kids-L4">🌼 Записатись на курс Foxi L4</button>
            `
        },
        {
            min: 21, max: 24,
            html: `
                <h3>☀️ Foxi L5 — KET+ (A2+/B1-)</h3>
                <p>Чудово! Ти вже майже на рівні тінейджерського спілкування!<br>
                Можеш висловити думку, вести діалог, описати свої почуття та події. Час вдосконалювати граматику й упевненість.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L5 — English Upgrade (A2+/B1-)</p>
                <p>🎯 <b>Мета:</b> розвиток розмовних навичок і впевненого письма.</p>
                <button class="cta-button openModal" data-option="kids-L5">☀️ Записатись на курс Foxi L5</button>
            `
        },
        {
            min: 25, max: 28,
            html: `
                <h3>🌊 Foxi L6 — PET for Schools (B1)</h3>
                <p>Вітаємо, ти вже незалежний користувач англійської!<br>
                Ти вільно спілкуєшся на знайомі теми, розумієш деталі розмов і текстів. Далі — удосконалення стилю й виразності.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L6 — English for Teens (B1)</p>
                <p>🎯 <b>Мета:</b> плавна, впевнена розмова, сторітелінг і побудова власної думки.</p>
                <button class="cta-button openModal" data-option="kids-L6">🌊 Записатись на курс Foxi L6</button>
            `
        },
        {
            min: 29, max: 30,
            html: `
                <h3>🦊 Foxi L7 — FCE for Schools (B2)</h3>
                <p>Вау, твій рівень — вражає!<br>
                Ти мислиш англійською, можеш аргументувати, дискутувати й писати есе. Це рівень підготовки до міжнародних іспитів і реального життя англійською.</p>
                <p>👉 <b>Рекомендуємо:</b> Foxi L7 — Advanced English for Teens (B2)</p>
                <p>🎯 <b>Мета:</b> природна мова, дебати, публічні виступи.</p>
                <button class="cta-button openModal" data-option="kids-L7">🦊 Записатись на курс Foxi L7</button>
            `
        },
    ],
    adults: [
        {
            min: 0, max: 5,
            html: `
            <h3>🐣 Beginner / Pre-A1 (0–5 балів)</h3>
            <p>
            <b>Вітаємо на старті вашої англійської!</b><br>
            Почніть з базових тем — ми допоможемо впевнено зробити перший крок!<br><br>
            <b>Рекомендація:</b> Курс Starter (Pre-A1 → A1)<br>
            <button class="cta-button openModal" data-option="Pre-A1">Записатися на Foxi Starter</button>
            </p>`
        },
        {
            min: 6, max: 13,
            html: `
            <h3>🌿 Рівень A1 (6–13 балів)</h3>
            <p>
            Ви вже розумієте прості слова та фрази! Час розвивати впевнене говоріння.<br><br>
            <b>Рекомендація:</b> Foxi A1 — англійська для щоденного життя.<br>
            <button class="cta-button openModal" data-option="A1">Приєднатися до курсу A1</button>
            </p>`
        },
        {
            min: 14, max: 25,
            html: `
            <h3>🌼 Рівень A2 (14–25 балів)</h3>
            <p>
            Ви — комунікатор! Можете говорити про день, плани, досвід. Наступний крок — плавність у мові.<br><br>
            <b>Рекомендація:</b> Foxi A2 — розмовна англійська.<br>
            <button class="cta-button openModal" data-option="A2">Записатись на курс A2</button>
            </p>`
        },
        {
            min: 26, max: 35,
            html: `
            <h3>🌸 Рівень B1 (26–35 балів)</h3>
            <p>
            Ви вже спілкуєтесь впевнено! Зміцніть навички, щоб звучати природно та легко.<br><br>
            <b>Рекомендація:</b> Foxi B1 — розмовна англійська для щоденного спілкування.<br>
            <button class="cta-button openModal" data-option="B1">Почати навчання на B1</button>
            </p>`
        },
        {
            min: 36, max: 45,
            html: `
            <h3>🌏 Рівень B2 (36–45 балів)</h3>
            <p>
            Ви вільно спілкуєтесь англійською! Час розвинути аргументацію та вплив у мові.<br><br>
            <b>Рекомендація:</b> Foxi B2 — професійна англійська.<br>
            <button class="cta-button openModal" data-option="B2">Приєднатися до курсу B2</button>
            </p>`
        },
        {
            min: 46, max: 50,
            html: `
            <h3>🦊 Рівень C1 / C1+ (46–50 балів)</h3>
            <p>
            Ви володієте англійською як профі. Далі — тон, стиль і переконливість.<br><br>
            <b>Рекомендація:</b> FLOW C1+ Mastery — англійська для лідерів.<br>
            <button class="cta-button openModal" data-option="C1">Записатись на курс C1</button>
            </p>`
        },
    ],
};
function endQuiz() {
    clearInterval(timer);
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    timerBox.textContent = ""; // очищаємо таймер

    const quizType = selectedQuiz === quizzes.kids ? "kids" : "adults";
    const results = resultTexts[quizType];

    const match = results.find(r => score >= r.min && score <= r.max);

    resultText.textContent = `${userData.name}, ваш результат: ${score} з ${selectedQuiz.length} балів.`;
    engLevel.innerHTML = match ? match.html : `<p>Рівень не визначено. Спробуйте ще раз!</p>`;

    // === 🔹 Формуємо дані для відправки ===
    const totalQuestions = selectedQuiz.length;
    let courseLevel = "Невизначено";

    if (quizType === "kids") {
        if (score <= 5) courseLevel = "Foxi L1 — Starters (Pre-A1)";
        else if (score <= 10) courseLevel = "Foxi L2 — Movers (A1)";
        else if (score <= 15) courseLevel = "Foxi L3 — Flyers (A2)";
        else if (score <= 20) courseLevel = "Foxi L4 — KET for Schools (A2+)";
        else if (score <= 24) courseLevel = "Foxi L5 — KET+ (A2+/B1-)";
        else if (score <= 28) courseLevel = "Foxi L6 — PET for Schools (B1)";
        else courseLevel = "Foxi L7 — FCE for Schools (B2)";
    } else {
        if (score <= 5) courseLevel = "Starter (Pre-A1 → A1)";
        else if (score <= 13) courseLevel = "Foxi A1 — Англійська для щоденного життя";
        else if (score <= 25) courseLevel = "A2 — Реальна англійська та впевнене говоріння";
        else if (score <= 35) courseLevel = "FLOW B1 — Розмовна англійська та розвиток упевненості";
        else if (score <= 45) courseLevel = "Foxi B2 — Просунута комунікація для життя та роботи";
        else courseLevel = "FLOW C1+ Mastery — Англійська для лідерів і креаторів";
    }

    const formData = {
        quizType,
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        score,
        total: totalQuestions,
        courseLevel
    };

    // === 🔹 Відправляємо дані на сервер ===
    fetch("../php/send_quiz_result.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    })
    .then(res => res.text())
    .then(response => {
        console.log("✅ Результат відправлено:", response);
    })
    .catch(err => {
        console.error("❌ Помилка при відправці результатів:", err);
    });
}

// === Почати заново ===
function restartQuiz() {
    resultBox.classList.add("hidden");
    startScreen.classList.remove("hidden");
}


