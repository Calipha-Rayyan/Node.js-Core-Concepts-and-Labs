import EventEmitter from "events";
import fs from "fs";

const eventEmitter = new EventEmitter();


const filePath = "./eventData.json";


// ---------- LOAD PREVIOUS DATA ----------
let count = {
    login: 0,
    logout: 0,
    purchase: 0,
    profileUpdate: 0,
    bookmark: 0
};

if (fs.existsSync(filePath)) {
    let data = fs.readFileSync(filePath);
    count = JSON.parse(data);
}


// ---------- USER LOGIN EVENT ----------
eventEmitter.on("user-login", function (username) {
    count.login++;
    console.log("User logged in:", username);
});


// ---------- USER LOGOUT EVENT ----------
eventEmitter.on("user-logout", function (username) {
    count.logout++;
    console.log("User logged out:", username);
});


// ---------- PURCHASE EVENT ----------
eventEmitter.on("user-purchase", function (username, item) {
    count.purchase++;
    console.log(username, "purchased:", item);
});


// ---------- PROFILE UPDATE EVENT ----------
eventEmitter.on("profile-update", function (username) {
    count.profileUpdate++;
    console.log("Profile updated for:", username);
});


// ---------- BOOKMARK EVENT ----------
eventEmitter.on("user-bookmark", function (username, page) {
    count.bookmark++;
    console.log(username, "bookmarked:", page);
});


// ---------- SUMMARY EVENT ----------
eventEmitter.on("summary", function () {

    console.log("\n----- EVENT SUMMARY -----");
    console.log("Total Logins:", count.login);
    console.log("Total Logouts:", count.logout);
    console.log("Total Purchases:", count.purchase);
    console.log("Total Profile Updates:", count.profileUpdate);
    console.log("Total Bookmarks:", count.bookmark);

   
    fs.writeFileSync(filePath, JSON.stringify(count, null, 2));

    console.log("\nEvent data saved to JSON file.");
});


// ---------- EMIT EVENTS ----------

// ===== RAYYAN'S SESSION =====
eventEmitter.emit("user-login", "Rayyan");
eventEmitter.emit("user-purchase", "Rayyan", "Laptop");
eventEmitter.emit("profile-update", "Rayyan");
eventEmitter.emit("user-bookmark", "Rayyan", "JavaScript Tutorial");
eventEmitter.emit("user-logout", "Rayyan");

// ===== ALI'S SESSION =====
eventEmitter.emit("user-login", "Ali");
eventEmitter.emit("user-purchase", "Ali", "Book");
eventEmitter.emit("user-purchase", "Ali", "Express Guide");
eventEmitter.emit("user-bookmark", "Ali", "Backend Notes");
eventEmitter.emit("user-logout", "Ali");

// ===== RAYYAN'S SECOND SESSION =====
eventEmitter.emit("user-login", "Rayyan");
eventEmitter.emit("user-purchase", "Rayyan", "Node.js Course");
eventEmitter.emit("user-bookmark", "Rayyan", "JavaScript Tips");
eventEmitter.emit("user-logout", "Rayyan");

// Show final report
eventEmitter.emit("summary");

