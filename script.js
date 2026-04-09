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

function renderCalendar() {
  const container = document.querySelector(".container");

  // run daysinmonth function which will give me how many days there are
  // that will give me for example i=31, run for loop 31 times and populate it that much
  // so first lets populate it all with 31 dates and after ill figure out how many will be empty cells at start

  for (let i = 0; i < 2; i++) {
    let div = document.createElement("div");
    div.textContent = "empty";
    container.append(div);
  }
}

console.log(daysInMonth(2, 2026));
console.log(startingWeekDay(4, 2026));

if (typeof document !== "undefined") {
  renderCalendar();
}