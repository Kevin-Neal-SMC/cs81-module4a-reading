https://github.com/Kevin-Neal-SMC/cs81-module4a-reading
// Weekly reading log
const readingLog = [    // Array of objects
    { day: "Monday", book: "Dune", minutes: 30 },
    { day: "Tuesday", book: "1984", minutes: 20 },
    { day: "Wednesday", book: "Dune", minutes: 25 },
    { day: "Thursday", book: "The Hobbit", minutes: 40 },
    { day: "Friday", book: "1984", minutes: 15 }
];

// Adds a new reading entry to the log
/* The purpose of the addReadBook function is to add a new entry to the reading log.
Every time the function is called, the reading log is expanded by one entry. */
function addReadBook(day, book, minutes) {
    const newEntry = { day, book, minutes };    // creates a new object
    readingLog.push(newEntry);     // Object is pushed into the readingLog array
}    /* The addReadBook function can be improved by having log as a parameter of the function.
     If the function was written as function addReadBook(log, day, book, minutes)
     and
     readingLog.push(newEntry); was written as log.push(newEntry);
     then the function can be called like addReadBook(readingLog, 'Thursday', 'The Hobbit', 40);
     This change is suitable for function reusability because it will evaluate any weekly reading log. */

// Returns total minutes spent reading all week
/* The purpose of the totalReadingMinutes function is to produce the total number of minutes spent reading for the
entire week. The function will access the minutes data from the readingLog array and return the final sum. */
function totalReadingMinutes(log) {
    let total = 0;    // Starts the counter
    for (let entry of log) {    // Loops through each entry in the log
        total += entry.minutes;    // Calculate the final sum
    }
    return total;
}

// Returns the book read most frequently
/* The purpose of the mostReadBook function is to determine which book is read most frequently.
The output will display the title of the book that has the most reading log appearances. */
function mostReadBook(log) {
    const bookCounts = {};    // Creates an empty object
    for (let entry of log) {
        if (!bookCounts[entry.book]) {    // If the book appears for the first time
            bookCounts[entry.book] = 1;    // set the count to 1
        } else {
            bookCounts[entry.book]++;    //Otherwise, increment the book count
        }
    }

    let maxBook = null;
    let maxCount = 0;
    for (let book in bookCounts) {
        if (bookCounts[book] > maxCount) {
            maxBook = book;
            maxCount = bookCounts[book];
        }
    }
    return maxBook;
}

// Prints a summary of minutes read per day
/* The purpose of the printDailySummary function is to print a summary of minutes read per day.
console.log() will output each day's reading. */
function printDailySummary(log) {
    for (let entry of log) {
        console.log(`${entry.day}: ${entry.minutes} mins reading "${entry.book}"`);
    }
}

// Example usage
addReadBook("Saturday", "Dune", 50);
addReadBook('Sunday', 'The Hobbit', 35);    // Test case
printDailySummary(readingLog);
console.log("Total minutes read:", totalReadingMinutes(readingLog));
console.log("Most read book:", mostReadBook(readingLog));
