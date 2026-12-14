
const form = document.getElementById("regForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", e => {
    e.preventDefault();
    msg.className = "";

    const v = id => document.getElementById(id).value.trim();

    const age = () => {
        const d = new Date(v("dob") + "T00:00:00");
        const t = new Date();

        let a = t.getFullYear() - d.getFullYear();

        if (
            t.getMonth() < d.getMonth() ||
            (t.getMonth() === d.getMonth() &&
             t.getDate() < d.getDate())
        ) {
            a--;
        }

        return a;
    };

    let error = "";

    if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v("name"))) {
        error = "Enter a valid name.";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) {
        error = "Enter a valid email.";
    }
    else if (!/^[0-9]{10}$/.test(v("mobile"))) {
        error = "Enter a valid 10-digit mobile number.";
    }
    else if (!v("dob") || age() < 18) {
        error = "You must be at least 18 years old.";
    }
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&]).{8,}$/.test(v("pass"))) {
        error = "Password needs 8+ chars, upper/lowercase, number and symbol.";
    }
    else if (v("pass") !== v("confirm")) {
        error = "Passwords do not match.";
    }
    else if (!document.getElementById("terms").checked) {
        error = "Please accept the terms.";
    }

    if (error) {
        msg.textContent = error;
        return;
    }

    msg.textContent = "Registration successful!";
    msg.className = "success";

    form.reset();
});

document.getElementById("dob").max =
    new Date().toISOString().split("T")[0];
