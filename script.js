const users = [
    { username: "john_doe", password: "password123" },
    { username: "admin",    password: "1234" },
    { username: "alice",    password: "secret_code" }
];

function validate_user(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const validUser = users.find(user => 
        user.username === username && user.password === password
    );

    if (validUser)
        generate_captcha();
    else
        alert("Invalid Username or Password.");
}

function generate_captcha() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    captchaAnswer = num1 + num2;

    const form = document.querySelector("form");

    form.innerHTML = `
        <h2>Enter Captcha</h2>
        <p style="text-align:center; font-size: 1.2rem;">Solve: <b>${num1} + ${num2} = ?</b></p>
        <input type="number" id="captcha_input" placeholder="Enter answer" required>
        <input type="submit" value="Verify">
    `;
    
    form.setAttribute("onsubmit", "validate_captcha(event)");
}

function validate_captcha(event) {
    event.preventDefault();
    
    const userAnswer = parseInt(document.getElementById("captcha_input").value);

    if (userAnswer === captchaAnswer)
        generate_slider();
    else {
        alert("Incorrect Answer. Please try again.");
        generate_captcha();
    }
}

function generate_slider() {
    const form = document.querySelector("form");

    form.innerHTML = `
        <h2>Final Step</h2>
        <p style="text-align:center;">Drag the slider to the end to log in.</p>
        
        <input type="range" id="unlock_slider" min="0" max="100" value="0" oninput="validate_slider()">
        
        <p id="slider_val" style="text-align:center; font-size:0.9rem; color:#888;">0%</p>

        <input type="submit" id="unlock_btn" value="Login" disabled>
    `;
    
    form.setAttribute("onsubmit", "redirect_to_dashboard(event)");
}

function validate_slider() {
    const slider = document.getElementById("unlock_slider");
    const slider_val = document.getElementById("slider_val");
    const btn = document.getElementById("unlock_btn");

    slider_val.textContent = slider.value + "%";

    if (slider.value === "100") {
        btn.disabled = false;
        btn.style.backgroundColor = "#27ae60";
        btn.value = "Login";
        slider_val.innerHTML = "<span style='color:#27ae60'>Unlocked!</span>";
    } else {
        btn.disabled = true;
        btn.style.backgroundColor = "#666";
        btn.value = "Login";
    }
}

function redirect_to_dashboard(event) {
    event.preventDefault();
    
    const form = document.querySelector("form");

    form.innerHTML = `
        <h2 class="success-msg">Logged in Successfully! </h2>
        <p style="text-align:center;">Redirecting to Dashboard...</p>
    `;
}