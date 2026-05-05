
document.querySelector("form").addEventListener("submit", function(login) {
    login.preventDefault(); 


    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("errormsg");

    // simple validation 
    if(username === "" || password === ""){
        errormsg.textContent = "Please fill all fields!";
        return;
    }
    

    
    if(username === "Admin" && password === "123"){
        errormsg.textContent = "Login successful!";

        window.location.href = "todo.html"; //next page
    } else {
        errormsg.textContent = "Invalid username or password!";
    }
});