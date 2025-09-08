import log from "./logger.js"
import { createRequire } from "module";
import sayHello from "./greeting.js";
import math from "./math.js";
import lodash from "./node_modules/lodash"
import readline from 'readline'

const require = createRequire(import.meta.url);

// let sayHello = (name) => console.log(`Hello ${name}`)
// sayHello("Developers")

console.log(sayHello('Developer'))

console.error("Error", "This is error message")

let message =''
console.log(globalThis.message)

// Module Lessons
log("This is my logger module.")

// var logger = require('./logger.js')
// logger.log("This is require module.")


// Read from file
const fs = require('fs')
fs.readFile('example.txt','utf-8',(err, data) => {
    if (err) {
        console.error(err)
        return;
    }
    console.log(data)
})

// Write to file
const context = 'Hello NodeJs, This is my Output.'

fs.writeFile('output.txt',context,(err) => {
    if (err) {
        console.error(err)
        return;
    }
    console.log('File written successfully.')
})

// http module
const http = require('http')

const server = http.createServer((req,resp) => {
    resp.statusCode = 200
    resp.setHeader('Content-Type','text/plain')
    resp.end('Hello World!')
})

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000')
})

// path module

const path = require('path')

const directory = '/user/local'
const fileName = 'example.txt'

const fullPath = path.join(directory,fileName)

console.log(fullPath)

// OS module

const os = require('os')

console.log('PLatform : ', os.platform())
console.log('CPU Architecture : ', os.arch())
console.log("Total Memory : ", os.totalmem())
console.log("Free Memory", os.freemem())

// URL module

const url = require('url')

const myUrl = new URL('https://example.com:8080/path/name?qurey=hello#hash')
console.log('Host ',myUrl.host)
console.log('Pathname ',myUrl.pathname)
console.log('Search Params ',myUrl.searchParams.get('query'))

// Crypto module

const crypto = require('crypto')

const hash = crypto.createHash('sha256')
hash.update('Hello World!')
let hex = hash.digest('hex')

console.log(hex)

// custom module

const hello = sayHello("Nodejs")
console.log(hello)

// multiple module

// const math = require('./math.js')
console.log(math.add(2,5))
console.log(math.subtract(8,4))
console.log(math.multiply(8,2))
console.log(math.divide(15,3))

// node package manager lodash module 

const numbers = [1,2,3,4,5]
const reversed = lodash.reverse(numbers)
console.log(reversed)

// package nodemon
// npm install nodemon --save-dev
// npm update nodemon
// npm uninstall nodemon


// File System (Streams)

// Readable file
const readableStream = fs.createReadStream('example.txt',{encoding: "utf-8"})

readableStream.on('data',(chunk) => {
    console.log(chunk)
})

readableStream.on('end',() => {
    console.log('Finished reading the file.');
})

readableStream.on('error', (err) => {
    console.error('Error',err)
})

// Writable file
const writableStream = fs.createWriteStream('output.txt')

writableStream.write('Hello ')
writableStream.write('World!')
writableStream.end()

writableStream.on('finish',() => {
     console.log('Finished writing the file.');
})

// Piping Streams

const readableStream1 = fs.createReadStream('example.txt')
const writableStream1 = fs.createWriteStream('output.txt')

readableStream1.pipe(writableStream)

writableStream1.on('finish',() => {
     console.log('File copy successfully.');
})

// Read file Steams Line by line
const readableStream2 = fs.createReadStream('example.txt')

const rl= readline.createInterface({input:readableStream2})

rl.on('line',(line) => {
    console.log('Line: ', line)    
})

rl.on('close',() => {
    console.log('Finish processing the file')    
})

// working with Directory
// creating new Directory
fs.mkdir('newDirectory', (err) => {
    if(err) {
        return console.error('Error creating directory:', err)     
    }
    console.log('Directory created successfully.')
})

fs.mkdirSync('newDirectory2')
console.log('New Directory2 created successfully.')

// Read Directory
fs.readdir('./', (err) => {
    if(err){
        return console.error('Error reading directory:', err)
    }
    console.log('Directory content',files)
})

const files = fs.readdirSync('./')
console.log('Directory content', files);

// Checking if a Directory Exits
const dirName = 'newDirectory'
if (fs.existsSync(dirName)){
    console.log('Directory exists');    
} else {
    console.log('Directory does not exist');
}

// Removing Directory 
fs.rmdir('newDirectory2',(err) => {
    if (err) {
       return console.error('Error removing directory: ',err);        
    }
    console.log('Directory removed successfully.');    
})

// if there is any file with directory, Directory does not remove
// use rm Method
fs.rm('newDirectory2', {recursive:true}, (err) => {
    if (err) {
       return console.error('Error removing directory: ',err);        
    }
    console.log('Directory removed successfully.');    
})

// Rename Directory
fs.rename('newDirectory','newFolder', (err) => {
    if (err) {
        return console.error('Error renaming directory: ',err);        
    }
    console.log('Directory renamed successfully.');    
})

// getting Directory stats/information
fs.stat('./', (err,stats) => {
    if (err) {
        return console.error(err);        
    }
    console.log('Directory stats: ', stats)
})

// checking is Directory or not 
fs.stat('output.txt', (err,stats) => {
    if (err) {
        return console.error(err);        
    }
    console.log('is Directory?: ', stats.isDirectory())
})

//Watching a directory
fs.watch('./',(eventType, fileName) => {
    console.log(`Event: ${eventType}`)
    if(fileName){
        console.log(`Filename: ${fileName}`)
    }
})

