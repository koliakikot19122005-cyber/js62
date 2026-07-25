const express = require("express");
const path = require("path");
const ejs = require("ejs");

const app = express();
const PORT = 3000;

app.use(express.json());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
app.engine("ejs", ejs.__express);

const usersRouter = require("./routes/users");
const articlesRouter = require("./routes/articles");

app.use("/users", usersRouter);
app.use("/articles", articlesRouter);

app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`);
});