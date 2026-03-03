module.exports = function (plugins, src, devRoot) {
    return function() {
        return src(devRoot, {"allowEmpty": true})
            .pipe(plugins.gulp.clean())
    };
};