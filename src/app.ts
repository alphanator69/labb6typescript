
interface User {
  id: number;
  name: string;
  age: number;
}


export class UserManagerApp {
  private users: User[] = [];

  addUser(user: User): void {
    this.users.push(user);
    console.log(`Användare "${user.name}" har lagts till.`);
  }

  getAllUsers(): User[] {
    return this.users;
  }

  findUserByName(name: string): User | undefined {
    return this.users.find(u => u.name.toLowerCase() === name.toLowerCase());
  }
}


export const userManager = new UserManagerApp();


userManager.addUser({ id: 1, name: "Maria", age: 25 });
userManager.addUser({ id: 2, name: "Sven", age: 30 });


console.log("Alla användare:", userManager.getAllUsers());

const output = document.getElementById("output") as HTMLDivElement;

if (output) {
  const users = userManager.getAllUsers();
  output.innerHTML = `
    <h2>Användare (${users.length})</h2>
    <ul>
      ${users.map(u => `<li>${u.name} (${u.age} år)</li>`).join("")}
    </ul>
  `;
}
