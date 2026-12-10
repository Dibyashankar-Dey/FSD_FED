function validation(){
    //Get input values
    let username = document.getElementById("username").value;
    let passward = document.getElementById("passward").value;
    let email = document.getElementById("email").value;

    //Reset previous message
    documennt.getElementById("userError").innerHTML = "";
    documennt.getElementById("passError").innerHTML = "";
    documennt.getElementById("emailError").innerHTML = "";
    documennt.getElementById("result").innerHTML = "";

    let valid = true;

    //username validation
    let userPattern = /^[A-ZA-z][A-Za-z0-9_.]{7,}$/;

    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML = "Username must start with alphabet and have minimum one uppercase";
        
    }
}