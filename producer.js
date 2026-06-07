import { kafka } from "./client.js";
import readline from "readline";

const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

async function init() {
    const producer = kafka.producer();
    await producer.connect();
    
    rl.setPrompt('> ');
    rl.prompt();

    rl.on('line', async function(line){
        const [name, location] = line.split(' ');
        await producer.send({
            topic: 'rider-update',
            messages: [
                {
                    partition: location === 'north' ? 0 : 1,
                    key: 'location-update',
                    value: JSON.stringify({ name, location })
                }
            ]
        });

    });
    
    
}

init();