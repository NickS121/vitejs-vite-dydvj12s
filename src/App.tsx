import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [leadTime, setLeadTime] = useState("");
  const [wasteTime, setWasteTime] = useState("");
  const [errorRate, setErrorRate] = useState("");
  const [costPerError, setCostPerError] = useState("");

  const calcEffect = () => {
    const lead = parseFloat(leadTime) || 0;
    const waste = parseFloat(wasteTime) || 0;
    const errors = parseFloat(errorRate) || 0;
    const cost = parseFloat(costPerError) || 0;
    const timeGain = lead * 0.1 + waste * 0.2;
    const costGain = errors * cost * 0.5;
    const effect = timeGain + costGain;
    const roi =
      lead > 0 || waste > 0 || cost > 0
        ? ((effect / (lead + waste + cost)) * 100).toFixed(1)
        : "0";
    return { effect: effect.toFixed(1), roi };
  };

  const { effect, roi } = calcEffect();

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-white text-gray-900">
      <h1 className="text-3xl font-bold mb-4">
        🧩 Value Stream Map — Шаблон для первой встречи
      </h1>

      {/* Инструкция */}
      <div className="w-full max-w-5xl bg-gray-50 p-4 rounded-2xl shadow-md">
        <p className="text-sm text-gray-700">
          Этот шаблон используется на первой встрече с заказчиком для совместного
          проектирования процесса и выявления эффектов.
          <br />
          ⚙️ Этапы работы:
          <br />1️⃣ Опишите текущий процесс (As-Is).
          <br />2️⃣ Совместно спроектируйте целевой процесс (To-Be).
          <br />3️⃣ Заполните калькулятор эффектов, чтобы оценить ROI.
        </p>
      </div>

      {/* Контекст */}
      <div className="w-full max-w-4xl bg-gray-100 p-4 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">🟩 Контекст процесса</h2>
        <p className="text-sm text-gray-600 mb-2">
          Определите цель, метрику и владельца процесса.
        </p>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <strong>Название процесса:</strong> _______________________
          </div>
          <div>
            <strong>Цель / KPI:</strong> _______________________
          </div>
          <div>
            <strong>Владелец:</strong> _______________________
          </div>
        </div>
      </div>

      {/* As-Is */}
      <div className="w-full max-w-6xl bg-blue-50 p-4 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">🟦 Текущий процесс (As-Is)</h2>
        <p className="text-sm text-gray-600 mb-2">
          Опишите шаги, исполнителей и проблемы.
        </p>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-white p-2 rounded-lg shadow-sm"
            >
              <div className="font-semibold text-sm mb-1">Шаг {i + 1}</div>
              <textarea
                placeholder="Что происходит?"
                className="w-full h-16 border rounded-md p-1 text-xs"
              />
              <div className="text-xs mt-1">⏱ Время: ___</div>
              <div className="text-xs">🧍 Ответственный: ___</div>
              <div className="text-xs">⚠️ Проблема: ___</div>
            </div>
          ))}
        </div>
      </div>

      {/* To-Be */}
      <div className="w-full max-w-6xl bg-green-50 p-4 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">
          🟧 Будущий процесс (To-Be)
        </h2>
        <p className="text-sm text-gray-600 mb-2">
          Опишите улучшения и AI-возможности.
        </p>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-white p-2 rounded-lg shadow-sm"
            >
              <div className="font-semibold text-sm mb-1">Будущий шаг {i + 1}</div>
              <textarea
                placeholder="Что улучшить?"
                className="w-full h-16 border rounded-md p-1 text-xs"
              />
              <div className="text-xs mt-1">🤖 Возможность AI: ___</div>
              <div className="text-xs">📈 Эффект: ___</div>
            </div>
          ))}
        </div>
      </div>

      {/* Калькулятор */}
      <div className="w-full max-w-4xl bg-yellow-100 p-4 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">
          ⚙️ Быстрый калькулятор эффектов
        </h2>
        <p className="text-sm text-gray-600 mb-3">
          Введите данные, чтобы рассчитать эффект и ROI.
        </p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <label>
            ⏳ Время процесса (часы):{" "}
            <input
              value={leadTime}
              onChange={(e) => setLeadTime(e.target.value)}
              className="border rounded p-1 w-24 ml-2"
            />
          </label>
          <label>
            🚫 Потери (часы):{" "}
            <input
              value={wasteTime}
              onChange={(e) => setWasteTime(e.target.value)}
              className="border rounded p-1 w-24 ml-2"
            />
          </label>
          <label>
            💥 Ошибки (%):{" "}
            <input
              value={errorRate}
              onChange={(e) => setErrorRate(e.target.value)}
              className="border rounded p-1 w-24 ml-2"
            />
          </label>
          <label>
            💸 Стоимость ошибки ($):{" "}
            <input
              value={costPerError}
              onChange={(e) => setCostPerError(e.target.value)}
              className="border rounded p-1 w-24 ml-2"
            />
          </label>
        </div>

        <div className="mt-4 bg-white border rounded-xl p-3 text-center">
          <div className="font-semibold">
            📈 Потенциальный эффект:{" "}
            <span className="text-green-600 text-lg">{effect} ед.</span>
          </div>
          <div className="font-semibold">
            💹 Примерный ROI:{" "}
            <span className="text-blue-600 text-lg">{roi}%</span>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Эти значения — предварительная оценка эффекта после внедрения.
          </p>
        </div>
      </div>
    </div>
  );
}
