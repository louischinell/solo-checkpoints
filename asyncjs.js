// Task 01:
 function delay(time) {
        return new Promise(resolve => {
            setTimeout(resolve, time);
        })
    }

async function iterateWithAsyncAwait(arr) {

    for (const v of arr) {
        console.log(v);
        await delay(1000)
    }

}

// Task 02:

async function awaitCall (url) {
    const response = await fetch(url)

    const data = await response.json()

    console.log(data);
}
// Task 03:

async function awaitCallNew(url) {
    try {
        const res = await fetch(url)
        if (!res.ok) {
            console.error({message: 'Status error.', status: res.status});
            return
        }

        const data = await res.json()     
        console.log(data);
    } catch (err) {
        console.error({message: 'Failed to fetch.', error: err});
    }
}

// Chaining Async/Await: Write a function chainedAsyncFunctions that calls three 
// separate async functions sequentially. Each function should log a message after 
// a delay of 1 second. Chain these functions using await.

async function sendMessage(mes) {
    await delay(1000)
    console.log(mes);
}
async function chainedAsyncFunctions () {
    await sendMessage('This is the first message')
    await sendMessage('This is the second message')
    await sendMessage('This is the third message')
}
