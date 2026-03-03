module.exports = function (plugins, src, dest, inputStyles, outputStyles) {
    return function() {
        return src(inputStyles)
            .pipe(plugins.gulp.sass())
            .pipe(plugins.gulp.postcss([
                plugins.cssnano,
                plugins.autoprefixer(),
                plugins.postcssReporter({ clearMessages: true, throwError: true, noIcon: false })
            ]))
            .pipe(plugins.gulp.rename({suffix: '.min'}))
            .pipe(dest(outputStyles));
    };
};