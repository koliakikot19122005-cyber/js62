const express = require("express");
const router = express.Router();

const articles = [
    { id: 1, title: "Node.js", text: "Node article" },
    { id: 2, title: "Express", text: "Express article" }
];

router.get("/", (req, res) => {
    res.render("articles/articles.ejs", {
        articles
    });
});

router.get("/:articleId", (req, res) => {
    const article = articles.find(
        a => a.id == req.params.articleId
    );

    if (!article) {
        return res.send("Article not found");
    }

    res.render("articles/article.ejs", {
        article
    });
});

module.exports = router;