"use strict";

// 1) Кнопка + input[type=text]
const btn = document.getElementById("btn");
const textInput = document.getElementById("text");
const square = document.getElementById("square");

// Кружок и кнопка внутри него
const circle = document.getElementById("circle");
const innerBtn = document.getElementById("e_btn");

// input range
const range = document.getElementById("range");
const rangeSpan = document.getElementById("range-span");

// span для text input
const textSpan = document.getElementById("text-span");

// 1. Меняем цвет квадрата

btn.addEventListener("click", () => {
  const color = textInput.value.trim(); // Введённый цвет

  textSpan.textContent = color; // выводим в span

  square.style.backgroundColor = color;
});

// 2. Скрываем кнопку внутри кружка

innerBtn.style.display = "none";

// 3. Изменяем размер кружка range

range.addEventListener("input", () => {
  const value = range.value; // от 0 до 100

  rangeSpan.textContent = value; // выводим значение

  // устанавливаем ширину и высоту КРУЖКА в процентах от квадрата
  circle.style.width = value + "%";
  circle.style.height = value + "%";
});
