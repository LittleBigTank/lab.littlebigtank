module.exports = function (plugins, src, dest, folder, file, cssName) {
    return function() {
        const stamp = new Date().getTime();

        return src(folder +'/'+ file)
            .pipe(plugins.gulp.replace(cssName+'.css', cssName + '.min.css?t=' + stamp))
            .pipe(dest(folder));
    };
};