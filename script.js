let today = new Date();

let currentYear = today.getFullYear();
let currentMonth = today.getMonth() + 1;
let dropDown = document.querySelector("#dropdown");
let savedHabits = JSON.parse(localStorage.getItem("habitData")) || {};

let monthArray = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function daysInMonth(month, year) {
  // input month
  // input year
  // return how many days are in it

  return new Date(year, month, 0).getDate();

  // 0 reverts to previous month(since 0-january,
  // 1 will revert to 0 and thus show correctly  31 days for january!)
}

function startingWeekDay(month, year) {
  let dayArr = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let idx = new Date(year, month - 1, 1).getDay();
  let day = dayArr[idx];

  if (day == "Sunday") {
    return 6;
  } else if (day == "Monday") {
    return 0;
  } else if (day == "Tuesday") {
    return 1;
  } else if (day == "Wednesday") {
    return 2;
  } else if (day == "Thursday") {
    return 3;
  } else if (day == "Friday") {
    return 4;
  } else {
    return 5;
  }
}

function renderCalendar(month, year) {
  let container = document.querySelector(".days");
  let paddedMonth = month.toString().padStart(2, "0");
  container.innerHTML = "";

  document.querySelector(".month-title").textContent =
    `${monthArray[month - 1]} ${year}`;

  let days = daysInMonth(month, year);
  let leadingBlanks = startingWeekDay(month, year);

  let currentHabit = dropDown.value;

  if (!savedHabits[currentHabit]) {
    savedHabits[currentHabit] = {};
  }

  // run daysinmonth function which will give me how many days there are
  // that will give me for example i=31, run for loop 31 times and populate it that much
  // so first lets populate it all with 31 dates and after ill figure out how many will be empty cells at start

  for (let i = 0; i < leadingBlanks; i++) {
    let div = document.createElement("div");
    container.append(div);
  }

  for (let i = 1; i <= days; i++) {
    let paddedDay = i.toString().padStart(2, "0");
    let div = document.createElement("div");
    div.dataset.date = `${year}-${paddedMonth}-${paddedDay}`;
    let date = div.dataset.date;
    let status = savedHabits[currentHabit][date];

    if (status == "done") {
      div.classList.add("done");
    } else if (status == "missed") {
      div.classList.add("missed");
    }
    div.classList.add("day-cell");
    div.textContent = i;
    container.append(div);
  }
}

let container = document.querySelector(".container");

container.addEventListener("click", function (event) {
  if (!event.target.classList.contains("day-cell")) {
    return;
  }

  if (event.target.classList.contains("done")) {
    event.target.classList.remove("done");
    event.target.classList.add("missed");
  } else if (event.target.classList.contains("missed")) {
    event.target.classList.remove("missed");
  } else {
    event.target.classList.add("done");
  }

  let date = event.target.dataset.date;

  let currentHabit = dropDown.value;

  if (!savedHabits[currentHabit]) {
    savedHabits[currentHabit] = {};
  }

  if (event.target.classList.contains("done")) {
    savedHabits[currentHabit][date] = "done";
  } else if (event.target.classList.contains("missed")) {
    savedHabits[currentHabit][date] = "missed";
  } else {
    delete savedHabits[currentHabit][date];
  }
  localStorage.setItem("habitData", JSON.stringify(savedHabits));
});

const nextButton = document.querySelector(".next-month");
const prevButton = document.querySelector(".prev-month");

nextButton.addEventListener("click", function () {
  currentMonth++;
  if (currentMonth > 12) {
    currentYear += 1;
    currentMonth = 1;
  }
  renderCalendar(currentMonth, currentYear);
});

prevButton.addEventListener("click", function () {
  currentMonth--;
  if (currentMonth == 0) {
    currentYear -= 1;
    currentMonth = 12;
  }
  renderCalendar(currentMonth, currentYear);
});

dropDown.addEventListener("change", function () {
  renderCalendar(currentMonth, currentYear);
});

if (typeof document !== "undefined") {
  renderCalendar(currentMonth, currentYear);
}
