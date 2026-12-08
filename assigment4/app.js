const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

// כל כתובת מפנה לקובץ המתאים ומגדירה את סוג התוכן שלו.
const routes = new Map([
    ["/", ["templates/page.html", "text/html; charset=utf-8"]],
    ["/about", ["templates/about.html", "text/html; charset=utf-8"]],
    ["/contact", ["templates/contact.html", "text/html; charset=utf-8"]],
    ["/style.css", ["style.css", "text/css; charset=utf-8"]],
    ["/images/ex1.jpg", ["ex1.jpg", "image/jpeg"]]
]);

const server = http.createServer((request, response) => {
    const pathname = new URL(request.url, "http://localhost").pathname;
    const route = routes.get(pathname);

    if (!route) {
        response.writeHead(404, {
            "Content-Type": "text/plain; charset=utf-8"
        });
        response.end("הדף המבוקש לא נמצא.");
        return;
    }

    const [relativePath, contentType] = route;
    const fullPath = path.join(__dirname, relativePath);

    // השרת קורא את הקובץ ושולח אותו לדפדפן.
    fs.readFile(fullPath, (error, content) => {
        if (error) {
            const fileIsMissing = error.code === "ENOENT";
            const status = fileIsMissing ? 404 : 500;
            const message = fileIsMissing
                ? "הקובץ המבוקש לא נמצא."
                : "אירעה שגיאה בקריאת הקובץ.";

            response.writeHead(status, {
                "Content-Type": "text/plain; charset=utf-8"
            });
            response.end(message);
            return;
        }

        response.writeHead(200, { "Content-Type": contentType });
        response.end(content);
    });
});

server.listen(3000, () => {
    console.log("השרת פועל בכתובת http://localhost:3000");
});