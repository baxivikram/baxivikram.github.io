{
  // Thought of the day: public-domain translations only.
  const quotes = [
    ["The unexamined life is not worth living.", "Socrates, in Plato's Apology 38a (tr. Benjamin Jowett)"],
    ["All that we are is the result of what we have thought.", "The Buddha, Dhammapada, verse 1 (tr. F. Max Müller)"],
    ["Thy business is with the action only, never with its fruits.", "Bhagavad Gita 2.47 (tr. Annie Besant)"],
    ["The universe is change; our life is what our thoughts make it.", "Marcus Aurelius, Meditations IV.3 (tr. George Long)"],
    ["Lead me from the unreal to the real, from darkness to light, from death to immortality.", "Brihadaranyaka Upanishad 1.3.28"],
    ["Wonder is the feeling of a philosopher, and philosophy begins in wonder.", "Plato, Theaetetus 155d (tr. Benjamin Jowett)"],
    ["Hatred does not cease by hatred at any time: hatred ceases by love.", "The Buddha, Dhammapada, verse 5 (tr. F. Max Müller)"],
    ["Two things fill the mind with ever new and increasing admiration and awe: the starry heavens above and the moral law within.", "Immanuel Kant, Critique of Practical Reason (tr. T. K. Abbott)"]
  ];
  const qText = document.getElementById("q-text");
  const qSrc = document.getElementById("q-src");
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  let qi = dayOfYear % quotes.length;
  const showQuote = () => { qText.textContent = quotes[qi][0]; qSrc.textContent = quotes[qi][1]; };
  showQuote();
  document.getElementById("q-next").addEventListener("click", () => { qi = (qi + 1) % quotes.length; showQuote(); });

  // Kindle books shelf
  const books = [
    ["The Still Lake", "How to stop overthinking with the wisdom of the Buddha, the Gita and the Stoics", "#1f4e6b,#0f2a3d"],
    ["The Steady Flame", "How to stop procrastinating and build self-discipline", "#a8541b,#5a2410"],
    ["The Cooling Moon", "How to control anger and calm your emotions", "#46507e,#1d2246"],
    ["The Open Palm", "How to let go of the past, attachment and regret", "#7a5a3a,#3b2a1a"],
    ["The Lamp of Discernment", "Truth, misinformation and the search for wisdom in a post-truth world", "#8c6a1c,#3f2d08"],
    ["The Unshared Flame", "Loneliness, belonging and the philosophy of connection", "#7b2140,#3a0d1e"]
  ];
  const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const shelf = document.getElementById("shelf");
  shelf.innerHTML = books.map(([t, s, g]) =>
    `<a class="book" style="background:linear-gradient(160deg,${g})" href="https://www.amazon.in/s?k=${encodeURIComponent(t + " Baxi Singh")}&i=digital-text">
       <span class="t">${esc(t)}</span><span class="s">${esc(s)}</span><span class="a">Baxi Singh · Kindle</span></a>`).join("");
  const step = () => (shelf.querySelector(".book")?.offsetWidth || 190) + 18;
  document.getElementById("b-prev").addEventListener("click", () => shelf.scrollBy({left: -step(), behavior: "smooth"}));
  document.getElementById("b-next").addEventListener("click", () => shelf.scrollBy({left: step(), behavior: "smooth"}));
  shelf.tabIndex = 0;
  shelf.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") shelf.scrollBy({left: step(), behavior: "smooth"});
    if (e.key === "ArrowLeft") shelf.scrollBy({left: -step(), behavior: "smooth"});
  });

  // Gumroad products (live listings only)
  const store = "https://baxivikram.gumroad.com/l/";
  const items = [
    ["Philosophy Optional Notes", "Complete UPSC optional notes in English", 399, "upsc-philosophy-notes-english"],
    ["दर्शनशास्त्र नोट्स", "Complete UPSC optional notes in Hindi", 399, "upsc-philosophy-notes-hindi"],
    ["Current Affairs MCQ Bank", "Prelims-pattern MCQs, Sep–Oct 2026", 149, "upsc-mcq-bank-sep-oct-2026"],
    ["Mains Question Bank", "Current affairs Mains questions, Sep–Oct 2026", 99, "upsc-mains-questions-sep-oct-2026"]
  ];
  document.getElementById("store-list").innerHTML = items.map(([t, d, p, slug]) =>
    `<a class="item" href="${store}${slug}"><h3>${esc(t)}</h3><span>${esc(d)}</span><div class="p">₹${p}</div></a>`).join("");
}
