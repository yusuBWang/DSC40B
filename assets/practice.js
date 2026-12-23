"use strict";
(() => {
  const list = document.getElementById("practice-list");
  const filter = document.getElementById("topic-filter");
  const count = document.getElementById("practice-count");
  const reset = document.getElementById("reset-practice");
  if (!list || !filter || !count || !reset) return;
  const responses = new Map();
  let bank;
  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (key === "class") node.className = val;
      else node.setAttribute(key, val);
    }
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function response(id) {
    if (!responses.has(id)) responses.set(id, { selected: [], text: "", checked: false, reveal: false });
    return responses.get(id);
  }
  function renderProblem(p, topicName) {
    const r = response(p.id);
    const card = el("article", { class: "problem", "aria-labelledby": p.id + "-title", id: p.id });
    const top = el("div", { class: "problem-top" });
    top.append(el("h3", { id: p.id + "-title" }, p.title), el("span", { class: "problem-topic" }, topicName));
    card.append(top, el("p", { class: "problem-prompt" }, p.prompt));
    if (p.code) {
      const block = el("pre");
      block.append(el("code", {}, p.code));
      card.append(block);
    }
    if (p.choices) {
      const group = el("fieldset", { class: "choices" });
      group.append(el("legend", { class: "muted" }, p.correct.length > 1 ? "Select all that apply." : "Choose one answer."));
      const feedback = el("p", { class: "feedback", role: "status" });
      const showFeedback = () => {
        feedback.className = "feedback";
        if (!r.checked) {
          feedback.textContent = "";
          return;
        }
        const ok = p.correct.length === r.selected.length && p.correct.every(i => r.selected.includes(i));
        feedback.textContent = ok ? "Correct!" : "Not quite. Try again or reveal the solution.";
        feedback.classList.add(ok ? "correct" : "incorrect");
      };
      p.choices.forEach((choice, i) => {
        const label = el("label", { class: "choice" });
        const input = el("input", { type: p.correct.length > 1 ? "checkbox" : "radio", name: p.id, value: String(i) });
        input.checked = r.selected.includes(i);
        input.addEventListener("change", () => {
          r.selected = Array.from(group.querySelectorAll("input:checked"), item => Number(item.value));
          r.checked = false;
          showFeedback();
        });
        label.append(input, el("span", {}, choice));
        group.append(label);
      });
      const check = el("button", { type: "button" }, "Check answer");
      check.addEventListener("click", () => {
        if (r.selected.length === 0) {
          feedback.className = "feedback";
          feedback.textContent = "Choose an answer first.";
          return;
        }
        r.checked = true;
        showFeedback();
      });
      showFeedback();
      card.append(group, check, feedback);
    } else {
      const label = el("label", { class: "response-label", for: p.id + "-response" }, "Your reasoning (optional)");
      const answer = el("textarea", { id: p.id + "-response", rows: "3", placeholder: "Work out your answer before revealing the solution." });
      answer.value = r.text;
      answer.addEventListener("input", () => { r.text = answer.value; });
      card.append(label, answer);
    }
    const sol = el("details", { class: "solution" });
    sol.append(el("summary", {}, "Show solution"), el("p", {}, p.solution));
    sol.open = r.reveal;
    sol.addEventListener("toggle", () => {
      r.reveal = sol.open;
      sol.querySelector("summary").textContent = sol.open ? "Hide solution" : "Show solution";
    });
    card.append(sol);
    return card;
  }
  function render() {
    const shown = bank.problems.filter(p => filter.value === "all" || p.topic === filter.value);
    const topicNames = Object.fromEntries(bank.topics.map(t => [t.id, t.name]));
    const fragment = document.createDocumentFragment();
    for (const p of shown) fragment.append(renderProblem(p, topicNames[p.topic]));
    list.replaceChildren(fragment);
    count.textContent = shown.length + (shown.length === 1 ? " problem" : " problems");
    if (!shown.length) list.append(el("p", { class: "muted" }, "No problems for this topic yet."));
  }
  filter.addEventListener("change", () => { if (bank) render(); });
  reset.addEventListener("click", () => { if (bank) { responses.clear(); render(); } });
  fetch("practice/problems.json", { cache: "no-cache" })
    .then(res => { if (!res.ok) throw new Error("Practice questions could not load."); return res.json(); })
    .then(data => {
      if (!Array.isArray(data.topics) || !Array.isArray(data.problems)) throw new Error("Invalid question data.");
      bank = data;
      for (const t of bank.topics) filter.append(el("option", { value: t.id }, t.name));
      render();
    })
    .catch(() => {
      list.replaceChildren(el("p", { class: "notice" }, "The interactive bank could not load. Try refreshing, or use the prior course practice links below."));
      count.textContent = "";
    });
})();
