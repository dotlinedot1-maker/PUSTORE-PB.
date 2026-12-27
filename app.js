const ideaInput = document.querySelector("#idea");
const buildButton = document.querySelector("#buildButton");
const result = document.querySelector("#result");

document.querySelector("#year").textContent = new Date().getFullYear();

buildButton.addEventListener("click", () => {
  const idea = ideaInput.value.trim();

  if (!idea) {
    result.hidden = false;
    result.textContent = "Please write a short description of your app idea first.";
    ideaInput.focus();
    return;
  }

  result.hidden = false;
  result.innerHTML = "";

  const heading = document.createElement("strong");
  heading.textContent = "Your first app plan";
  const paragraph = document.createElement("p");
  paragraph.textContent = `App idea: ${idea}`;
  const note = document.createElement("p");
  note.textContent = "Next steps: choose the main features, sketch the screens, and build a safe first prototype. This demo does not use AI or publish an app yet.";

  result.append(heading, paragraph, note);
});
