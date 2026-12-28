export function $(selector) {
    return document.querySelector(selector);
}

export function $all(selector) {
    return [...document.querySelectorAll(selector)];
}

export function showMessage(text, type = "error") {
    let box = $("#message");

    if (!box) {
        box = document.createElement("div");
        box.id = "message";
        document.body.appendChild(box);
    }

    box.className = `message show ${type}`;
    box.textContent = text;
}

export function clearMessage() {
    const box = $("#message");

    if (box) {
        box.className = "message";
        box.textContent = "";
    }
}

export function getErrorMessage(error) {
    if (!error) {
        return "Ein unbekannter Fehler ist aufgetreten.";
    }

    const messages = {
        user_invalid_credentials:
            "E-Mail oder Passwort ist falsch.",

        user_already_exists:
            "Dieses Konto existiert bereits.",

        user_email_already_exists:
            "Diese E-Mail-Adresse wird bereits verwendet.",

        user_password_mismatch:
            "Das aktuelle Passwort ist falsch.",

        user_unauthorized:
            "Du musst dich zuerst anmelden.",

        general_rate_limit_exceeded:
            "Zu viele Versuche. Bitte warte etwas."
    };

    return messages[error.type] ||
        error.message ||
        "Ein unbekannter Fehler ist aufgetreten.";
}

export function redirect(page) {
    window.location.href = page;
}

export function getPage() {
    return window.location.pathname.split("/").pop() || "index.html";
}

export function togglePassword(inputId, checkboxId) {
    const input = document.getElementById(inputId);
    const checkbox = document.getElementById(checkboxId);

    if (!input || !checkbox) {
        return;
    }

    checkbox.addEventListener("change", () => {
        input.type = checkbox.checked ? "text" : "password";
    });
}

export function setLoading(button, loading, text = "Bitte warten...") {
    if (!button) return;

    if (loading) {
        button.dataset.originalText = button.textContent;
        button.disabled = true;
        button.textContent = text;
    } else {
        button.disabled = false;
        button.textContent =
            button.dataset.originalText || "Weiter";
    }
}

export function formatDate(date) {
    if (!date) return "Unbekannt";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return "Unbekannt";
    }

    return parsed.toLocaleString("de-DE");
}

export function confirmAction(message) {
    return window.confirm(message);
}

export function copyText(text) {
    return navigator.clipboard.writeText(text);
}

export function setupPasswordToggles() {
    $all("[data-toggle-password]").forEach(button => {
        button.addEventListener("click", () => {
            const input = document.getElementById(
                button.dataset.togglePassword
            );

            if (!input) return;

            input.type =
                input.type === "password" ? "text" : "password";
        });
    });
}

export function validatePasswords(password, confirmation) {
    if (password !== confirmation) {
        throw new Error("Die Passwörter stimmen nicht überein.");
    }

    if (password.length < 8) {
        throw new Error(
            "Das Passwort muss mindestens 8 Zeichen lang sein."
        );
    }

    return true;
}

// Made with AI. Please visit: licienc.html
