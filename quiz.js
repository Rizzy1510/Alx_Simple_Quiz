// Function to check the user's selected answer
function checkAnswer() {
  // Get all radio buttons with name "quiz"
  const choices = document.getElementsByName("quiz");
  let selectedValue = "";

  // Loop through choices to find which one is selected
  for (let i = 0; i < choices.length; i++) {
    if (choices[i].checked) {
      selectedValue = choices[i].value;
      break;
    }
  }

  // Get the feedback paragraph
  const feedback = document.getElementById("feedback");

  // Check if any option was selected
  if (selectedValue === "") {
    feedback.textContent = "⚠️ Please select an answer before submitting!";
    feedback.style.color = "orange";
    return;
  }

  // Check if the selected answer is correct
  if (selectedValue === "4") {
    feedback.textContent = "✅ Correct! Great job!";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "❌ Incorrect. The correct answer is 4.";
    feedback.style.color = "red";
  }
}

// Add an event listener to the submit button
document
  .getElementById("submit-answer")
  .addEventListener("click", checkAnswer);
