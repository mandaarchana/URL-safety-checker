function checkURL() {

    const url = document.getElementById("urlInput").value;
    const result = document.getElementById("result");

    const suspiciousKeywords = [
        "login",
        "verify",
        "secure",
        "bank",
        "update",
        "free",
        "gift",
        "win",
        "bonus"
    ];

    let score = 100;
    let warnings = [];

    try {

        const parsedURL = new URL(url);

        // HTTPS Check
        if (parsedURL.protocol !== "https:") {
            score -= 30;
            warnings.push("❌ HTTPS not found");
        } else {
            warnings.push("✅ HTTPS enabled");
        }

        // Suspicious Keyword Check
        suspiciousKeywords.forEach(word => {
            if (url.toLowerCase().includes(word)) {
                score -= 10;
                warnings.push(`⚠ Suspicious keyword detected: ${word}`);
            }
        });

        let status = "";

        if (score >= 80) {
            status = "✅ SAFE URL";
            result.style.background = "#d4edda";
        }
        else if (score >= 50) {
            status = "⚠ MODERATELY SAFE";
            result.style.background = "#fff3cd";
        }
        else {
            status = "🚨 SUSPICIOUS URL";
            result.style.background = "#f8d7da";
        }

        result.innerHTML = `
            <h3>${status}</h3>
            <p><strong>Security Score:</strong> ${score}/100</p>
            <br>
            <strong>Analysis Report:</strong>
            <ul>
                ${warnings.map(item => `<li>${item}</li>`).join("")}
            </ul>
        `;

    }
    catch(error){

        result.style.background="#f8d7da";

        result.innerHTML=`
            <h3>❌ Invalid URL Format</h3>
            <p>Please enter a valid URL.</p>
        `;
    }
}