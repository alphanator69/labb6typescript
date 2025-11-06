var UserManager = /** @class */ (function () {
    function UserManager() {
        this.users = [];
    }
    UserManager.prototype.addUser = function (user) {
        this.users.push(user);
        console.log("Anv\u00E4ndare \"".concat(user.name, "\" har lagts till."));
    };
    UserManager.prototype.getAllUsers = function () {
        return this.users;
    };
    UserManager.prototype.findUserByName = function (name) {
        return this.users.find(function (u) { return u.name.toLowerCase() === name.toLowerCase(); });
    };
    return UserManager;
}());
var userManager = new UserManager();
userManager.addUser({ id: 1, name: "Maria", age: 25 });
userManager.addUser({ id: 2, name: "Sven", age: 30 });
console.log("Alla användare:", userManager.getAllUsers());
var output = document.getElementById("output");
if (output) {
    var users = userManager.getAllUsers();
    output.innerHTML = "\n    <h2>Anv\u00E4ndare (".concat(users.length, ")</h2>\n    <ul>\n      ").concat(users.map(function (u) { return "<li>".concat(u.name, " (").concat(u.age, " \u00E5r)</li>"); }).join(""), "\n    </ul>\n  ");
}
