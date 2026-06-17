const Movie = require("../models/movie");
const fs = require("fs");
const path = require("path");

exports.movies = async (req, res) => {
    try {
        const movies = await Movie.find().sort({ _id: -1 });
        res.render("movies", { movies });
    } catch (err) {
        console.log(err);
        res.send("Something went wrong");
    }
};

exports.addPage = (req, res) => {
    res.render("add-movie");
};

exports.saveMovie = async (req, res) => {
    try {
        const { title, genre, releaseYear } = req.body;

        await Movie.create({
            title,
            genre,
            releaseYear,
            image: req.file ? req.file.filename : ""
        });

        res.redirect("/movies");
    } catch (err) {
        console.log(err);
        res.send("Movie not saved");
    }
};

exports.editPage = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.send("Movie not found");
        }

        res.render("edit-movie", { movie });
    } catch (err) {
        console.log(err);
        res.send("Movie not found");
    }
};

exports.updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.send("Movie not found");
        }

        let imageName = movie.image;

        if (req.file) {
            if (movie.image) {
                const oldImagePath = path.join(__dirname, "../public/images", movie.image);

                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }

            imageName = req.file.filename;
        }

        await Movie.findByIdAndUpdate(req.params.id, {
            title: req.body.title,
            genre: req.body.genre,
            releaseYear: req.body.releaseYear,
            image: imageName
        });

        res.redirect("/movies");
    } catch (err) {
        console.log(err);
        res.send("Movie not updated");
    }
};

exports.deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.redirect("/movies");
        }

        if (movie.image) {
            const imagePath = path.join(__dirname, "../public/images", movie.image);

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Movie.findByIdAndDelete(req.params.id);
        res.redirect("/movies");
    } catch (err) {
        console.log(err);
        res.send("Movie not deleted");
    }
};

exports.viewMovie = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.send("Movie Not Found");
        }

        res.render("view-movie", { movie });
    } catch (error) {
        console.log(error);
        res.send("Error");
    }
};
