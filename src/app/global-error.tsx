"use client";

// Своя страница вместо стандартной: та переключается в тёмную тему
export default function GlobalError() {
  return (
    <html lang="kk" style={{ colorScheme: "only light" }}>
      <body style={{ background: "#FFF1DB", color: "#26382A", fontFamily: "sans-serif", textAlign: "center", padding: "20vh 1.5rem" }}>
        <p>Бет ашылмады. Қайта жүктеп көріңіз.</p>
        <p lang="ru">Страница не открылась. Попробуйте обновить её.</p>
      </body>
    </html>
  );
}
