// webpack.config.js
const path = require("path");

module.exports = {
  mode: "production",
  entry: {
    "papyrus": "./index.js",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "papyrus.js",
    library: "Papyrus",
    libraryTarget: "umd",  // makes it compatible with CJS, ESM, and global
    globalObject: "this",
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  externals: {
    react: "React",
    "react-dom": "ReactDOM",
  },
  resolve: {
    extensions: [".js", ".jsx"],
  }
};
