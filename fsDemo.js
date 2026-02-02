import fs from 'fs/promises';

const writeFile = async () => {
    try {
        await fs.writeFile('./test.txt', 'Hello I am writing to this file');
        console.log('File written successfully');
    }
    catch (error) {
        console.log(error);
    }
};

writeFile();
