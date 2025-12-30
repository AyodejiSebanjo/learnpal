const registrationTitle = document.getElementById("registration-title");

const registrationSubtitle = document.getElementById("registration-subtitle");

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const submitBtn = document.getElementById("submitBtn");

const signinTab = document.getElementById("signIn");
const signupTab = document.getElementById("signUp");

const parentTab = document.getElementById("parent-tab");
const schoolTab = document.getElementById("school-tab");
const formError = document.getElementById("formError");
const authForm = document.getElementById('authForm');

const nameLabel = document.getElementById("nameLabel");
const nameInput = document.getElementById("parent-name");

const nameGroup = document.getElementById("name-group");
const phoneGroup = document.getElementById("phoneGroup");

const accountTypeWrapper = document.querySelector(".account-type-wrapper");

let isSignup = true;



// SIGN UP TAB CLICK EVENT

signupTab.addEventListener("click", () => {
  isSignup = true;

  signupTab.classList.add("active");
  signinTab.classList.remove("active");

  accountTypeWrapper.classList.remove("hidden");

  registrationTitle.textContent = "Create Account";
  registrationSubtitle.textContent = "Choose your account type to get started";


  // Reset to Parent by default
  parentTab.classList.add("active");
  schoolTab.classList.remove("active");

  submitBtn.textContent = "Create Parent Account";
  nameLabel.textContent = "Full name";
  nameInput.placeholder = "Enter full name";
  submitBtn.textContent = "Create Parent Account";
});

// SIGN IN TAB CLICK EVENT

signinTab.addEventListener("click", function () {
  isSignup = false;

  signinTab.classList.add("active");
  signupTab.classList.remove("active");

  accountTypeWrapper.classList.add("hidden");

  registrationTitle.textContent = "Welcome Back";
  registrationSubtitle.textContent = "Sign In to Your Account";
 nameLabel.classList.add("hidden");
 nameInput.classList.add("hidden");
 phoneGroup.classList.add("hidden");
  
  submitBtn.textContent = "Sign in";
});

// ACCOUNT TYPE SWITCHING
parentTab.addEventListener("click", () => {
  parentTab.classList.add("active");
  schoolTab.classList.remove("active");
  submitBtn.textContent = "Create Parent Account";

  nameLabel.textContent = "Full Name";
  nameInput.placeholder = "Enter full name";
});

schoolTab.addEventListener("click", () => {
  parentTab.classList.remove("active");
  schoolTab.classList.add("active");
  submitBtn.textContent = "Register School Account";

  nameLabel.textContent = "School Name";
  nameInput.placeholder = "Enter School Name";
});

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validateForm();

});

function validateForm() {
  //  const email =  emailInput.value.trim();
  //  const password = passwordInput.value.trim();


// Empty check
  formError.textContent = "";

  if (!emailInput.value || !passwordInput.value) {
    formError.textContent = "Email and password are required";
    return;
  }

   if (isSignup && !nameInput.value) {
    formError.textContent = "Name is required";
    return;
  }

  if (passwordInput.value.length < 6) {
    formError.textContent = "Password must be at least 6 characters";
    return;
  }


  submitAuthForm();
}




// FAQ 

document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;

      if (answer.style.display === "block") {
        answer.style.display = "none";
      } else {
        answer.style.display = "block";
      }
    });
  });
});




// a function to calculate the total price of items

// function totalPriceOfAnyTwoItems(price1, price2){
//     let sumOfPrice = price1 + price2
//     console.log(sumOfPrice);
    
// }

// totalPriceOfAnyTwoItems(200, 300);
// totalPriceOfAnyTwoItems(4500, 900)


// function greetUsers(firstName){
//   let message = `Hi ${firstName}, welcome back!`;
//  return message;
// }

// console.log(greetUsers("Jacob"));

