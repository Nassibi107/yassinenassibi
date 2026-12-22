/**
 * Every word and link on the page lives here. Components only lay it out.
 *
 * Colours are chalk names, mapped to CSS custom properties in styles/tokens.css.
 * Optional links (`url` on a project, `cv.url`) show nothing while empty.
 */
import underline from './assets/sketches/underline.svg?raw';
import arrowToPortrait from './assets/sketches/arrow-to-portrait.svg?raw';
import systemMap from './assets/sketches/system-map.svg?raw';
import joogaPitch from './assets/sketches/jooga-pitch.svg?raw';
import sayaratiCar from './assets/sketches/sayarati-car.svg?raw';
import oussobodyDeodorant from './assets/sketches/oussobody-deodorant.svg?raw';
import azirmParcels from './assets/sketches/azirm-parcels.svg?raw';
import arrowNext from './assets/sketches/arrow-next.svg?raw';
import tick from './assets/sketches/tick.svg?raw';
import lock from './assets/sketches/lock.svg?raw';
import qrLinkedin from './assets/sketches/qr-linkedin.svg?raw';
import qrGithub from './assets/sketches/qr-github.svg?raw';
import chalkSticks from './assets/sketches/chalk-sticks.svg?raw';
import portrait from './assets/images/chalk-portrait.png';

export type Tone = 'white' | 'yellow' | 'pink' | 'blue' | 'green' | 'muted';

/* ------------------------------------------------------------------ links */

export const email = 'my.yassinenassibi@gmail.com';

