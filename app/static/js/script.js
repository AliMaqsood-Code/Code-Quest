document.addEventListener("DOMContentLoaded", function () {

    // Theme management (the saved theme is applied in <head> to avoid a flash)
    const themeButton = document.getElementById("theme");
    const html = document.documentElement;

    function updateThemeIcon() {
        if (themeButton) {
            themeButton.textContent =
                html.getAttribute("data-bs-theme") === "dark" ? "☀" : "☾";
        }
    }

    updateThemeIcon();

    if (themeButton) {
        themeButton.addEventListener("click", function () {

            const currentTheme = html.getAttribute("data-bs-theme");

            const newTheme = currentTheme === "dark" ? "light" : "dark";

            html.setAttribute("data-bs-theme", newTheme);

            localStorage.setItem("cq-theme", newTheme);

            updateThemeIcon();
        });
    }


    // Mobile sidebar
    const menuButton = document.getElementById("menu");
    const sidebar = document.getElementById("side");

    if (menuButton && sidebar) {

        menuButton.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

        document.addEventListener("click", function (event) {

            if (
                !sidebar.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                sidebar.classList.remove("open");
            }

        });

    }


    // Active sidebar link: highlight only the most specific match
    // (so /problems/manage lights up "Manage problems", not "Problems" too)
    const currentPath = window.location.pathname;

    let bestLink = null;
    let bestLength = -1;

    document.querySelectorAll("#links a").forEach(function (link) {

        const linkPath = new URL(link.href).pathname;

        // "/" and "/dashboard" must match exactly; other sections match by prefix
        const exactOnly = linkPath === "/" || linkPath === "/dashboard";

        const isActive = exactOnly
            ? linkPath === currentPath
            : currentPath.startsWith(linkPath);

        if (isActive && linkPath.length > bestLength) {
            bestLink = link;
            bestLength = linkPath.length;
        }

    });

    if (bestLink) {
        bestLink.classList.add("active");
    }


    // Auto-dismiss success / info flash messages after 5 seconds
    document
        .querySelectorAll(".flash-messages .alert-success, .flash-messages .alert-info")
        .forEach(function (alertEl) {
            setTimeout(function () {
                bootstrap.Alert.getOrCreateInstance(alertEl).close();
            }, 5000);
        });

});