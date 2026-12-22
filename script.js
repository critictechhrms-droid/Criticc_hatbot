const steps = {
  start: { text: "Hi! How can I help?", options: { "Services": "services", "Start a project": "need" } },
  services: { text: "We build AI, websites, stores and apps.", options: { "Back": "start" } },
  need: { text: "What do you need?", options: { "Website": "done", "Mobile app": "done" } },
  done: { text: "Thanks! That's your first flow.", options: { "Start over": "start" } }
};

function add(text, who) {
  const p = document.createElement("p");
  p.textContent = text;
  p.className = who || "";
  document.getElementById("log").append(p);
}

function show(name) {
  const box = document.getElementById("options");
  box.replaceChildren();
  add(steps[name].text);
  for (const [label, next] of Object.entries(steps[name].options)) {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => { add(label, "me"); show(next); };
    box.append(button);
  }
}

show("start");
