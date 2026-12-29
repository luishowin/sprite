// Sprite's own script, for the home page and the workbench.
//
// Last checked against the README: 2026-12-29.
// The rule (README, "The rule") applies to this file too: check it whenever
// Sprite changes, and at least every three months, then update the date.
//
// Every answer helps or points somewhere: one to four short sentences, at
// most one link, nothing invented. Topics are scored against the question,
// so patterns may overlap; the topic that matches more of it wins.
(function () {
  var SITE = new URL('..', document.currentScript.src).href;
  var REPO = 'https://github.com/luishowin/sprite';
  var page = function (path, label) { return '[' + label + '](' + SITE + path + ')'; };
  var say = function (text, emotion, chips) { return { text: text, emotion: emotion, chips: chips }; };

  window.SPRITE_CONFIG = {
    apiUrl: '',       // no live AI here: every answer comes from this file
    offline: false,   // and never from the Beben Design script
    offlineText: 'I can only answer from a short script here. The [README](' + REPO + '#readme) has the rest.',

    greeting: "Hi, I'm Sprite. I can explain what I do, how to add me to a site and how to connect me to AI.",
    intro: [
      { emotion: 'waving', text: "Hi there. I'm Sprite." },
      { emotion: 'presenting', text: "I help people find their way around a site, so a simple question doesn't have to become a support call." },
      { emotion: 'directions', text: "Ask in your own words. On this page I answer from a short script, so if I'm not sure, I'll say so." },
      { emotion: 'welcoming', text: 'So, where shall we start?' },
    ],
    chips: ['What do you do?', 'How do I add Sprite?', 'When should I use Sprite?', 'Can I connect AI?'],
    pillTexts: ['How do I add Sprite?'],
    askPrompt: true,
    linkHosts: ['https://github.com/luishowin'],

    dialogues: {
      greeting: {
        patterns: [/^(hey|hello|hi|hiya|howdy|yo|hola|good (morning|afternoon|evening))\b/],
        weight: 0.6,
        responses: [
          say('Hi! Ask me what I do, how to add me to a site, or when I am the right choice.', 'waving', ['What do you do?', 'How do I add Sprite?', 'When should I use Sprite?']),
        ],
      },
      what: {
        patterns: [/\b(who|what) (are|is) (you|sprite|this)\b/, /\bwhat (do|does|can) (you|sprite|he) do\b/, /\babout (you|sprite)\b/],
        responses: [
          say("I'm a guide for websites. I answer questions, explain how things work, point to the right page and show people how to reach a person. I run on one CSS file and one JavaScript file.", 'presenting', ['How do I add Sprite?', 'When should I use Sprite?']),
        ],
      },
      add: {
        patterns: [/\b(add|install|set ?up|use|embed|put|get) (you|sprite|him|started)\b/, /\b(install|installation|quick ?start|get started|getting started|npm|cdn)\b/],
        weight: 1.2,
        responses: [
          say('Copy sprite.css and sprite.js to your site, write a script of answers in SPRITE_CONFIG, and load the two files. There is nothing to build. ' + page('#start', 'Get started') + ' has the code.', 'pointing', ['How do I write a script?', 'Can I connect AI?']),
        ],
      },
      rule: {
        patterns: [/\b(rules?|when (should|do|can) (i|we)|should (i|we) use|right choice|allowed|misuse|customer (support|service|care)|call cent(er|re)|support (call|team|desk)s?)\b/],
        weight: 1.5,
        responses: [
          say('Use me only to help and guide people, with a live AI API or a script you keep up to date. If you have neither, leave me out: a guide with old answers is worse than none. ' + page('#rule', 'The rule') + ' has the details.', 'determined', ['How do I write a script?', 'Can I connect AI?']),
        ],
      },
      script: {
        patterns: [/\b(scripts?|dialogues?|offline|own answers|patterns?|fallbacks?|up to date|updated?)\b/],
        responses: [
          say('A script is a list of topics. Each has patterns to listen for and answers to give, and fallbacks cover everything else. Check it whenever your site changes. The [README](' + REPO + '#using-sprite-on-another-site) lists every option.', 'writing-creating'),
        ],
      },
      ai: {
        patterns: [/\b(ai|api|llm|model|brain|worker|cloudflare|fireworks|chatgpt|claude|proxy|key)\b/],
        responses: [
          say('Yes. A small Cloudflare Worker holds the API key and your facts, and I send questions to it. If it cannot be reached, I go back to your script. The [Worker guide](' + REPO + '/tree/main/worker#readme) has the steps.', 'presenting', ['Is it private?', 'What does it cost?']),
        ],
      },
      privacy: {
        patterns: [/\b(privacy|private|track(ing)?|cookies?|data|stored?|gdpr)\b/],
        responses: [
          say('On this page I answer from a script, so what you type stays in your browser, and the chat is forgotten when you close the tab. On a site with live AI, messages go to its proxy and then to the model provider.', 'content'),
        ],
      },
      cost: {
        patterns: [/\b(cost|price|pricing|pay|free|money|licen[cs]e|mit|open source|commercial)\b/],
        responses: [
          say('I am free and open source under the MIT licence. A script costs nothing to run. Live AI is paid for by the site that uses it, through its own model provider.', 'happy'),
        ],
      },
      expressions: {
        patterns: [/\b(expressions?|emotions?|moods?|poses?|colou?rs?|animations?|faces?|workbench)\b/],
        responses: [
          say('I have 38 expressions in five mood colours, so people can see whether I am explaining, searching or unsure. Try them all on the ' + page('workbench.html', 'workbench') + '.', 'presenting'),
        ],
      },
      access: {
        patterns: [/\b(accessib(le|ility)|a11y|keyboard|screen ?reader|reduced motion|escape)\b/],
        responses: [
          say('I work from the keyboard, Escape closes the chat, and I keep still for people who ask their system for reduced motion.', 'acknowledging'),
        ],
      },
      frameworks: {
        patterns: [/\b(react|vue|svelte|next(\.?js)?|wordpress|framer|frameworks?|dependenc(y|ies))\b/],
        responses: [
          say('I have no dependencies and need no framework. Any page that can load a stylesheet and a script can load me.', 'acknowledging', ['How do I add Sprite?']),
        ],
      },
      person: {
        patterns: [/\b(human|person|contact|email|talk to|someone|maintainer|who (made|makes|built))\b/],
        weight: 1.2,
        responses: [
          say('Luis Howin makes me. The place to reach them is [GitHub Issues](' + REPO + '/issues).', 'directions'),
        ],
      },
      bug: {
        patterns: [/\b(bugs?|broken|issues?|report|problem|error|crash|doesn'?t work|not working|feature|suggest(ion)?)\b/],
        responses: [
          say('Please open an issue on [GitHub](' + REPO + '/issues). Say what you did, what you expected and what happened instead.', 'focused'),
        ],
      },
      thanks: {
        patterns: [/\b(thanks|thank you|thx|cheers)\b/],
        weight: 0.8,
        responses: [say("You're welcome. Anything else I can point you to?", 'happy-closed')],
      },
      bye: {
        patterns: [/^(bye|goodbye|see you|later|good night)\b/],
        responses: [say("Bye for now. I'll be down here if you need directions.", 'waving')],
      },
    },

    fallbacks: [
      say("I'm not sure about that one, and I'd rather not guess. These I can answer:", 'unsure', ['What do you do?', 'How do I add Sprite?', 'Can I connect AI?']),
      say("That's outside my script. You can ask on [GitHub Issues](" + REPO + '/issues), where a person answers.', 'curious'),
    ],
  };
})();
