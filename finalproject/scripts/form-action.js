const applicationInformation = document.querySelector(
    "#application-information"
);

const submittedData = new URLSearchParams(window.location.search);

const fields = [
    { name: "name", label: "Full Name" },
    { name: "email", label: "Email Address" },
    { name: "interest", label: "Learning Interest" },
    { name: "level", label: "Experience Level" },
    { name: "goal", label: "Learning Goal" }
];

applicationInformation.innerHTML = "";

const hasSubmission = fields.some((field) =>
    submittedData.has(field.name)
);

if (hasSubmission) {
    fields.forEach((field) => {
        const value = submittedData.get(field.name);

        if (value) {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = `${field.label}: `;
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(value));

            applicationInformation.appendChild(paragraph);
        }
    });
} else {
    applicationInformation.textContent =
        "No application information was submitted. Please visit the Learning Centre to complete the form.";
}