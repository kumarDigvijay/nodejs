// const fs = require("fs");

//create a folder
// fs.mkdirSync('new folder created')

// fs.rmdirSync('new folder created')

// console.log(__dirname);
// console.log(__filename);

// fs.mkdirSync(__dirname + 'folder d')

// let curerentDirectory = __dirname
// fs.mkdirSync(curerentDirectory.replace('coremodule', '') + 'out of this folder')
// fs.mkdirSync(curerentDirectory.replace() + 'out of this folder')

// let curerentDirectory = __dirname
// fs.rmdirSync(curerentDirectory.replace('coremodule','')+ 'out of this folder')

//  fs.writeFileSync('folder.txt','write content')

// let curerentDirectory = __dirname
// fs.writeFileSync(curerentDirectory.replace() + 'tt.txt', '54')

// fs.writeFileSync(
//   "folder.txt",
//   `write content
//     new content \nok developer
//     alson ai expert
//     programmer \n perfect
//     `
// );

// fs.appendFileSync('folder.txt','appended file content')

// let data =fs.readFileSync('folder.txt','utf-8')
// console.log(data);

// fs.renameSync('folder.txt','rename.txt')

// fs.unlinkSync('rename.txt')


// --    ----      ---      ---      ----          ----      ----       -----            ---------------          -----------------------------
//Asynchronous
// fs.mkdir('folder created',()=>{
//     console.log('folder created');
// })



// fs.rmdir('folder.txt',()=>{
//     console.log('remove folder');
// })

// fs.writeFile('folder.txt','write something here',()=>{
//     console.log('write file successfully');
// })

// fs.appendFile('folder.txt',`appended write\n new developer`,()=>{
//     console.log('appendedn file');
// })

// fs.readFile('folder.txt','utf-8',(err,data)=>{
//     console.log(data);
// })

// fs.rename('folder.txt','t.txt',(err)=>{
//     console.log(err);
// })

// fs.unlink('t.txt',(err)=>{
//     console.log(err);
// })


// setInterval(() => {
//     const folderName = `folder_${Date.now()}`; // Unique folder name using timestamp
//     fs.mkdir(folderName, (err) => {
//         if (err) {
//             console.error(`Error creating folder: ${err.message}`);
//         } else {
//             console.log(`Folder created: ${folderName}`);
//         }
//     });
// }, 1* 60 * 1000); // 1 minutes interval



const fs = require("fs");

let lastFolderName = null; // Track the last created folder

// Create a folder every 2 minutes
setInterval(() => {
    const folderName = `folder_${Date.now()}`; // Unique folder name using timestamp
    fs.mkdir(folderName, (err) => {
        if (err) {
            console.error(`Error creating folder: ${err.message}`);
        } else {
            console.log(`Folder created: ${folderName}`);
            lastFolderName = folderName; // Save the folder name for deletion
        }
    });
}, 1 * 60 * 1000); // 2 minutes interval

// Delete the last created folder every 1 minutes
setInterval(() => {
    if (lastFolderName) {
        fs.rmdir(lastFolderName, (err) => {
            if (err) {
                console.error(`Error deleting folder: ${err.message}`);
            } else {
                console.log(`Folder deleted: ${lastFolderName}`);
                lastFolderName = null; // Reset after deletion
            }
        });
    }
}, 2 * 60 * 1000); // 2 minutes interval