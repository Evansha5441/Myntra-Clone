const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();

    if(name === "" || email === ""){
        alert("Please enter both fields");
        return;
    }

    const user = {
        name,
        email
    };

    localStorage.setItem("user",JSON.stringify(user));
       loginBtn.innerHTML = "logging in ...";
       loginBtn.disabled = true;

       setTimeout(()=>{
          window.location.href="myntra.html";
       },1500);
  

});