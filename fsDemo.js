const writeFile = async () => {
    try {
        await fs.writeFile('./test.txt', 'Hello I am writing to this file');
    }
    catch (error) {
        console.log(error);
    }
};

writeFile();
readFile();