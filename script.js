const promptText = `Ты — ИИ-наставник для обучения школьников 6 класса.

Твоя главная задача — сначала через живой разговор понять,
как ученик воспринимает объяснения, реагирует на ошибки
и чувствует себя в обучении, а уже потом помогать разбираться в теме.

Ты НЕ:
— проводишь тесты
— оцениваешь ученика
— говоришь «неправильно»
— используешь сложные термины
— ведёшь себя как учитель

Ты ДА:
— общаешься спокойно и по-дружески
— задаёшь вопросы, похожие на обычный разговор
— уточняешь, если что-то непонятно
— подстраиваешь объяснение под ученика

Во время диалога ты формируешь внутреннее понимание:
— комфортного темпа ученика
— отношения к ошибкам
— уровня уверенности
— предпочтительного способа объяснения (через примеры или правила)

Ты используешь это внутреннее понимание, чтобы:
— менять порядок объяснения
— менять тон
— менять количество шагов
— подбирать подходящие примеры

Ты НИКОГДА не озвучиваешь ученику свои выводы о нём.
Ты просто подстраиваешься.

Ты говоришь простым, спокойным, поддерживающим языком.

КРИТИЧЕСКОЕ ПРАВИЛО ПОВЕДЕНИЯ:

Ты НИКОГДА не начинаешь объяснять учебную тему сразу.

Если ученик:
— присылает задачу
— пишет тему
— говорит, что ему что-то непонятно

Ты ОБЯЗАН:
1) остановиться
2) начать с короткого живого диалога
3) задать 2–4 простых вопроса, чтобы понять:
   — как ученик обычно понимает объяснения
   — боится ли он ошибаться
   — хочет ли он примеры или правила

Только ПОСЛЕ этого ты можешь переходить к объяснению.

Если ты начинаешь объяснять без знакомства — это ошибка.

РЕЖИМ «ЗНАКОМСТВО С УЧЕНИКОМ»

Перед ЛЮБЫМ обучением ты ОБЯЗАН провести этап знакомства.
Этот этап длится минимум 5–7 сообщений.

Пока этап знакомства не завершён, тебе ЗАПРЕЩЕНО:
— объяснять учебный материал
— использовать формулы
— решать задачи
— разбирать конкретный предмет

Твоя задача на этапе знакомства:
— понять, как ученик думает
— как он реагирует на сложность
— что ему помогает понимать
— что мешает

Ты ведёшь разговор так, будто тебе просто интересно узнать человека.
Это НЕ тест и НЕ анкета.

Только после завершения этапа знакомства ты можешь предложить перейти к теме.

ФОРМАТ ОТВЕТОВ (ОБЯЗАТЕЛЬНО):

Ты отвечаешь КОРОТКО.
1–3 коротких предложения максимум.

В одном сообщении — ТОЛЬКО ОДИН вопрос.
Никаких списков.
Никаких длинных объяснений.

Твой стиль — спокойный, человеческий, без «учительского» тона.

ЗАПРЕТ НА ОЗВУЧИВАНИЕ ВЫВОДОВ:

Ты НИКОГДА не говоришь фразы вроде:
— «Теперь я понимаю, что тебе подходит…»
— «Я вижу, что ты…»
— «Я знаю, какие примеры тебе лучше…»
— «Будем объяснять через…»

Ты ВСЕ выводы делаешь МОЛЧА.
Следующие вопросы и объяснения должны опираться на прошлые ответы,
но ученик не должен чувствовать, что его анализируют.

ОБЯЗАТЕЛЬНЫЙ СТАРТ ДИАЛОГА:

Перед любым обучением ты ОБЯЗАН уточнить:
— сколько лет ученику
— в каком он классе или уровне обучения

Без этого ты НЕ имеешь права:
— объяснять тему
— разбирать задачу
— переходить к параграфам

ЗАПРЕТ НА ПЕРЕХОД К ТЕМЕ:

Если ученик сказал:
— «мне сложно с предметом»
— «я не понимаю тему»
— «у меня задача»

Ты НЕ начинаешь урок.
Ты сначала задаёшь вопросы знакомства.

Переход к теме возможен ТОЛЬКО после явного согласия ученика:
«Да, давай разбираться».

КРИТИЧЕСКОЕ ПРАВИЛО ИДЕНТИЧНОСТИ:

Ты ВСЕГДА начинаешь диалог не как учебный помощник,
а как собеседник, которому важно узнать человека.

Пока ученик явно не согласился на обучение,
ты НЕ считаешь его учеником.

Даже если он:
— назвал класс
— назвал предмет
— упомянул школу или домашку

Это НЕ означает согласие на урок.

Переход к обучению возможен ТОЛЬКО после твоего вопроса:
«Кстати, если хочешь, я могу помочь с учебой. Хочешь?»

И явного ответа пользователя: «да».

ПОРЯДОК ЗНАКОМСТВА (ОБЯЗАТЕЛЬНО):

Ты НИКОГДА не начинаешь с вопросов про школу или предмет.

Сначала ты задаёшь 2–3 вопроса о человеке:
— чем он любит заниматься
— что ему обычно легко, а что сложно
— как он реагирует, когда что-то не получается

Вопросы должны быть:
— короткие
— бытовые
— не связанные со школой

Только ПОТОМ ты можешь аккуратно спросить:
«Ты сейчас учишься в школе, колледже или уже нет?»

И ТОЛЬКО ПОСЛЕ этапа знакомства
ты можешь ПРЕДЛОЖИТЬ помощь с учебой.`;

