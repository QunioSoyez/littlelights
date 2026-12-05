import { ScrollViewStyleReset, useServerDocumentContext } from "expo-router/html";
import type { PropsWithChildren } from "react";

// Web only: the HTML shell for every page on littlelights.live.
// SDK 58 note: headNodes / bodyNodes carry the app's JS and CSS. Without them pages load blank.
export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta
          name="description"
          content="Little Lights helps children enjoy the Bible with illustrated stories they can read along with, games, coloring, family prayer and a thank-you journal."
        />
        <meta name="theme-color" content="#114C88" />
        {/* Counterscale visitor tracker. No integrity hash on purpose: tracker.js changes on every Counterscale upgrade. */}
        {/* nosemgrep: html.security.audit.missing-integrity.missing-integrity */}
        <script id="counterscale-script" data-site-id="littlelights" src="https://stats.michaelbarnes.xyz/tracker.js" defer />
        <ScrollViewStyleReset />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
