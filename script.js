
const spamWords = [
    "win",
    "winner",
    "free",
    "prize",
    "lottery",
    "claim now",
    "click here",
    "urgent",
    "cash prize",
    "gift card",
    "verify your account",
    "password",
    "limited offer",
    "act now",
    "earn money",
    "account suspended",
    "congratulations"
];

function detectSpam(subject, sender, email) {

    let score = 0;
    let reasons = [];

    const text = (subject + " " + email).toLowerCase();

    // Check suspicious words
    spamWords.forEach(word => {
        if (text.includes(word)) {
            score += 10;
            reasons.push(
                "Suspicious keyword found: " + word
            );
        }
    });

    // Check number of links
    const links = text.match(/https?:\/\/|www\./g) || [];

    if (links.length > 0) {
        score += Math.min(20, links.length * 10);
        reasons.push("Email contains web links.");
    }

    // Check suspicious sender format
    if (sender.trim() !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender.trim())) {
        score += 20;
        reasons.push("Sender email format looks unusual.");
    }

    // Check excessive capital letters
    if (/[A-Z]{5,}/.test(subject + " " + email)) {
        score += 10;
        reasons.push("Excessive capital letters detected.");
    }

    // Check excessive exclamation marks
    if ((text.match(/!/g) || []).length >= 3) {
        score += 10;
        reasons.push("Too many exclamation marks.");
    }

    score = Math.min(score, 100);

    const isSpam = score >= 30;

    if (reasons.length === 0) {
        reasons.push("No suspicious patterns detected.");
    }

    return {
        isSpam,
        score,
        reasons
    };
}

// Analyze button
document.getElementById("analyzeBtn")
.addEventListener("click", function() {

    const subject =
        document.getElementById("subject").value;

    const sender =
        document.getElementById("sender").value;

    const email =
        document.getElementById("email").value;

    const error =
        document.getElementById("error");

    const result =
        document.getElementById("result");

    if (!subject.trim() && !email.trim()) {
        error.hidden = false;
        result.hidden = true;
        return;
    }

    error.hidden = true;

    const output = detectSpam(subject, sender, email);

    result.hidden = false;

    document.getElementById("resultTitle").textContent =
        output.isSpam
        ? "⚠ SPAM EMAIL DETECTED"
        : "✓ EMAIL APPEARS LEGITIMATE";

    document.getElementById("score").textContent =
        output.score + "%";

    document.getElementById("progressBar").style.width =
        output.score + "%";

    document.getElementById("message").textContent =
        output.isSpam
        ? "This email contains suspicious patterns. Be careful before clicking links or replying."
        : "No strong spam patterns were found. This does not guarantee that the email is safe.";

    const list = document.getElementById("reasons");

    list.innerHTML = "";

    output.reasons.forEach(reason => {
        const li = document.createElement("li");
        li.textContent = reason;
        list.appendChild(li);
    });

});

// Sample email
document.getElementById("sampleBtn")
.addEventListener("click", function() {

    document.getElementById("subject").value =
        "URGENT! Congratulations You Won a FREE Prize!!!";

    document.getElementById("sender").value =
        "winner@example.com";

    document.getElementById("email").value =
        "Congratulations! You have won a cash prize. " +
        "Click here to claim now: https://example.com/prize " +
        "Limited offer. Act now!";

    document.getElementById("analyzeBtn").click();
});

// Clear button
document.getElementById("clearBtn")
.addEventListener("click", function() {

    document.getElementById("subject").value = "";
    document.getElementById("sender").value = "";
    document.getElementById("email").value = "";

    document.getElementById("result").hidden = true;
    document.getElementById("error").hidden = true;

});
