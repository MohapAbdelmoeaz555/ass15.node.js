
//A
// 1 

/*class User{
    private id:number
    public name:string
    public email:string
    private password:string
    protected phone:number
    private age:number
    constructor(id:number,name:string,email:string,password:string,phone:number,age:number){
        this.id=id
        this.name=name
        this.email=email
        this.password=password
        this.phone=phone
        this.age=age
    }
    get ageUser(){
        return this.age
    }
    set ageUser(value:number)
    {
        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this.age=value
    }
    displayInfo(){
          console.log(`
        ID: ${this.id}
        Name: ${this.name}
        Email: ${this.email}
        Phone: ${this.phone}
        Age: ${this.age}
        `);
    }
}*/

//const user1=new User(1,"mohamed","mohamed@gmail.com","12345",123668,19)
//user1.displayInfo()

//2

/*class AdminUser extends User{
     constructor(
        id:number,
        name:string,
        email:string,
        password:string,
        phone:number,
        age:number
    ){
        super(id,name,email,password,phone,age);
    }

    manageNotes(): void {
        console.log("Admin is managing notes");
    }
}

const admin=new AdminUser(1,"mohamed","mohamed@gmail.com","12345",123668,19)
//admin.manageNotes()*/

//3


/*class Note{
    constructor(public id: number,public title: string,public content: string,public userId: User){}
     preview(): string {
        return this.content.substring(0, 20) + "...";
    }
}
/*const note1 = new Note(
    1,
    "TypeScript",
    "TypeScript is a programming language built on JavaScript",
    user1
);*/

//console.log(note1.preview());*/

//4
class NoteBook {
    private notes: Note[] = [];

    addNote(note: Note): void {
        this.notes.push(note);
        console.log("Note added");
    }

    removeNote(id: number): void {
        this.notes = this.notes.filter(
            note => note.id !== id
        );
        console.log("Note removed");
    }

    showNotes(): void {
        console.log(this.notes);
    }
}

/*const notebook = new NoteBook();

const note1 = new Note(
    1,
    "TS",
    "TypeScript is easy to learn",
    user1
);

const note2 = new Note(
    2,
    "OOP",
    "Inheritance and Composition",
    user1
);

notebook.addNote(note1);
notebook.addNote(note2);
notebook.showNotes();
notebook.removeNote(1);
notebook.showNotes();*/


//5

class User{
    private id:number
    public name:string
    public email:string
    private password:string
    protected phone:number
    private age:number
    private notebooks: NoteBook[] = [];
    constructor(id:number,name:string,email:string,password:string,phone:number,age:number){
        this.id=id
        this.name=name
        this.email=email
        this.password=password
        this.phone=phone
        this.age=age
    }
    get ageUser(){
        return this.age
    }
    set ageUser(value:number)
    {
        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this.age=value
    }
    displayInfo(){
          console.log(`
        ID: ${this.id}
        Name: ${this.name}
        Email: ${this.email}
        Phone: ${this.phone}
        Age: ${this.age}
        `);
    }
    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }

    showNotebooks(): void {
        console.log(this.notebooks);
    }

}

/*const notebook1 = new NoteBook();
const notebook2 = new NoteBook();

const user1 = new User(
    1,
    "Mohamed",
    "mohamed@gmail.com",
    "12345",
    123456,
    20
);

user1.addNotebook(notebook1);
user1.addNotebook(notebook2);

user1.showNotebooks();*/


//6

/*class Note{
    constructor(
        public id:number,
        public title:string,
        public content:string,
        public author: User
    ){}

    preview(): string{
        return this.content.substring(0,20) + "...";
    }
}*/


//7

/*class DataStorage<T> {

    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(item: T): void {
        this.items = this.items.filter(
            currentItem => currentItem !== item
        );
    }

    getItems(): T[] {
        return this.items;
    }
}*/



// B

//2


/*
• Inheritance . Admin → User
• Composition . NoteBook ◆─── Note
• Aggregation . User ◇─── NoteBook
• Association . Note ─── User (author)
*/



