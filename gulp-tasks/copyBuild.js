module.exports = function (src, dest, static, devRoot) {
    return function() {
        return src(static, { nodir: true, encoding: false })
            .pipe(dest(devRoot));
    };
};