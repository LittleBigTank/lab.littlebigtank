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

// tasks
const cleanDev = require('./gulp-tasks/clean')(plugins, src, config.paths.output.devRoot);
const cleanBuild = require('./gulp-tasks/clean')(plugins, src, config.paths.output.buildRoot);
const copyDev = require('./gulp-tasks/copyDev')(plugins, src, dest, config.paths.input.static, config.paths.output.devRoot);
const copyBuild = require('./gulp-tasks/copyBuild')(src, dest, config.paths.input.static, config.paths.output.buildRoot);
//const sassDevelop = require('./gulp-tasks/sassDevelop')(plugins, src, dest, config.paths.input.styles, config.paths.output.devStyles);
const sassDevelopLab = require('./gulp-tasks/sassDevelop')(plugins, src, dest, config.paths.input.labStyles, config.paths.output.devLab);
//const sassBuild = require('./gulp-tasks/sassBuild')(plugins, src, dest, config.paths.input.buildStyles, config.paths.output.buildStyles);
const sassBuildLab = require('./gulp-tasks/sassBuild')(plugins, src, dest, config.paths.input.labStyles, config.paths.output.buildLab);
const replaceIndex = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build', 'index.html', 'main');
const replaceJukeBox = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/jukebox', 'index.html', 'jukebox');
const replaceManipulation = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/manipulation', 'index.html', 'manipulation');
const replaceQuickChange = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/quick-change', 'index.html', 'quick-change');
const replaceRain = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/rain', 'index.html', 'rain');
const replaceSpaceInvaders = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/space-invaders', 'index.html', 'space-invaders');
const replaceTree = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/tree', 'index.html', 'tree');
const replaceVoiceNav = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/voice-nav', 'index.html', 'voice-nav');
const replaceMaze = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/maze', 'index.html', 'maze');
const replaceSnow = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/snow', 'index.html', 'snowflake');
const replaceAutumn = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/autumn', 'index.html', 'leaf');
const replaceDandelion = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/dandelion', 'index.html', 'dandelion');
const replaceDiscoLight = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/disco-light', 'index.html', 'disco-light');
const replaceDiscoBall = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/disco-ball', 'index.html', 'disco-ball');
const replaceGroundhogDayRadio = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/groundhog-day-radio', 'index.html', 'clock');
const replaceFlipBoard = require('./gulp-tasks/replaceCSSName')(plugins, src, dest, './build/flip-board', 'index.html', 'flip-board');

const webserver = require('./gulp-tasks/webserver')(plugins, src, config.paths.output.devRoot);
const watchFiles = () => {
    //watch(config.paths.input.static, series(copyDev));
    watch(config.paths.input.labStyles, series(sassDevelopLab));
    //watch(config.paths.input.labStyles, series(sassDevelopLab));
}

const develop = series(
    cleanDev,
    copyDev,
    sassDevelopLab,
    webserver,
    watchFiles);

const build = series(
    cleanBuild,
    copyBuild,
    sassBuildLab,
    parallel(
        replaceIndex, replaceJukeBox, replaceManipulation, replaceQuickChange, replaceRain,
        replaceSpaceInvaders, replaceTree, replaceVoiceNav, replaceMaze, replaceSnow,
        replaceAutumn, replaceDandelion, replaceDiscoLight, replaceDiscoBall, replaceGroundhogDayRadio,
        replaceFlipBoard));

exports.develop = develop;
exports.build = build;
exports.default = develop;