//Debouncing polyfills 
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

//Throttling polyfills 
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

//map polyfills 
//map((num , i , arr)=>{ })

Array.prototype.Mymap = function(callback){ //what this prototype is doing it's adding my custom made Mymap function to the methods of this array in our current js file
    let temp = []
    for(let i = 0 ; i < this.length ; i++){
        temp.push(callback(this[i] , i , this))
    }
    return temp
}

const nums = [1, 2, 3 , 4 , 5 , 6]

const multiplicationMap = nums.Mymap((num, i , arr)=>{
   return num * 3
})

console.log(multiplicationMap)


//filter polyfill
//filter((num , i , arr)=>{ })
Array.prototype.Myfilter = function(callback){
    let temp = []
    for(let i = 0 ; i < this.length ; i++){
        if(callback(this[i] , i , this)) temp.push(this[i]);  //if this callback satisfies then only push the current element for which you are targeting
    }
    return temp
}

const lists = [1, 3 , 4 , 5 , 6]

const morethanthree = lists.Myfilter((list , i , arr)=>{
  return list > 3
})

console.log(morethanthree)