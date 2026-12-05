import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and PHOTOCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds photocraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\PhotoCraft\\photocraft-cli.exe').cli).toBe('C:\\Program Files\\PhotoCraft\\photocraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\PhotoCraft\\photocraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\PhotoCraft\\photocraft-cli.exe');
  });
  it('takes PHOTOCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\PhotoCraft\\photocraft-cli.exe';
    expect(win(cli, { PHOTOCRAFT_DIR: 'D:\\Tools\\PhotoCraft' }).cli).toBe(cli);
  });
  it('still takes PHOTOCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\PhotoCraft\\photocraft-cli.exe';
    expect(win(cli, { PHOTOCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ PHOTOCRAFT_DIR: '/Applications/PhotoCraft.app' }, (p) => p === '/Applications/PhotoCraft.app/Contents/MacOS/photocraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/PhotoCraft.app/Contents/MacOS/photocraft-cli');
  });
});
