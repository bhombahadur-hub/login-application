
const userInput = document.querySelector("#username");
const userPassword = document.querySelector("#password");
const form = document.querySelector("form");
const button = document.querySelector("button");
const message = document.querySelector("#login-message");



const login = () =>{
    console.log("you clicked on button");
    const username = userInput.value; 
    const password = userPassword.value;
    console.log(username);
    console.log(password);

    if(username==="username_bomby" && password==="password_bomby")
    {
        window.location.href = "dashboard.html"
    }
    else{
        message.innerText = "Invalid Credentials. Try again.";
    }

}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  login();
});