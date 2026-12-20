import { readFile, writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const DATA_FILE = fileURLToPath(
    new URL('../data/movies.json', import.meta.url)
);

export async function readAll() {
    try {
        const data = await readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }

        throw error;
    }
}

export async function writeAll(movies) {
    await mkdir(dirname(DATA_FILE), { recursive: true });

    await writeFile(
        DATA_FILE,
        JSON.stringify(movies, null, 4),
        'utf-8'
    );
}