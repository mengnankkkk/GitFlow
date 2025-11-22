module.exports = {
    target: 'electron-preload',
    module: {
        rules: require('./webpack.rules'),
    },
    resolve: {
        extensions: ['.js', '.jsx', '.json'],
    },
};
