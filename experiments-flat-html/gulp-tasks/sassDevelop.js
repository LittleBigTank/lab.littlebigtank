module.exports = function (plugins, src, dest, inputStyles, outputStyles) {
    return function() {
        return src(inputStyles)
            .pipe(plugins.gulp.sourcemaps.init())
            .pipe(plugins.gulp.sass())
            .pipe(plugins.gulp.sourcemaps.write())
            .pipe(dest(outputStyles));
    };
};