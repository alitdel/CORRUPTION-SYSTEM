const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("token", data.token);
            localStorage.setItem("fullname", data.user.fullname);
            localStorage.setItem("role", data.user.role);

            document.getElementById("message").innerHTML =
                "Login Successful";

            setTimeout(() => {

                if (data.user.role === "admin") {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "dashboard.html";
                }

            }, 1000);

        } else {

            document.getElementById("message").innerHTML =
                data.message;

        }

    } catch (error) {

        document.getElementById("message").innerHTML =
            "Server connection failed.";

    }

});