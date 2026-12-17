import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Самодостаточная сборка для контейнера на своём VPS (Caddy → :3000)
  output: "standalone",
  // Pin the workspace root — there are sibling lockfiles in the monorepo parent.
  turbopack: {
    root: path.resolve(__dirname),
  },
  async rewrites() {
    return [
      // Статичные КП-документы из public/kp/*.html под чистыми URL в стиле /kp/martox
      {
        source: "/kp/broker",
        destination: "/kp/broker.html",
      },
      {
        source: "/kp/cooleso",
        destination: "/kp/cooleso.html",
      },
      // Закрытые прототипы для клиентов: статичный HTML по неугадываемой ссылке
      {
        source: "/p/iclyne-y6sw13ltin",
        destination: "/p/iclyne-y6sw13ltin/index.html",
      },
    ];
  },
  // Прототипы /p/* не индексируются: заголовок поверх meta robots в самом HTML
  async headers() {
    return [
      {
        source: "/p/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
  async redirects() {
    return [
      // студийный вид КП bigsnt убран — документ стал единственным видом
      {
        source: "/kp/bigsnt/doc",
        destination: "/kp/bigsnt",
        permanent: false,
      },
      // «конвейер» выведен из лексикона (минус-фраза) — статья переименована
      {
        source: "/blog/kak-ii-konvejer-sobiraet-sajt",
        destination: "/blog/kak-ii-dvizhok-sobiraet-sajt",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
