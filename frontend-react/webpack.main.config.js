module.exports = {
    target: 'electron-main',
    entry: './src/main.js',
    module: {
        rules: require('./webpack.rules'),
    },
    resolve: {
        extensions: ['.js', '.jsx', '.json'],
    },
};
