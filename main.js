import "./style.css";

const form = document.querySelector("form");
const bill = document.querySelector("#basic-bill");
const numOfPeople = document.querySelector("#num-of-people");
const tipPercentage = document.getElementsByName("Percentage");
const custPercentage = document.querySelector("#custom-percentage");
const tipAmount = document.querySelector("#tip-amount");
const total = document.querySelector("#total");
const billErrMsg = document.querySelector("#bill-error-msg");
const peopleErrMsg = document.querySelector("#num-of-people-error-msg");
const resetBtn = document.querySelector("button");
const selectionArr = Array.from(tipPercentage);

function calcResults() {
  const selectedTip = selectionArr.find((e) => e.checked);
  const billValue = +bill.value;
  const numOfPeopleValue = +numOfPeople.value;
  let tipRate;

  if (selectedTip) {
    tipRate = +selectedTip.value / 100;
  } else if (custPercentage.value) {
    tipRate = +custPercentage.value / 100;
  } else {
    tipRate = 0;
  }

  if (
    billValue > 0 &&
    numOfPeopleValue > 0 &&
    Number.isInteger(numOfPeopleValue) &&
    tipRate >= 0
  ) {
    tipAmount.value =
      "$" + ((billValue * tipRate) / numOfPeopleValue).toFixed(2);
    total.value =
      "$" + ((billValue + billValue * tipRate) / numOfPeopleValue).toFixed(2);
  } else {
    tipAmount.value = "$0.00";
    total.value = "$0.00";
  }
}

function errorState(element, errMsg, hasError) {
  element.ariaInvalid = String(hasError);
  if (hasError) {
    errMsg.textContent = "Can't be zero";
  } else {
    errMsg.textContent = "";
  }
}

function resetState() {
  bill.value !== "" ||
  numOfPeople.value !== "" ||
  custPercentage.value !== "" ||
  selectionArr.find((e) => e.checked)
    ? (resetBtn.disabled = false)
    : (resetBtn.disabled = true);
}

form.addEventListener("input", (event) => {
  if (event.target === custPercentage) {
    selectionArr.forEach((e) => (e.checked = false));
  } else if (selectionArr.includes(event.target)) {
    custPercentage.value = "";
  }

  errorState(bill, billErrMsg, +bill.value === 0 && bill.value !== "");
  errorState(
    numOfPeople,
    peopleErrMsg,
    +numOfPeople.value === 0 && numOfPeople.value !== "",
  );

  resetState();

  calcResults();
});

form.addEventListener("reset", () => {
  resetBtn.disabled = true;
  errorState(bill, billErrMsg, false);
  errorState(numOfPeople, peopleErrMsg, false);
});
