const weatherButtons = document.querySelectorAll(".weather-btn");
let selectedWeather = "";

// 날씨 버튼 선택
weatherButtons.forEach((button) => {
  button.addEventListener("click", () => {
    weatherButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    selectedWeather = button.dataset.weather;
  });
});

// 1페이지: 일기 완성하기 버튼
const completeBtn = document.getElementById("completeBtn");

if (completeBtn) {
  completeBtn.addEventListener("click", () => {
    const title = document.getElementById("titleInput").value.trim();
    const diary = document.getElementById("diaryInput").value.trim();
    const warningText = document.getElementById("warningText");

    if (!diary) {
      warningText.textContent = "일기 내용을 입력해주세요.";
      return;
    }

    const summary = summarizeText(diary);

    localStorage.setItem("diaryTitle", title || "제목 없음");
    localStorage.setItem("diaryWeather", selectedWeather || "선택 안 함");
    localStorage.setItem("diaryOriginal", diary);
    localStorage.setItem("diarySummary", summary);

    window.location.href = "result.html";
  });
}

// 2페이지: 결과 표시
const resultTitle = document.getElementById("resultTitle");
const resultWeather = document.getElementById("resultWeather");
const resultOriginal = document.getElementById("resultOriginal");
const resultSummary = document.getElementById("resultSummary");
const backBtn = document.getElementById("backBtn");

if (resultTitle && resultWeather && resultOriginal && resultSummary) {
  resultTitle.textContent = localStorage.getItem("diaryTitle") || "-";
  resultWeather.textContent = localStorage.getItem("diaryWeather") || "-";
  resultOriginal.textContent = localStorage.getItem("diaryOriginal") || "-";
  resultSummary.textContent = localStorage.getItem("diarySummary") || "-";
}

// 다시 작성하기 버튼
if (backBtn) {
  backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

// 간단한 요약 함수
function summarizeText(text) {
  const cleaned = text.replace(/\s+/g, " ").trim();

  const sentences = cleaned
    .split(/(?<=[.!?])\s+|(?<=다)\s+|(?<=요)\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);

  if (sentences.length === 0) {
    return "요약할 내용이 없습니다.";
  }

  if (sentences.length === 1) {
    return sentences[0];
  }

  if (sentences.length === 2) {
    return `${sentences[0]} ${sentences[1]}`;
  }

  return `${sentences[0]} ${sentences[1]} ${
    sentences[sentences.length - 1]
  }`;
}