function validatePassword(password) {

    const lengthValid =
        password.length >= 9 &&
        password.length <= 14;

    const uppercaseValid =
        /[A-Z]/.test(password);

    const specialValid =
        /[^A-Za-z0-9]/.test(password);

    return (
        lengthValid &&
        uppercaseValid &&
        specialValid
    );
}

function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";
        button.textContent = "🙈";

    } else {

        input.type = "password";
        button.textContent = "👁️";

    }

}


const signupForm =
    document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const name =
                document.getElementById("signupName").value.trim();

            const email =
                document.getElementById("signupEmail").value.trim();

            const password =
                document.getElementById("signupPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            const nameError =
                document.getElementById("nameError");

            const emailError =
                document.getElementById("emailError");

            const passwordError =
                document.getElementById("passwordError");

            const confirmPasswordError =
                document.getElementById("confirmPasswordError");

            const message =
                document.getElementById("signupMessage");


            nameError.textContent = "";
            emailError.textContent = "";
            passwordError.textContent = "";
            confirmPasswordError.textContent = "";
            message.textContent = "";


            if (name.length < 3) {

                nameError.textContent =
                    "Please enter a valid name.";

                return;
            }


            if (!validateEmail(email)) {

                emailError.textContent =
                    "Please enter a valid email.";

                return;
            }


            if (!validatePassword(password)) {

                passwordError.textContent =
                    "Password must be 9-14 characters, contain one uppercase letter and one special character.";

                return;
            }


            if (password !== confirmPassword) {

                confirmPasswordError.textContent =
                    "Passwords do not match.";

                return;
            }


            let users =
                JSON.parse(
                    localStorage.getItem("users")
                ) || [];

            const existingUser =
                users.find(
                    user =>
                        user.email.toLowerCase() ===
                        email.toLowerCase()
                );


            if (existingUser) {

                emailError.textContent =
                    "An account with this email already exists.";

                return;
            }


            const newUser = {

                name: name,
                email: email,
                password: password,
                isNewUser: true

            };

            users.push(newUser);

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );


            message.textContent =
                "Account created successfully! Redirecting...";


            message.className =
                "form-message success";


            setTimeout(function () {

                window.location.href = "index.html";

            }, 1500);

        }
    );

}


const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document.getElementById("loginEmail").value.trim();

            const password =
                document.getElementById("loginPassword").value;


            const emailError =
                document.getElementById("loginEmailError");

            const passwordError =
                document.getElementById("loginPasswordError");

            const message =
                document.getElementById("loginMessage");


            emailError.textContent = "";
            passwordError.textContent = "";
            message.textContent = "";


            if (!validateEmail(email)) {

                emailError.textContent =
                    "Please enter a valid email.";

                return;

            }

            if (!validatePassword(password)) {

                passwordError.textContent =
                    "Invalid password format.";

                return;

            }

            const users =
                JSON.parse(
                    localStorage.getItem("users")
                ) || [];

            const user =
                users.find(
                    user =>
                        user.email.toLowerCase() ===
                            email.toLowerCase()
                        &&
                        user.password === password
                );


            if (!user) {

                message.textContent =
                    "Invalid email or password.";

                message.className =
                    "form-message error";

                return;

            }


            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(user)
            );


            message.textContent =
                "Login successful! Redirecting...";

            message.className =
                "form-message success";


            setTimeout(function () {

                window.location.href = "home.html";

            }, 800);

        }
    );

}