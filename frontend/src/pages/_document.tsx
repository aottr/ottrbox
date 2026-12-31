import createEmotionServer from "@emotion/server/create-instance";
import { defaultMantineEmotionCache } from "@mantine/core";
import Document, {
  DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from "next/document";

const stylesServer = createEmotionServer(defaultMantineEmotionCache);

// Inlines the critical Mantine styles. Replaces @mantine/next, which pulls in an
// unmaintained HTML parser only to turn these style tags back into elements.
async function getInitialProps(ctx: DocumentContext) {
  const initialProps = await Document.getInitialProps(ctx);
  const { styles } = stylesServer.extractCriticalToChunks(initialProps.html);

  return {
    ...initialProps,
    styles: (
      <>
        {initialProps.styles}
        {styles.map((style) => (
          <style
            key={style.key}
            data-emotion={`${style.key} ${style.ids.join(" ")}`}
            dangerouslySetInnerHTML={{ __html: style.css }}
          />
        ))}
      </>
    ),
  };
}

export default class _Document extends Document {
  static getInitialProps = getInitialProps;

  render() {
    return (
      <Html>
        <Head>
          <link rel="manifest" href="/manifest.json" />
          <link rel="icon" type="image/x-icon" href="/img/favicon.ico" />
          <link rel="apple-touch-icon" href="/img/icons/icon-128x128.png" />

          <meta name="robots" content="noindex" />
          <meta name="theme-color" content="#46509e" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
