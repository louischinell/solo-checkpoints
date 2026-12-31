const http = require('http')

const todos = [
    {id: 1, title: 'Buy groceries', isDone: false},
    {id: 2, title: 'Finish book', isDone: false},
    {id: 3, title: 'Play rank', isDone: true},
    {id: 4, title: 'Docker homework', isDone: false}
]

const server = http.createServer((req,res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`)
    const pathname = parsedUrl.pathname
    const method = req.method

    res.setHeader('Content-Type', 'application/json')

    if (pathname === '/') {
        res.writeHead(200)
        res.end("Go to /todos to see the tasks available.")
    }

    if (pathname === '/todos' && method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify(todos))
    }

    if (pathname === '/add' && method === 'POST') {
        let body = ''

        req.on('data', chunk => body += chunk)
        req.on('end', () => {
            try {
                const newTodo = JSON.parse(body)
                newTodo.id = todos.length+1
                todos.push(newTodo)
                res.writeHead(201)
                res.end(JSON.stringify({message: 'Task added successfully.', task: newTodo}))
            } catch (err) {
                res.writeHead(400)
                res.end(JSON.stringify({message: "Invalid JSON. Task wasn't added."}))
            }
        })
    }

    if (pathname.startsWith('/delete/') && method === 'DELETE') {
        const id = parseInt(pathname.split('/')[2])

        const index = todos.findIndex(todo => todo.id === id)

        if (index !== -1) {
            todos.splice(index, 1)
            res.writeHead(200)
            res.end(JSON.stringify({message: 'Task deleted successfully.'}))
        } else {
            res.write(404)
            res.end('Error. Task not found.')
        }
    }
})




server.listen(3000, ()=> {
    console.log('Server running at Port 3000.');
})