const fs = require('fs');

let rawString = [];

fs.readFile("fictional_characters_db_v2.csv", "utf-8", (error, data) => {
    rawString = data;
    const [properties, ...content] = rawString.trim().split(/\r?\n/).map((arr) => arr.split(';'));

    const objectArr = content.map((item) => {
        const object = {};
        properties.forEach((property, index) => {
            object[property] = item[index];
        });
        return object;
    });
    console.log(objectArr);
});



