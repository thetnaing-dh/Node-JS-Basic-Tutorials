// Handling HTTP Requests and Responses
// Request Properties
// req.method
// req.url
// req.headers
// req.on('data')
// req.on('end')

// Response Properties
// res.writeHead(statusCode,headers)
// res.write(data)
// res.end()

// Handling GET Requests

// Handling POST Requests

// Handling Query Parameters

// Setting Responses Headers

const http = require('http')
const path = require('path')


// Request Get Method
const server = http.createServer((req,res) => {
    if (req.method === 'GET' && req.url === '/'){
        res.writeHead(200, {'content-type':'text/plain'})
        res.end('Welcome to Home Page.')
    } else{
        res.writeHead(404,{'content-type':'text/plain'})
        res.end('Page not found.')
    }
})

// Setting up Http Server
const PORT1 = 3001

server.listen(PORT1, () => {
    console.log(`Server is running on http://localhost:${PORT1}`);    
})

// Request POST Method
const server1 = http.createServer((req,res) => {
    if (req.method === 'POST' && req.url === '/submit'){

      let body = ''

      req.on('data',(chunk) => {
            body += chunk.toString()
      })

      req.on('end',() => {
        res.writeHead(200,{'content-type':'application/json'})      
        res.end(JSON.stringify({message: 'Data received.', data:body}))
      })

    } else{
        res.writeHead(404,{'content-type':'text/plain'})
        res.end('Route not found.')
    }
})

// Setting up Http Server
const PORT2 = 3002

server1.listen(PORT2, () => {
    console.log(`Server is running on http://localhost:${PORT2}`);    
})

// Request QUERY Method

const url = require('url')

const server2 = http.createServer((req,res) => {
    if (req.method === 'GET' && req.url === '/search'){

        const queryObj = url.parse(req.url, true).query

        res.writeHead(200,{'content-type':'application/json'})      
        res.end(JSON.stringify({message: 'Query received.', queryObj}))
    
    } else{
        res.writeHead(404,{'content-type':'text/plain'})
        res.end('Route not found.')
    }
})

// Setting up Http Server
const PORT3 = 3003

server2.listen(PORT3, () => {
    console.log(`Server is running on http://localhost:${PORT3}`);    
})

// Request setting Header

const url = require('url')

const server3 = http.createServer((req,res) => {
    if (req.method === 'GET' && req.url === '/search'){

        const queryObj = url.parse(req.url, true).query

        res.writeHead(200,{
            'content-type':'application/json',
            'custom-header':'Node JS Server'

        })      
        res.end(JSON.stringify({message: 'Query received.', queryObj}))
    
    } else{
        res.writeHead(404,{'content-type':'text/plain'})
        res.end('Route not found.')
    }
})

// Setting up Http Server
const PORT5 = 3005

server3.listen(PORT5, () => {
    console.log(`Server is running on http://localhost:${PORT5}`);    
})

// Routes
// Routes in a Simple Way
// Dynamic Routes
// Middleware-like Functionality
// URL-encoded Data (From Submissions)

const routes = {
    '/': (req,res) => {
        res.writeHead(200,{'content-type':'text/plain'})
        res.end('Welcome to Homepage.')
    },
    '/about': (req,res) => {
        res.writeHead(200,{'content-type':'text/plain'})
        res.end('This is About page.')
    },
    '/notFound': (req,res) => {
        res.writeHead(200,{'content-type':'text/plain'})
        res.end('Page Not Found.')
    },
}

const server4 = http.createServer((req,res) => {
    const { pathname } = url.parse(req.url)
    if (routes[pathname]){
        routes[pathname](req,res)
    } else {
        routes['/notFound'](req,res)
    }
})

// Setting up Http Server
const PORT6 = 3006

server4.listen(PORT6, () => {
    console.log(`Server is running on http://localhost:${PORT6}`);    
})

// Dynamic Routes
const server5 = http.createServer((req,res) => {
    const { pathname } = url.parse(req.url)
    if(pathname.startsWith('/user/')){
        const userId = pathname.split('/')[2]
        res.writeHead(200,{'content-type':'text/plain'})
        res.end(`User Id : ${userId}`)
    } else {
        res.writeHead(404,{'content-type':'text/plain'})
        res.end('Route not found!')
    }
})

// Setting up Http Server
const PORT7 = 3007

server5.listen(PORT7, () => {
    console.log(`Server is running on http://localhost:${PORT7}`);    
})

// Middleware-like Functionality for logging requests

let logRequest = (req,res,next) => {
    console.log(`${req.method} request made to ${req.url}`)
    next(req,res)
}

const server6 = http.createServer((req,res) => {

    logRequest(req,res, (req, res) => {

         const { pathname } = url.parse(req.url)

         if(pathname.startsWith('/user/')){
            const userId = pathname.split('/')[2]
            res.writeHead(200,{'content-type':'text/plain'})
            res.end(`User Id : ${userId}`)
        } else {
            res.writeHead(404,{'content-type':'text/plain'})
            res.end('Route not found!')
        }

    })
})

// Setting up Http Server
const PORT8 = 3008

server6.listen(PORT8, () => {
    console.log(`Server is running on http://localhost:${PORT8}`);    
})

// URL-encoded Data (From Submissions)
const queryString = require('querystring')

const server7 = http.createServer((req,res) => {

  if (req.method === 'POST' && req.url === '/submit'){

      let data = ''

      req.on('data',(chunk) => {
            data += chunk
      })

      req.on('end',() => {
        const parsedData = queryString.parse(data)
        res.writeHead(200,{'content-type':'application/json'})      
        res.end(JSON.stringify({message: 'Form data received.', parsedData}))
      })

    } else{
        res.writeHead(404,{'content-type':'text/plain'})
        res.end('Route not found.')
    }
})

// Setting up Http Server
const PORT9 = 3009

server7.listen(PORT9, () => {
    console.log(`Server is running on http://localhost:${PORT9}`);    
})