const firstName = document.getElementById("first");
const lastName = document.getElementById("last");
const password = document.getElementById("first-password");
const secPassword = document.getElementById("second-password");
const signInBtn = document.getElementById("sign-in");
const wrong = document.getElementById("wrong");

function signInClicked() {
  if (firstName.value == "" || lastName.value == "") {
    wrong.textContent = "Pleas enter your full name";
    wrong.style.color = "red";
  } else if (password.value !== secPassword.value) {
    password.style.border = "2px solid red";
    secPassword.style.border = "2px solid red";
    wrong.textContent = "Wrong password";
  } else {
    signInBtn.type = "submit";
    wrong.textContent = "Thanks for signing in";
    wrong.style.color = "green";
    password.style.border = "";
    secPassword.style.border = "";
    password.value = "";
    secPassword.value = "";
    firstName.value = "";
    lastName.value = "";
  }
}
