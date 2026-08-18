function getDetails() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {

        alert("Please enter username and password.");

        return null;
    }

    return {
        username: username,
        password: password
    };
}


/* TELNET */

function sendTelnet() {

    let data = getDetails();

    if (!data) {
        return;
    }

    let packet = document.getElementById("packet");
    let result = document.getElementById("result");
    let status = document.getElementById("status");
    let security = document.getElementById("security");


    /* Restart animation */

    packet.className = "";

    void packet.offsetWidth;

    packet.className = "telnet-packet";


    /* Status */

    status.innerHTML =
        "🔴 Telnet connection — communication is NOT encrypted.";

    status.style.background = "#ffe5e5";


    /* Attacker view */

    result.className = "result telnet-result";

    result.innerHTML = `

        <strong>🔴 TELNET TRAFFIC CAPTURED</strong>

        <br><br>

        👁️ Attacker can potentially read:

        <br><br>

        Username: ${data.username}

        <br>

        Password: ${data.password}

        <br><br>

        ⚠️ Information is shown as plain text.

    `;


    /* Security */

    security.className = "security security-danger";

    security.innerHTML = `

        🔴 HIGH SECURITY RISK

        <br><br>

        Telnet does not encrypt communication.
        Sensitive information can potentially be exposed
        if network traffic is intercepted.

    `;
}


/* SSH */

function sendSSH() {

    let data = getDetails();

    if (!data) {
        return;
    }

    let packet = document.getElementById("packet");
    let result = document.getElementById("result");
    let status = document.getElementById("status");
    let security = document.getElementById("security");


    /* Restart animation */

    packet.className = "";

    void packet.offsetWidth;

    packet.className = "ssh-packet";


    /* Status */

    status.innerHTML =
        "🟢 SSH connection — communication is protected by encryption.";

    status.style.background = "#e5f7e9";


    /* Attacker view */

    result.className = "result ssh-result";

    result.innerHTML = `

        <strong>🟢 SSH TRAFFIC CAPTURED</strong>

        <br><br>

        👀 Attacker sees protected traffic:

        <br><br>

        8F#k29@Lm$7Xq!P2

        <br>

        A9$zL2@Qx#81Kp

        <br><br>

        🔒 Original credentials are not directly visible.

    `;


    /* Security */

    security.className = "security security-safe";

    security.innerHTML = `

        🟢 SECURE REMOTE ACCESS

        <br><br>

        SSH encrypts communication and provides
        authentication and integrity protection.

    `;
}