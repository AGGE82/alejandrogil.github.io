const button = document.getElementById("sendEmail");

function sendEmail() {
    let parms = {
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,
        subject : document.getElementById("subject").value,
        message : document.getElementById("message").value,
    }
    if(name == "" || email =="") return;
    emailjs.send("service_s8kl2k9", "template_wa9shkb", parms).then(alert("Email Sent!!"))
}