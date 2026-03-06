//Debouncing 
function debounce(fn , delay){ //1
    let timerId 

    return function(...args){
        clearTimeout(timerId)
        timerId = setTimeout(()=>{
          fn(...args )
        },delay)
    }
}

const search = (query)=>{
    console.log(`searching for` , query)
}

const searchWithDebounce = debounce(search , 1000)

searchWithDebounce('Ha')
searchWithDebounce('Har')

//Throttling 
function throttle(fn , delay){
let lastCall = 0 

return function(...args){
    const now = Date.now()
    if(now - lastCall < delay){
        return
    }
    lastCall = now
    return fn(...args)
}
}
function sendChatMessages(message){
 console.log(`sending message` , message)
}

const sendChatMessagesWithSlowMode = throttle(sendChatMessages , 2 * 1000)

sendChatMessagesWithSlowMode("hi")
sendChatMessagesWithSlowMode("hello")
sendChatMessagesWithSlowMode("hi there")