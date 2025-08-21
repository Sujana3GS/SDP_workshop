let isRegistered = false;

        function register() {
            // Registration logic
            let user=document.getElementById("username").value;
            let email=document.getElementById("email").value;
            let password=document.getElementById("password").value;

            if (user.trim()==="" || email.trim()==="" || password.trim()===""){
                alert("Please fill the form before registering.");
                return;
            }
            isRegistered = true;
            alert("Registration successful!");
        }

        function start() {
            if(!isRegistered){
                alert("Please register first.");    
                return;
            }
            // Start button functionality
            alert("Starting the project...");
            window.location.href = "pro.html"; // Redirect to project page
        }