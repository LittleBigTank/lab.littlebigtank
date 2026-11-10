const { series, parallel, src, dest, watch } = require('gulp');
const plugins = {
    cssnano: require('cssnano'),
    autoprefixer: require('autoprefixer'),
    postcssReporter: require('postcss-reporter'),
    gulp: {
        cached: require('gulp-cached'),
        clean: require('gulp-clean'),
        postcss: require('gulp-postcss'),
        replace: require('gulp-replace'),
        rename: require('gulp-rename'),
        sass: require('gulp-sass')(require('sass')),
        sourcemaps: require('gulp-sourcemaps'),
        webserver: require('gulp-webserver')
    }
}

const config = require('./gulp-config.json');
const projects = require('./gulp-projects');
const replaceCSSName = require('./gulp-tasks/replaceCSSName');
const injectHTML = require('./gulp-tasks/injectHTML');
const googleAnalytics = require('./gulp-tasks/snippets/googleAnalytics');

// tasks
const cleanDev = require('./gulp-tasks/clean')(plugins, src, config.paths.output.devRoot);
const cleanBuild = require('./gulp-tasks/clean')(plugins, src, config.paths.output.buildRoot);
const copyDev = require('./gulp-tasks/copyDev')(plugins, src, dest, config.paths.input.static, config.paths.output.devRoot);
const copyBuild = require('./gulp-tasks/copyBuild')(src, dest, config.paths.input.static, config.paths.output.buildRoot);
//const sassDevelop = require('./gulp-tasks/sassDevelop')(plugins, src, dest, config.paths.input.styles, config.paths.output.devStyles);
const sassDevelopLab = require('./gulp-tasks/sassDevelop')(plugins, src, dest, config.paths.input.labStyles, config.paths.output.devLab);
//const sassBuild = require('./gulp-tasks/sassBuild')(plugins, src, dest, config.paths.input.buildStyles, config.paths.output.buildStyles);
const sassBuildLab = require('./gulp-tasks/sassBuild')(plugins, src, dest, config.paths.input.labStyles, config.paths.output.buildLab);

// tasks for each project
const projectTasks = projects.map(project => {
    const tasks = [];

    // CSS filename replacement
    if (project.css) {
        tasks.push(
            replaceCSSName(
                plugins,
                src,
                dest,
                project.path,
                project.html,
                project.css
            )
        );
    }

    // injection Google Analytics 
    if (project.analytics) {
        tasks.push(
            injectHTML(
                project.path,
                project.html,
                'google-analytics',
                googleAnalytics(project.analytics)
            )
        );
    }

    return series(...tasks);
});

const webserver = require('./gulp-tasks/webserver')(plugins, src, config.paths.output.devRoot);

const watchFiles = () => {
    watch(
        config.paths.input.labStyles,
        sassDevelopLab
    );

    watch(
        config.paths.input.static,
        copyDev
    );
};

const develop = series(
    cleanDev,
    copyDev,
    sassDevelopLab,
    parallel(
        webserver,
        watchFiles
    )
);

const build = series(
    cleanBuild,
    copyBuild,
    sassBuildLab,
    parallel(...projectTasks)
);

exports.develop = develop;
exports.build = build;
exports.default = develop;