const mailto = (subject?: string) =>
  `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export const links = {
  email: mailto(),
  linkedin: 'https://www.linkedin.com/in/yassine-nassibi-09a660252/',
  github: 'https://github.com/Nassibi107',
};

/** The two calls to action, used in the hero and in the contact section. */
export const actions = {
  project: { label: 'Start a project', href: mailto('New project') },
  job: { label: 'Offer me a job', href: mailto('Job opportunity') },
};

/** Set `url` to a PDF (for example './yassine-nassibi-cv.pdf' in public/) to show the link. */
export const cv = { label: 'Download my CV', url: '' };

/** Read by screen readers after links that open a new tab. */
export const newTabHint = '(opens in a new tab)';

/* ----------------------------------------------------------------- header */

export const header = {
  home: { label: 'yassine@1337', href: '#top' },
  navLabel: 'Main',
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
};

/* ------------------------------------------------------------------- hero */

export const hero = {
  name: 'Yassine Nassibi',
  underline,
  intro: 'Software engineer. I design the system, write the code, then try to break it.',
  note: ['me, trained', 'at 1337'],
  arrow: arrowToPortrait,
  portrait: { src: portrait, width: 700, height: 822, alt: 'Chalk portrait of Yassine Nassibi' },
};

/* ------------------------------------------------------------- simulation */

export type MapNode = 'browser' | 'api' | 'db' | 'queue' | 'socket' | 'worker' | 'stripe';

export type Step = { node: MapNode; text: string; tone: Tone };

export type Flow = { id: string; label: string; tone: Tone; steps: Step[] };

const step = (node: MapNode, text: string, tone: Tone): Step => ({ node, text, tone });

export const system = {
  title: 'How my apps work inside',
  intro:
    'This is Jooga, my football booking app, as a simplified simulation. Press a button and follow the yellow dot.',
  map: systemMap,
  stepsLabel: 'What happens',
  flows: [
    {
      id: 'book',
      label: 'Book a pitch',
      tone: 'green',
      steps: [
        step('browser', 'POST /matches', 'white'),
        step('api', 'Input valid, player signed in', 'white'),
        step('db', 'Slot reserved', 'blue'),
        step('api', 'Add job: split the cost', 'white'),
        step('queue', 'Job waiting', 'yellow'),
        step('worker', 'Job picked up', 'green'),
        step('stripe', 'Payment created', 'green'),
        step('worker', 'Job done', 'green'),
        step('socket', 'Tell every player', 'blue'),
        step('browser', 'Match confirmed', 'green'),
      ],
    },
    {
      id: 'crash',
      label: 'Crash the worker',
      tone: 'yellow',
      steps: [
        step('browser', 'POST /matches', 'white'),
        step('api', 'Input valid, player signed in', 'white'),
        step('db', 'Slot reserved', 'blue'),
        step('api', 'Add job: split the cost', 'white'),
        step('queue', 'Worker is down, job stays safe', 'pink'),
        step('queue', 'Retry with backoff', 'yellow'),
        step('worker', 'Back up, job picked up', 'green'),
        step('stripe', 'Payment created once', 'green'),
        step('worker', 'Job done, nothing lost', 'green'),
      ],
    },
    {
      id: 'attack',
      label: 'Try SQL injection',
      tone: 'pink',
      steps: [
        step('browser', "GET /pitches?city=' OR 1=1 --", 'pink'),
        step('api', 'Validation rejects the input', 'yellow'),
        step('browser', '400 Bad Request', 'pink'),
        step('browser', 'Same trick, encoded: %27%20OR%201%3D1', 'pink'),
        step('api', 'Rejected again', 'yellow'),
        step('browser', '400. The database never saw it', 'green'),
      ],
    },
  ] satisfies Flow[],
};

/* ------------------------------------------------------------------- work */

export type Project = {
  name: string;
  tone: Tone;
  sketch: string;
  description: string;
  stack: string[];
  /** Live site or repository. Leave empty to show no link. */
  url: string;
};

export const work = {
  title: "Things I've built",
  linkLabel: 'See it live',
  projects: [
    {
      name: 'Jooga',
      tone: 'blue',
      sketch: joogaPitch,
      description: 'Find a football pitch, book it, invite your team and split the cost.',
      stack: ['NestJS', 'Prisma', 'PostGIS', 'Redis', 'BullMQ', 'Socket.IO', 'Stripe'],
      url: '',
    },
    {
      name: 'Sayarati',
      tone: 'pink',
      sketch: sayaratiCar,
      description: 'A marketplace to buy, sell and trade vehicles, with expert advice.',
      stack: ['Next.js', 'Fastify', 'PostgreSQL', 'Sequelize'],
      url: '',
    },
    {
      name: 'Oussobody',
      tone: 'green',
      sketch: oussobodyDeodorant,
      description: 'An online store for a 100% natural deodorant brand.',
      stack: ['React', 'Express', 'PostgreSQL'],
      url: '',
    },
    {
      name: 'Azirm Foundation Canada',
      tone: 'yellow',
      sketch: azirmParcels,
      description: 'An admin dashboard connected to Canada Post and Square.',
      stack: ['React', 'Express', 'PostgreSQL'],
      url: '',
    },
  ] satisfies Project[],
};

/* ----------------------------------------------------------------- skills */

export const skills = {
  title: 'Skills, from screen to server',
  layers: [
    {
      layer: 'Interface',
      tone: 'white',
      tools: 'React, Next.js, Redux Toolkit, Material UI, Tailwind CSS, Bootstrap',
    },
    {
      layer: 'API',
      tone: 'yellow',
      tools: 'Node.js, NestJS, Express, Fastify, REST, Prisma, Sequelize, Stripe',
    },
    { layer: 'Jobs and real time', tone: 'pink', tools: 'BullMQ, Redis, Socket.IO' },
    { layer: 'Data', tone: 'blue', tools: 'PostgreSQL, PostGIS, MongoDB' },
    {
      layer: 'Infrastructure',
      tone: 'green',
      tools: 'Docker, Kubernetes (K3s), Argo CD, Linux, Git, AWS Cloud Fundamentals',
    },
    {
      layer: 'Low level',
      tone: 'white',
      tools: 'C and C++: a Bash-like shell, an IRC server, a raycasting game',
    },
  ] satisfies { layer: string; tone: Tone; tools: string }[],
  note: 'I write TypeScript, JavaScript, Python, C and C++, test with Jest and Supertest, and connect AI models and services to web apps.',
};

/* ------------------------------------------------------------- experience */

export const experience = {
  title: 'Experience',
  arrow: arrowNext,
  jobs: [
    {
      company: 'NovaCode',
      tone: 'yellow',
      role: ['Full stack developer, 7 months', 'On-site, Khouribga'],
      text: 'Features from frontend to backend in a small startup team, with React, Redux and Material UI.',
    },
    {
      company: 'Axis',
      tone: 'pink',
      role: ['Software engineer intern', 'Formerly LeetSolutions'],
      text: "Background jobs with BullMQ and Redis, PostgreSQL schemas and Docker for OCP's fleet management system.",
    },
    {
      company: 'OCP SPS',
      tone: 'green',
      role: ['Full stack engineer, 6 months', 'Remote, Casablanca'],
      text: 'Full stack apps with NestJS and React, and AI models that automate repetitive tasks.',
    },
  ] satisfies { company: string; tone: Tone; role: string[]; text: string }[],
  school: {
    label: 'School:',
    text: '1337, part of the 42 Network, 2023 to 2026, level 15.25. Before that, a diploma in full stack development, 2021 to 2023.',
  },
};

/* ------------------------------------------------------------------ build */

export const build = {
  title: 'What I can build for you',
  tick,
  items: [
    'Booking platforms and marketplaces',
    'Online stores',
    'Dashboards connected to your tools',
    'APIs and backends',
    'AI features that save you time',
  ],
};

/* ------------------------------------------------------------------ shell */

export type ShellLine = {
  text: string;
  tone: Tone;
  /** Two aligned columns, used by `help`. `text` keeps the plain version. */
  columns?: [string, string];
};

const line = (text: string, tone: Tone = 'white'): ShellLine => ({ text, tone });

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const help: [string, string][] = [
  ['whoami', 'who I am'],
  ['stack', 'what I use'],
  ['ls', 'list files'],
  ['cat FILE', 'read a file'],
  ['submit', 'send the decrypted flag'],
  ['clear', 'clean the screen'],
];

/** The content of flag.enc. The answer is never written in plain text. */
export const flagCipher = 'xubhevotn';

export const shell = {
  title: 'Can you hack it?',
  intro: 'This shell works, and one file in it is encrypted. Find it and crack it.',
  lock,
  outputLabel: 'Shell output',
  prompt: 'guest@yassine $',
  inputHint: 'Type a command',
  placeholder: 'help',
  welcome: line('Welcome. Type a command, or use the buttons below.', 'muted'),
  /** Runs once when the shell opens, after the welcome line. */
  firstCommand: 'whoami',
  shortcuts: ['help', 'whoami', 'ls', 'sudo hire yassine'],
  /** Exact commands, matched after lower-casing and collapsing spaces. */
  commands: {
    help: help.map(([cmd, what]): ShellLine => ({
      text: `${cmd.padEnd(10)}${what}`,
      tone: 'white',
      columns: [cmd, what],
    })),
    whoami: [
      line('Yassine Nassibi, software engineer from Khouribga, Morocco.'),
      line('1337 / 42 Network, level 15.25.'),
    ],
    stack: [
      line('TypeScript, Node.js, NestJS, React, Next.js, PostgreSQL, Redis, Docker, Kubernetes'),
    ],
    ls: [line('about.txt  contact.txt  flag.enc')],
    cat: [line('Which file? Try: cat about.txt', 'yellow')],
    'cat about.txt': [
      line('I like knowing what happens under the button: the queue, the socket, the container.'),
    ],
    'cat contact.txt': [line(email), line(bare(links.linkedin)), line(bare(links.github))],
    'cat flag.enc': [
      line(flagCipher, 'pink'),
      line('Hint: Caesar would turn it 13 steps. Then: submit YOUR_ANSWER', 'muted'),
    ],
    submit: [line('Submit what? Try: submit YOUR_ANSWER', 'yellow')],
    'sudo hire yassine': [
      line('Permission granted.', 'green'),
      line(`Next step: ${email}`, 'green'),
    ],
  } satisfies Record<string, ShellLine[]>,
  flagCaptured: [
    line('Flag captured. That is where I live and code.', 'green'),
    line('Email me with the subject "1337" and tell me how you solved it.', 'green'),
  ],
  wrongFlag: [line('Wrong flag. Read flag.enc again.', 'pink')],
  noSuchFile: [line('No such file. Type ls to see what is here.', 'pink')],
  notFound: [line('Command not found. Type help to see the list.', 'pink')],
};

/* ---------------------------------------------------------------- contact */

export const contact = {
  title: 'Tell me what you need.',
  text: 'For a project, send what you want to build, who it is for and when you need it. For a job, send the role and the stack.',
  email,
  location: 'Khouribga, Morocco. Arabic, French and English.',
  qr: [
    { label: 'LinkedIn', tone: 'white', href: links.linkedin, sketch: qrLinkedin },
    { label: 'GitHub', tone: 'yellow', href: links.github, sketch: qrGithub },
  ] satisfies { label: string; tone: Tone; href: string; sketch: string }[],
  scanNote: 'Scan with your phone, or just tap.',
};

/** Resting on the wooden ledge, under every section and on the wiped board. */
export const ledge = { chalkSticks };

/* ------------------------------------------------------------- self-erase */

const eraseSeconds = 40;

/**
 * A countdown starts when the page opens. At zero the board wipes itself and
 * only the "Call admin" screen is left.
 */
export const selfErase = {
  seconds: eraseSeconds,
  /** Shows an "abort" button that stops the countdown. Set to false to remove it. */
  abortable: true,
  label: 'Self-erase in',
  abort: 'abort',
  /** Read by screen readers after "abort". */
  abortHint: 'the countdown and keep the board',
  aborted: 'Self-erase aborted.',
  intro: `This board erases itself in ${eraseSeconds} seconds.`,
  introAbort: 'Press abort to keep it.',
  warning: '10 seconds left before the board erases itself.',
  erasing: 'Time is up. The board is being erased.',
  command: 'sudo rm -rf /board',
  progress: 'wiping board…',
  done: 'board wiped.',
};

/** The WhatsApp number appears only on the wiped board, never in the prerendered page. */
const whatsappNumber = '+212653309066';

export const callAdmin = {
  log: 'Board wiped. Guest session expired.',
  title: 'Call admin',
  whatsapp: { label: 'WhatsApp', href: `https://wa.me/${whatsappNumber.replace(/\D/g, '')}` },
  email: { label: 'Email', href: mailto('Call admin') },
};
