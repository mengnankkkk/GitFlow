const rules = require('./webpack.rules');

rules.push({
    test: /\.css$/,
    use: [{ loader: 'style-loader' }, { loader: 'css-loader' }],
});

rules.push({
    test: /\.(js|jsx)$/,
    exclude: /node_modules/,
    use: {
        loader: 'babel-loader',
        options: {
            presets: ['@babel/preset-react']
        }
    }
});

module.exports = {
    target: 'electron-renderer',
    module: {
        rules,
    },
    resolve: {
        extensions: ['.js', '.jsx', '.json'],
    },
};
