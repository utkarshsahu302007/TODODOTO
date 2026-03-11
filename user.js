let form = document.querySelector("#myFrom");
let inputs = document.querySelectorAll("input");
let btn = document.querySelector("#myBtn");

form.addEventListener("submit", function(e){
    e.preventDefault();
});

btn.addEventListener("click", function(e){

    e.preventDefault();

    document.querySelectorAll("p").forEach(el => el.remove());
    document.querySelectorAll("ol").forEach(el => el.remove());

    let mailmatch = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    let namematch = /^[a-zA-Z0-9]{6,16}$/;
    let passwordmatch = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let valid = true;


    if(!mailmatch.test(inputs[2].value)){
        let msg = document.createElement("p");
        msg.textContent = "Invalid Email";
        msg.style.color = "red";
        inputs[2].after(msg);
        valid = false;
    } else {
        let msg = document.createElement("p");
        msg.textContent = "Valid Email ✔";
        msg.style.color = "green";
        inputs[2].after(msg);
    }

    if(!namematch.test(inputs[1].value)){
        let msg = document.createElement("p");
        msg.textContent = "Username must be 6-16 letters or numbers";
        msg.style.color = "red";
        inputs[1].after(msg);
        
        valid = false;
    } else {
        let msg = document.createElement("p");
        msg.textContent = "Username OK ✔";
        msg.style.color = "green";
        inputs[1].after(msg);
    }

    if(!passwordmatch.test(inputs[4].value)){

        let msg = document.createElement("p");
        msg.textContent = "Password does not meet requirements";
        msg.style.color = "red";

        let list = document.createElement("ol");

        list.innerHTML += "<li>At least one lowercase letter</li>";
        list.innerHTML += "<li>At least one uppercase letter</li>";
        list.innerHTML += "<li>At least one number</li>";
        list.innerHTML += "<li>At least one special character</li>";
        list.innerHTML += "<li>Minimum 8 characters</li>";

        inputs[4].after(msg);
        msg.after(list);

        valid = false;

    } else {

        let msg = document.createElement("p");
        msg.textContent = "Strong Password ✔";
        msg.style.color = "green";

        inputs[4].after(msg);
    }


    if(inputs[4].value !== inputs[5].value){

        let msg = document.createElement("p");
        msg.textContent = "Passwords do not match";
        msg.style.color = "red";

        inputs[5].after(msg);

        valid = false;

    } else {

        let msg = document.createElement("p");
        msg.textContent = "Passwords match ✔";
        msg.style.color = "green";

        inputs[5].after(msg);
    }


    if(valid){

        let data = {
            name: inputs[0].value,
            username: inputs[1].value,
            email: inputs[2].value,
            number: inputs[3].value,
            password: inputs[4].value
        };

        localStorage.setItem("user", JSON.stringify(data));

        alert("Account Created Successfully!");
    }

});