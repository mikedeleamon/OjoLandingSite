// Renders public/og-image.png, the 1200×630 card that links to OJO's pages
// show on iMessage, Slack, X and the rest. Run it after changing the hero
// screenshot or the wordmark:
//
//   node scripts/generate-og-image.mjs
//
// It uses the copy of @vercel/og that ships inside Next.js, so it needs no
// extra dependency. The font is the Noto Sans that comes with it.

import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { ImageResponse } = require('next/dist/compiled/@vercel/og/index.node.js');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dataUri = async (file) =>
    `data:image/png;base64,${(await readFile(path.join(root, file))).toString('base64')}`;

const [wordmark, phone] = await Promise.all([
    dataUri('public/Ojo_word_logo_White.png'),
    dataUri('public/framedimage.png'),
]);

// h(type, style, ...children) — satori takes React-shaped objects.
const h = (type, props, ...children) => ({
    type,
    props: { ...props, children: children.length <= 1 ? children[0] : children },
});

// The app's blueHour sky (lib/tokens.ts weatherGradients.blueHour): dark
// enough at the top for white text, with the violet horizon at the bottom.
const SKY = 'linear-gradient(180deg, #0B1026 0%, #1E3A8A 55%, #7C3AED 100%)';

const card = h(
    'div',
    {
        style: {
            width: '100%',
            height: '100%',
            display: 'flex',
            background: SKY,
            color: 'white',
            fontFamily: 'Noto Sans',
        },
    },
    h(
        'div',
        {
            style: {
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '0 0 0 88px',
                width: 760,
            },
        },
        h('img', { src: wordmark, width: 168, height: 168, style: { margin: '-28px 0 0 -26px' } }),
        h(
            'div',
            { style: { fontSize: 84, lineHeight: 1.05, letterSpacing: -2, marginTop: 8 } },
            'Dress for the weather.',
        ),
        h(
            'div',
            {
                style: {
                    fontSize: 32,
                    lineHeight: 1.35,
                    marginTop: 28,
                    color: 'rgba(255,255,255,0.78)',
                    maxWidth: 600,
                },
            },
            'OJO reads the forecast, knows your wardrobe, and tells you what to wear.',
        ),
        h(
            'div',
            {
                style: {
                    display: 'flex',
                    alignSelf: 'flex-start',
                    marginTop: 40,
                    padding: '12px 28px',
                    borderRadius: 999,
                    fontSize: 26,
                    background: 'rgba(255,255,255,0.14)',
                    border: '2px solid rgba(255,255,255,0.3)',
                },
            },
            'Free on the App Store',
        ),
    ),
    h(
        'div',
        { style: { display: 'flex', alignItems: 'flex-start', paddingTop: 56 } },
        h('img', { src: phone, width: 330, height: 660 }),
    ),
);

const res = new ImageResponse(card, { width: 1200, height: 630 });
const out = path.join(root, 'public/og-image.png');
await writeFile(out, Buffer.from(await res.arrayBuffer()));
console.log(`Wrote ${path.relative(root, out)}`);
