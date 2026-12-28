import {
    Client,
    Account,
    ID,
    OAuthProvider
} from "https://cdn.jsdelivr.net/npm/appwrite@29.0.0/+esm";

const config = window.APP_CONFIG || {};

if (!config.endpoint || !config.projectId) {
    console.error(
        "Appwrite-Konfiguration fehlt. Prüfe config.js."
    );
}

export const client = new Client()
    .setEndpoint(config.endpoint || "https://cloud.appwrite.io/v1")
    .setProject(config.projectId || "missing-project-id");

export const account = new Account(client);

export { ID, OAuthProvider };

export async function register(name, email, password) {
    return account.create({
        userId: ID.unique(),
        name,
        email,
        password
    });
}

export async function login(email, password) {
    return account.createEmailPasswordSession({
        email,
        password
    });
}

export async function logout() {
    await account.deleteSession({
        sessionId: "current"
    });

    window.location.href = "login.html";
}

export async function logoutAll() {
    await account.deleteSessions();

    window.location.href = "login.html";
}

export async function getUser() {
    try {
        return await account.get();
    } catch {
        return null;
    }
}

export async function requireLogin() {
    const user = await getUser();

    if (!user) {
        window.location.href = "login.html";
        return null;
    }

    return user;
}

export async function requireGuest() {
    const user = await getUser();

    if (user) {
        window.location.href = "home.html";
        return false;
    }

    return true;
}

export async function loginWithProvider(provider) {
    const providers = {
        google: OAuthProvider.Google,
        github: OAuthProvider.Github,
        discord: OAuthProvider.Discord,
        spotify: OAuthProvider.Spotify
    };

    if (!providers[provider]) {
        throw new Error("Unbekannter Anbieter.");
    }

    const success = new URL("home.html", location.href).href;
    const failure = new URL("login.html", location.href).href;

    return account.createOAuth2Session({
        provider: providers[provider],
        success,
        failure
    });
}

export async function sendVerification() {
    const url = new URL("verifyed_email.html", location.href).href;

    return account.createEmailVerification({
        url
    });
}

export async function completeVerification(userId, secret) {
    return account.updateEmailVerification({
        userId,
        secret
    });
}

export async function forgotPassword(email) {
    const url = new URL("forgot.html", location.href).href;

    return account.createRecovery({
        email,
        url
    });
}

export async function resetPassword(userId, secret, password) {
    return account.updateRecovery({
        userId,
        secret,
        password
    });
}

export async function changeName(name) {
    return account.updateName({
        name
    });
}

export async function changeEmail(email, password) {
    return account.updateEmail({
        email,
        password
    });
}

export async function changePassword(newPassword, oldPassword) {
    return account.updatePassword({
        password: newPassword,
        oldPassword
    });
}

export async function getSessions() {
    return account.listSessions();
}

export async function deleteSession(sessionId) {
    return account.deleteSession({
        sessionId
    });
}

export async function getMfaFactors() {
    return account.listMfaFactors();
}

export async function enableMfa() {
    return account.updateMFA({
        mfa: true
    });
}

export async function disableMfa() {
    return account.updateMFA({
        mfa: false
    });
}

/*
 * Zentrale Sicherheitsbestätigung.
 *
 * Diese Funktion leitet zur Bestätigungsseite weiter.
 * Eine echte, zeitlich begrenzte Sicherheitsfreigabe
 * muss zusätzlich serverseitig geprüft werden.
 */

export function requireAuth(action, returnPage = "security.html") {
    const allowedActions = [
        "2fa",
        "password_change",
        "email_change",
        "delete_account",
        "sessions",
        "passkey"
    ];

    if (!allowedActions.includes(action)) {
        throw new Error("Unbekannte Sicherheitsaktion.");
    }

    const params = new URLSearchParams({
        action,
        return: returnPage
    });

    window.location.href =
        `other_auth.html?${params.toString()}`;
}

// Made with AI. Please visit: licienc.html