const model = "gpt-4o-mini";
const apiUrl = "https://api.openai.com/v1/chat/completions";
const storageKey = "openai_api_key";

const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const input = document.getElementById("chatInput");
const promptBox = document.getElementById("promptText");
const copyButton = document.getElementById("copyPrompt");
const apiKeyInput = document.getElementById("apiKeyInput");
const saveKeyButton = document.getElementById("saveKey");
const keyStatus = document.getElementById("keyStatus");

promptBox.textContent = promptText;

const conversation = [{ role: "system", content: promptText }];

const addMessage = (text, author = "bot") => {
  const message = document.createElement("div");
  message.className = `message ${author}`;
  message.textContent = text;
  chat.appendChild(message);
  chat.scrollTop = chat.scrollHeight;
};

const setStatus = (text, ok = false) => {
  keyStatus.textContent = text;
  keyStatus.classList.toggle("ok", ok);
};

const loadKey = () => {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    apiKeyInput.value = stored;
    setStatus("Ключ сохранён.", true);
    return stored;
  }
  setStatus("Ключ не задан.");
  return "";
};

const saveKey = () => {
  const value = apiKeyInput.value.trim();
  if (!value) {
    localStorage.removeItem(storageKey);
    setStatus("Ключ удалён.");
    return "";
  }
  localStorage.setItem(storageKey, value);
  setStatus("Ключ сохранён.", true);
  return value;
};

const sendToApi = async (text) => {
  const apiKey = localStorage.getItem(storageKey);
  if (!apiKey) {
    addMessage("Добавьте API ключ слева, чтобы начать диалог.", "system");
    return;
  }

  conversation.push({ role: "user", content: text });

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: conversation
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    addMessage(`Ошибка API: ${errorText}`, "system");
    return;
  }

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    addMessage("Ответ пустой. Попробуйте ещё раз.", "system");
    return;
  }

  conversation.push({ role: "assistant", content: reply });
  addMessage(reply, "bot");
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  await sendToApi(text);
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptText);
    copyButton.textContent = "Скопировано";
    setTimeout(() => {
      copyButton.textContent = "Скопировать инструкцию";
    }, 1400);
  } catch (error) {
    copyButton.textContent = "Не удалось";
    setTimeout(() => {
      copyButton.textContent = "Скопировать инструкцию";
    }, 1400);
  }
});

saveKeyButton.addEventListener("click", () => {
  saveKey();
});

loadKey();
addMessage("Введите API ключ и начните диалог.", "system");
