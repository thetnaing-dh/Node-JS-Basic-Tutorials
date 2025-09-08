// Event Emitter 
const EventEmitter = require('events')

const emitter = new EventEmitter()

// Add a new event listener 
emitter.on('test1',() => {
    console.log("Test1 event is added")
})

// Add Multi Listener

emitter.on('test1',() => {
    console.log("Test2 event is added")
})

emitter.on('error',(err) => {
    console.error('Error event:', err.message)
})

// Remove Listener
try{
    emitter.emit('test1')
    emitter.removeListener('test1')
}
catch(error){
    emitter.emit('error',error)
}
