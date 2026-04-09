let selectedWeather = "";

// 로그인 → 일기 페이지 이동
function goDiary() {
  location.href = "diary.html";
}

// 날씨 선택
function setWeather(w) {
  selectedWeather = w;
}

// 일기 저장
function saveDiary() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  localStorage.setItem("title", title);
  localStorage.setItem("content", content);
  localStorage.setItem("weather", selectedWeather);

  location.href = "result.html";
}

// 결과 페이지 로드 시 실행
if (window.location.pathname.includes("result.html")) {
  const title = localStorage.getItem("title");
  const content = localStorage.getItem("content");
  const weather = localStorage.getItem("weather");

  document.getElementById("title").innerText = title;
  document.getElementById("content").innerText = content;
  document.getElementById("weather").innerText = "날씨: " + weather;

  document.getElementById("emotion").innerText = analyzeEmotion(content);
}

// 감정 분석 (간단 버전)
function analyzeEmotion(text) {
  if (text.includes("행복") || text.includes("좋")) return "😊 긍정적인 하루!";
  if (text.includes("슬픔") || text.includes("힘들")) return "😢 힘든 하루였네요";
  return "😐 평범한 하루";
}