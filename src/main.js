import './style.css';
import 'reveal.js/dist/theme/black.css';
import 'reveal.js/plugin/highlight/monokai.css';
import Reveal from 'reveal.js';
import Markdown from 'reveal.js/plugin/markdown/markdown.esm.js';

import RevealHighlight from 'reveal.js/plugin/highlight/highlight.esm.js';

const deck = new Reveal({
  plugins: [Markdown, RevealHighlight]
});

deck.initialize({
  hash: true,
  slideNumber: true,
});
