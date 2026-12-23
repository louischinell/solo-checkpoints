//implementing a simplified Library Management System using OO Design principles
//The system will manage users, books, and borrowing transactions

class User {
    constructor(id, name, email) {
        this.id = id
        this.name = name
        this.email = email
        this.borrowedBooks = []
    }

    getRole() {}

    borrowBook(transaction) {
        this.borrowedBooks.push(transaction)
    }

    returnBook(transactionId) {
       this.borrowedBooks = this.borrowedBooks.filter((item) => item.id !== transactionId)
    }

    viewBooks() {
        return this.borrowedBooks.map(
            item => item.book.title
        )
    }

    notify() {
        return `${this.name}, you have an overdue book. Please return it as soon as possible.`
    }
}

class Student extends User {
    getRole() {
        return 'Student'
    }
}

class Teacher extends User {
    getRole() {
        return 'Teacher'
    }
}

class UserFactory {
    static createUser(type, id, name, email) {
        if (type === 'Student') {
            return new Student(id, name, email)         }
        if (type === 'Teacher') {
            return new Teacher(id, name, email)         }

        return 'Error. Invalid Type User.'     }
}

class Book {
    constructor (id, title, author) {
        this.id = id
        this.title = title
        this.author = author
        this.isAvailable = true
    }

    borrow () {
        if (!this.isAvailable) {
            return "Request denied. Book already borrowed"
        }

        this.isAvailable = false
        return 'Book borrowed successfuly'
    }

    return() {
        if (this.isAvailable) {
            return 'Error. Book was not borrowed'
        }

        this.isAvailable = true
        return 'Book returned.'
    }
}

class BorrowTransaction {
    constructor(id, user, book) {
        this.id = id 
        this.user = user 
        this.book= book

        this.borrowDate = new Date()
        this.dueDate = new Date()
        this.dueDate.setDate(this.dueDate.getDate() +14)
        this.isReturned = false
        this.isOverdue = false
        this.returnDate = null
    }

    returnTransaction() {
        this.returnDate = new Date()
        this.isReturned = true
    }

    checkOverdue() {
        if (!this.isReturned) {
            this.isOverdue = new Date() > this.dueDate
        }

        return this.isOverdue
    }
}

class LibrarySystem {
    static instance = null

    constructor() {
        if (LibrarySystem.instance) {
            return LibrarySystem.instance
        }

        this.users = []
        this.books = []
        this.transactions = []

        LibrarySystem.instance = this
    }

    addUser(user) {
        this.users.push(user)
        return 'User added successfully'
    }
    findUser(id) {
        return this.users.find(user => user.id === id)
    }

    addBook(book) {
        this.books.push(book)
        return 'Book added successfully'
    }
    findBook(id) {
       return this.books.find(book => book.id === id)
    }

    borrowBook(userId, bookId) {
        const user = this.findUser(userId)
        const book = this.findBook(bookId)

        if (!user || !book) {
            return 'Error. User and/or book not found.'
        }

        const result = book.borrow()

        //using borrow, isAvailable becomes false, so
        if (!book.isAvailable) {
            const transaction = new BorrowTransaction(
                this.transactions.length+1, user, book
            )

            this.transactions.push(transaction)
            user.borrowBook(transaction)

            return result
        }

        return result
    }

    returnBook(transactionId) {
        const transaction = this.transactions.find(transaction => transaction.id === transactionId)
        if (!transaction || transaction.isReturned) {
            return 'Error. Invalid transaction.'
        }

        transaction.user.returnBook(transactionId)
        transaction.book.return()
        transaction.returnTransaction()

        return 'Book returned successfully.'

    }

    overdueBooks() {
         this.transactions.forEach((transaction)=> {
          const  overdue = transaction.checkOverdue()
            overdue ? transaction.user.notify() : null
        })
    }
}