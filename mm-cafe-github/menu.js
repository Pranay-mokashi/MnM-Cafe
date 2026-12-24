// ===============================
// MENU SEARCH AND FILTER
// ===============================

const q = document.getElementById("q");

const btns = [
    ...document.querySelectorAll("[data-f]")
];

let f = "";

// ===============================
// SEARCH AND FILTER FUNCTION
// ===============================

function run() {

    const s = q.value.trim().toLowerCase();

    let n = 0;

    document.querySelectorAll(".cat").forEach(c => {

        const heading = c.querySelector("h2");

        const title = heading
            ? heading.textContent.toLowerCase()
            : "";

        let k = 0;

        c.querySelectorAll("li").forEach(li => {

            const keywords = (li.dataset.k || "")
                .toLowerCase()
                .split(/\s+/);

            const matchesFilter =
                !f || keywords.includes(f);

            const matchesSearch =
                li.textContent.toLowerCase().includes(s) ||
                title.includes(s);

            const visible =
                matchesFilter && matchesSearch;

            li.hidden = !visible;

            if (visible) {
                k++;
            }

        });

        // Hide category if no matching items
        c.hidden = k === 0;

        n += k;

    });

    // Show message when no items match
    const none = document.getElementById("none");

    if (none) {
        none.hidden = n > 0;
    }

}

// ===============================
// SEARCH INPUT
// ===============================

if (q) {
    q.addEventListener("input", run);
}

// ===============================
// FILTER BUTTONS
// ===============================

btns.forEach(b => {

    b.addEventListener("click", () => {

        f = b.dataset.f;

        // Update selected button
        btns.forEach(x => {

            x.setAttribute(
                "aria-pressed",
                x === b ? "true" : "false"
            );

        });

        // Apply selected filter
        run();

    });

});

// ===============================
// INITIAL DISPLAY
// ===============================

run();
