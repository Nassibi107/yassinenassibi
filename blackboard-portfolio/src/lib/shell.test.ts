import { describe, expect, it } from 'vitest';
import { email, flagCipher, system } from '../data';
import { rot13, run } from './shell';

/** The text printed for a command, one string per line. */
function print(raw: string): string[] | 'clear' | 'empty' {
  const result = run(raw);
  if (result.kind !== 'output') return result.kind;
  return result.lines.map((l) => l.text);
}

// Decrypt the flag the same way a visitor would, so the answer never appears here.
const answer = rot13(flagCipher);

describe('rot13', () => {
  it('turns letters 13 steps and leaves the rest alone', () => {
    expect(rot13('Hello, World 42')).toBe('Uryyb, Jbeyq 42');
    expect(rot13(rot13('abcxyz'))).toBe('abcxyz');
  });
});

describe('shell commands', () => {
  it('help lists one command per line with aligned columns', () => {
    expect(print('help')).toEqual([
      'whoami    who I am',
      'stack     what I use',
      'ls        list files',
      'cat FILE  read a file',
      'submit    send the decrypted flag',
      'clear     clean the screen',
    ]);
  });

  it('whoami, stack and ls', () => {
    // The city is the flag's answer, so this line is checked by its shape.
    const whoami = print('whoami');
    expect(whoami).toHaveLength(2);
    expect(whoami[0]).toMatch(/^Yassine Nassibi, software engineer from [A-Z][a-z]+, Morocco\.$/);
    expect(whoami[1]).toBe('1337 / 42 Network, level 15.25.');
    expect(print('stack')).toEqual([
      'TypeScript, Node.js, NestJS, React, Next.js, PostgreSQL, Redis, Docker, Kubernetes',
    ]);
    expect(print('ls')).toEqual(['about.txt  contact.txt  flag.enc']);
  });

  it('cat reads the files and complains about the rest', () => {
    expect(print('cat')).toEqual(['Which file? Try: cat about.txt']);
    expect(print('cat about.txt')).toEqual([
      'I like knowing what happens under the button: the queue, the socket, the container.',
    ]);
    expect(print('cat contact.txt')).toEqual([
      email,
      'linkedin.com/in/yassine-nassibi-09a660252',
      'github.com/Nassibi107',
    ]);
    expect(print('cat flag.enc')).toEqual([
      'xubhevotn',
      'Hint: Caesar would turn it 13 steps. Then: submit YOUR_ANSWER',
    ]);
    expect(print('cat secrets.txt')).toEqual(['No such file. Type ls to see what is here.']);
  });

  it('submit checks the flag', () => {
    expect(print('submit')).toEqual(['Submit what? Try: submit YOUR_ANSWER']);
    expect(print(`submit ${answer}`)).toEqual([
      'Flag captured. That is where I live and code.',
      'Email me with the subject "1337" and tell me how you solved it.',
    ]);
    expect(print(`submit ${answer.toUpperCase()}`)).toEqual(print(`submit ${answer}`));
    expect(print('submit xubhevotn')).toEqual(['Wrong flag. Read flag.enc again.']);
    expect(print('submit casablanca')).toEqual(['Wrong flag. Read flag.enc again.']);
  });

  it('sudo hire yassine', () => {
    expect(print('sudo hire yassine')).toEqual(['Permission granted.', `Next step: ${email}`]);
  });

  it('clear and empty input', () => {
    expect(print('clear')).toBe('clear');
    expect(print('   ')).toBe('empty');
  });

  it('ignores case and extra spaces, and echoes the tidied command', () => {
    expect(print('  SUDO   Hire  yassine ')).toEqual(print('sudo hire yassine'));
    expect(run('  CAT   about.txt ')).toMatchObject({ command: 'CAT about.txt' });
  });

  it('unknown commands, including object keys, are not found', () => {
    for (const cmd of ['rm -rf /', 'constructor', '__proto__', 'toString', 'hasOwnProperty']) {
      expect(print(cmd)).toEqual(['Command not found. Type help to see the list.']);
    }
  });
});

describe('simulation data', () => {
  it('has the three runs with the expected number of steps', () => {
    expect(system.flows.map((f) => [f.label, f.steps.length])).toEqual([
      ['Book a pitch', 10],
      ['Crash the worker', 9],
      ['Try SQL injection', 6],
    ]);
  });
});
