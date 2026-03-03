module.exports = function (plugins, src, devRoot) {
    return function() {
        return src(devRoot)
            .pipe(plugins.gulp.webserver({
                livereload: true,
                open: true,
                port: 3000
            }));
    };
};