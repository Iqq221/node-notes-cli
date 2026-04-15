const fs = require('fs').promises;
const readline = require('readline');
const path=require("path");
const { json } = require('stream/consumers');
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(ques) {
    return new Promise((resolve) => {
        r1.question(ques, (ans) => {
            resolve(ans);
        });
    });
}
async function add_note(new_note) {
    let note=[];
    let len=1;
    const pathname=path.join(__dirname,"notes.json");
    try
    {
        let data=await fs.readFile(pathname,"utf-8");
        note=JSON.parse(data);
        len=note.length +1;
    }
    catch
    {
        //file doesnt exist
    }
    note.push({id:len,text:new_note});
    await fs.writeFile(pathname,JSON.stringify(note,null,2));
    console.log("note added");
    
}
async function read_note() {
    const pathname=path.join(__dirname,"notes.json");
    try
    {
        let data=await fs.readFile(pathname,"utf-8");
        let note=JSON.parse(data);
        console.log("notes are- \n ");
        for(let i=0;i<note.length;i++)
        {

            console.log(note[i].id+" - "+note[i].text);
        }
    }
    catch
    {
        console.log("file does not exist");
    }
}
async function update_note(id,updated_text) {
    let note=[];
    let flg=0;
    const pathname=path.join(__dirname,"notes.json");
    try
    {
        let data=await fs.readFile(pathname,"utf-8");
        note=JSON.parse(data);
        for(let i=0;i<note.length;i++)
        {
            if(note[i].id===id)
            {
                note[i].text=updated_text;
                flg=1;
            }
        }
        if(flg===0)
        {
            console.log("note with that id does not exist");
        }
        await fs.writeFile(pathname,JSON.stringify(note,null,2));
        console.log("note updated");
    }
    catch
    {
        console.log("file does not exist");
    }
}
async function delete_note(id) {
    let note=[];
    const pathname=path.join(__dirname,"notes.json");
    try
    {
        let data=await fs.readFile(pathname,"utf-8");
        note=JSON.parse(data);
        let new_note=note.filter(n=>n.id!==id);
        if (note.length === new_note.length) {
            console.log("No note found with this id");
            return;
        }
        await fs.writeFile(pathname,JSON.stringify(new_note,null,2));
        console.log("note deleted");
    }
    catch
    {
        console.log("file does not exist");
    }
    
}
async function main() {
    const pathname=path.join(__dirname,"notes.json");
    while (true) {
        console.log("\nPress 1 to write a note");
        console.log("Press 2 to display notes");
        console.log("Press 3 to delete all notes");
        console.log("Press 4 to update notes");
        console.log("Press 5 to delete a note by id");
        console.log("Press 0 to exit");

        let ch = await ask("Enter your choice: ");

        if (ch === "1") {
            let note = await ask("Enter note: ");
            await add_note(note);
        } 
        
        else if (ch === "2") {
           await read_note();
        } 
        
        else if (ch === "3") {
            await fs.writeFile(pathname, "");
            console.log("Notes deleted");
        } 
        else  if (ch === "4") {
            let id = Number(await ask("Enter id: "));
            let note = await ask("Enter updated note: ");
            await update_note(id,note);
        }
        else  if (ch === "5") {
            let id = Number(await ask("Enter id: "));
            await delete_note(id);
        } 
        else if (ch === "0") {
            console.log("Exiting...");
            break;
        } 
        
        else {
            console.log("Invalid choice");
        }
    }

    r1.close();
}

main();