// rspack.config.ts
import type { Configuration } from "@rspack/core";
import { rspack } from "@rspack/core";
import ReactRefreshPlugin from "@rspack/plugin-react-refresh";
import path from "node:path";

const isDev = process.env.NODE_ENV !== "production";

const config: Configuration = {
  mode: isDev ? "development" : "production",
  entry: path.resolve(__dirname, "src/main.tsx"),
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: isDev ? "[name].js" : "[name].[contenthash].js",
    clean: true,
  },
  devServer: {
    port: 5173,
    open: true,
    hot: true,
  },
  module: {
    rules: [
      // TS/TSX via SWC (JSX runtime automatic)
      {
        test: /\.tsx?$/,
        type: "javascript/auto",
        use: {
          loader: "builtin:swc-loader",
          options: {
            jsc: {
              parser: { syntax: "typescript", tsx: true },
              transform: { react: { runtime: "automatic", development: isDev, refresh: isDev } },
            },
          },
        },
      },
      // CSS + PostCSS (Tailwind v4)
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader", "postcss-loader"],
      },
      // assets
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: "asset/resource",
      },
    ],
  },
  plugins: [
    // HTML template
    new rspack.HtmlRspackPlugin({
      template: path.resolve(__dirname, "public/index.html"),
    }),
    // React Fast Refresh saat dev
    isDev && new ReactRefreshPlugin(),
    isDev && new rspack.HotModuleReplacementPlugin(),
  ].filter(Boolean) as any,
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"],
    alias: {
      
      "@": path.resolve(__dirname, "src"),
      "@common": path.resolve(__dirname, "src/common"),
      "@components": path.resolve(__dirname, "src/components"),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@utils": path.resolve(__dirname, "src/utils"),
      "@hooks": path.resolve(__dirname, "src/hook"),
      "@store": path.resolve(__dirname, "src/store"),
      "@types": path.resolve(__dirname, "src/types"),
    },
  },
};

export default config;
