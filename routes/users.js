const express = require("express");

const router = express.Router();

const users = [
    { id: 1, name: "Ivan", age: 20 },
    { id: 2, name: "Petro", age: 25 },
    { id: 3, name: "Olena", age: 30 }
];

router.get("/", (req, res) => {
    res.render("users/users", {
        users
    });
});

router.get("/:userId", (req, res) => {

    const user = users.find(
        u => u.id == req.params.userId
    );

    if (!user) {
        return res.send("User not found");
    }

    res.render("users/user", {
        user
    });
});

module.exports = router;