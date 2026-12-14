/* The Basata toolkit: shared helpers. Everything stays on this device. */
const Kit = {
  get() { try { return JSON.parse(localStorage.getItem('basata-kit')) || {}; } catch (e) { return {}; } },
  set(o) { try { localStorage.setItem('basata-kit', JSON.stringify(Object.assign(Kit.get(), o))); } catch (e) {} },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  copy(text, btn) {
    const done = () => { if (!btn) return; const t = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => { btn.textContent = t; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => Kit.fallback(text, done));
    else Kit.fallback(text, done);
  },
  fallback(text, done) {
    const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove(); done();
  },
  words(s) { return (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []); },
  /* Words that sound like every other business. Value: what to do instead. */
  buzz: {
    'innovative': 'say what is new', 'innovation': 'say what is new', 'solutions': 'name the thing you sell', 'solution': 'name the thing you sell',
    'leverage': 'use', 'leveraging': 'using', 'seamless': 'say what is easy', 'seamlessly': 'cut it', 'cutting-edge': 'say what is new',
    'world-class': 'show proof instead', 'best-in-class': 'show proof instead', 'synergy': 'cut it', 'holistic': 'say what it covers',
    'empower': 'say what they can now do', 'empowering': 'say what they can now do', 'elevate': 'say what improves', 'unlock': 'say what they get',
    'robust': 'say how it holds up', 'next-generation': 'say what is new', 'passionate': 'show it instead', 'dedicated': 'cut it',
    'committed': 'cut it', 'excellence': 'show proof instead', 'one-stop': 'list the two things people buy most', 'leading': 'show proof instead',
    'premier': 'show proof instead', 'unique': 'say what only you do', 'customer-centric': 'say what you do for customers', 'state-of-the-art': 'say what is new',
    'tailored': 'say how it changes per customer', 'bespoke': 'say how it changes per customer', 'journey': 'say the steps', 'ecosystem': 'name the parts',
    'transform': 'say what changes', 'transforming': 'say what changes', 'revolutionary': 'say what is new', 'game-changer': 'say what changes',
    'game-changing': 'say what changes', 'disrupt': 'say what you do differently', 'disruptive': 'say what you do differently', 'scalable': 'say how it grows',
    'value-added': 'name the value', 'end-to-end': 'list the steps', 'comprehensive': 'say what it covers', 'top-notch': 'show proof instead',
    'high-quality': 'show proof instead', 'quality': 'show proof instead', 'reliable': 'show proof instead', 'trusted': 'show who trusts you',
    'excellent': 'show proof instead', 'exceptional': 'show proof instead', 'outstanding': 'show proof instead', 'premium': 'show it instead',
    'curated': 'say how you choose', 'impactful': 'say the impact', 'dynamic': 'cut it', 'vibrant': 'cut it', 'strategic': 'say the decision',
    'optimize': 'say what gets better', 'optimise': 'say what gets better', 'streamline': 'say what gets shorter', 'utilize': 'use', 'utilise': 'use',
    'facilitate': 'help', 'enhance': 'say what improves', 'diverse': 'name them', 'various': 'name them',
    'state-of-art': 'say what is new', 'visionary': 'show it instead', 'excellency': 'show proof instead', 'pioneering': 'say what you did first',
    'pioneer': 'say what you did first', 'expertise': 'show the work', 'experts': 'show the work', 'professional': 'show it instead', 'professionals': 'show the work'
  },
  filler: ['very', 'really', 'just', 'actually', 'basically', 'truly', 'highly', 'extremely', 'totally', 'completely', 'absolutely', 'literally', 'quite', 'somewhat', 'incredibly'],
  phrases: [
    [/\bwe are (a|an|the) (leading|premier|top|best)\b/gi, 'Show proof instead of claiming a rank'],
    [/\bwelcome to\b/gi, 'Start with what you do, not a greeting'],
    [/\bone[- ]stop[- ]shop\b/gi, 'List the two things people buy most'],
    [/\bwide range of\b/gi, 'Name the range'],
    [/\bin today'?s (fast[- ]paced |digital )?world\b/gi, 'Cut it'],
    [/\bcommitted to (providing|delivering)\b/gi, 'Say what you provide'],
    [/\bsecond to none\b/gi, 'Show proof instead'],
    [/\bthink outside the box\b/gi, 'Cut it']
  ],
  findBuzz(text) {
    const found = {};
    (text.toLowerCase().match(/[a-z][a-z'-]*/g) || []).forEach(w => { if (Kit.buzz[w]) found[w] = (found[w] || 0) + 1; });
    return found;
  }
};
