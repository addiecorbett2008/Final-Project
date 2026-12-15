const calculateBtn = document.getElementById("calculateBtn");
const repTypeSelect = document.getElementById("repType");
const resultDisplay = document.getElementById("result");
const breakdownContainer = document.getElementById("breakdown");

const exerciseFieldIds = [
  "exerciseOneSets",
  "exerciseOneReps",
  "exerciseTwoSets",
  "exerciseTwoReps",
  "exerciseThreeSets",
  "exerciseThreeReps",
  "exerciseFourSets",
  "exerciseFourReps"
];

function readNonNegativeNumber(id) {
  const inputEl = document.getElementById(id);
  const rawValue = inputEl.value.trim();
  const parsedValue = Number(rawValue);

  if (rawValue === "" || Number.isNaN(parsedValue) || parsedValue < 0) {
    inputEl.classList.add("invalid");
    return null;
  }

  inputEl.classList.remove("invalid");
  return parsedValue;
}

function buildBreakdownList(exerciseItems) {
  const listEl = document.createElement("ul");

  for (const item of exerciseItems) {
    const listItemEl = document.createElement("li");
    listItemEl.textContent = item.name + ": " + item.reps + " reps";
    listEl.appendChild(listItemEl);
  }

  return listEl;
}

function calculateTotalReps() {
  breakdownContainer.textContent = "";

  let hasInvalidInput = false;
  for (const id of exerciseFieldIds) {
    const value = readNonNegativeNumber(id);
    if (value === null) {
      hasInvalidInput = true;
    }
  }

  if (hasInvalidInput) {
    resultDisplay.textContent = "Enter 0 or a positive number in all boxes.";
    return;
  } else {
    const oneSets = readNonNegativeNumber("exerciseOneSets");
    const oneReps = readNonNegativeNumber("exerciseOneReps");
    const twoSets = readNonNegativeNumber("exerciseTwoSets");
    const twoReps = readNonNegativeNumber("exerciseTwoReps");
    const threeSets = readNonNegativeNumber("exerciseThreeSets");
    const threeReps = readNonNegativeNumber("exerciseThreeReps");
    const fourSets = readNonNegativeNumber("exerciseFourSets");
    const fourReps = readNonNegativeNumber("exerciseFourReps");

    const one = oneSets * oneReps;
    const two = twoSets * twoReps;
    const three = threeSets * threeReps;
    const four = fourSets * fourReps;

    let totalReps = one + two + three + four;
    let multiplier = 1;

    if (repTypeSelect.value === "double") {
      multiplier = 2;
      totalReps = totalReps * multiplier;
    }

    const exerciseItems = [
      { name: "Exercise 1", reps: one * multiplier },
      { name: "Exercise 2", reps: two * multiplier },
      { name: "Exercise 3", reps: three * multiplier },
      { name: "Exercise 4", reps: four * multiplier }
    ];

    resultDisplay.textContent = "Total Reps: " + totalReps;
    const breakdownList = buildBreakdownList(exerciseItems);
    breakdownContainer.appendChild(breakdownList);
  }
}

calculateBtn.addEventListener("click", calculateTotalReps);