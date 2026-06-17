const express = require("express");
const router = express.Router();

const upload = require("../middleware/multer");
const movieController = require("../controllers/movieController");

router.get("/", (req, res) => {
    res.render("home");
});

router.get("/movies", movieController.movies);

router.get("/add-movie", movieController.addPage);

router.post(
    "/save-movie",
    upload.single("image"),
    movieController.saveMovie
);

router.get("/edit/:id", movieController.editPage);

router.post(
    "/update/:id",
    upload.single("image"),
    movieController.updateMovie
);

router.get("/delete/:id", movieController.deleteMovie);

router.get("/view/:id", movieController.viewMovie);

module.exports = router;
