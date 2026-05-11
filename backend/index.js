import "./database.js";
import app from "./app.js";

async function main() {
    app.listen(4000)
    console.log("Server is running on port 400");
}

main();