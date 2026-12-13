import path from "node:path";

export default {
    mode: 'development',
    entry: "./src/index.html",            // 1. Указываем HTML-файл как точку входа.
    experiments: {html: true, css: true}, // 2. Включаем встроенную поддержку HTML.
    output: {                             // 3. Настраиваем имена для JS и итогового HTML.
        filename: "[name].bundle.js",
        htmlFilename: "[name].html",
        path: path.resolve(import.meta.dirname, "dist")
    },
    devServer: {static: './dist',},       // Для dev-сборки если надо.
    module: {
        rules: [
            {
                test: /\.css$/i,
                type: "css/auto",
                use: [
                    {
                        loader: "postcss-loader",
                        options: {
                            postcssOptions: {
                                plugins: [
                                    [
                                        "@tailwindcss/postcss"
                                    ],
                                ],
                            },
                        },
                    },
                ],
            },
        ],
    },
};