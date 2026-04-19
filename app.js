let passwordInput = document.querySelector(".password-input");
let msgPara = document.querySelector(".msg-para");
let strengthFill = document.querySelector(".strength-fill");

let passwordVal;
let numCount;
let specialCharCount;

passwordInput.addEventListener("input", () => {
    numCount = 0;
    specialCharCount = 0;
    passwordVal = passwordInput.value;

    for (let val of passwordVal) {
    // numeric check
    if (!isNaN(val) && val !== " ") {
      numCount++;
    }

    // special char check
    if (["@","$","&","-","_"].includes(val)) {
      specialCharCount++;
    }
  }

    if(passwordVal.length < 8) {
        strengthFill.style.width = "33%";
        strengthFill.style.backgroundColor = "red";
        msgPara.innerText = "Weak Password";
    }

    else if(numCount > 0 && specialCharCount > 0) {
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "green";
        msgPara.innerText = "Strong Password";
    }

    else if(numCount > 0 || specialCharCount > 0) {
        strengthFill.style.width = "66%";
        strengthFill.style.backgroundColor = "orange";
        msgPara.innerText = "Medium Password";
    }

    if (passwordVal === "") {
    strengthFill.style.width = "0%";
    msgPara.innerText = "";
    }
    
  
});


