module.exports = function (plugins, src, devRoot) {
    return function() {
        return src(devRoot)
            .pipe(plugins.gulp.webserver({
                host: '0.0.0.0',
                livereload: true,
                open: 'http://localhost:4000',
                port: 4000
            }));
    };
};