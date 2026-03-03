module.exports = function (plugins, src, dest, static, devRoot) {
    return function() {
        return src(static, { nodir: true, encoding: false })
            .pipe(plugins.gulp.cached('copyDev'))
            .pipe(dest(devRoot));
    };
};