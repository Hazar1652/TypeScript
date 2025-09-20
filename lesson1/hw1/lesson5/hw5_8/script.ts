type SimpleUser = {
    id: number;
    name: string;
};

let userList = (users: SimpleUser[]): void => {
    for (const user of users) {
        document.write(`<div>${user.name} ${user.id}</div>`);
    }
};

userList([
    { name: 'A', id: 1 },
    { name: 'B', id: 2 },
    { name: 'C', id: 3 },
    { name: 'D', id: 4 }
]);
