import { kafka } from "./client.js";
const group = process.argv[2] || 'group-1';

async function init() {
    const consumer = kafka.consumer({
        // Have to take the group id from user input
        groupId: group
    });
    console.log("Consumer connecting");
    await consumer.connect();
    console.log("Consumer connected");
    
    await consumer.subscribe({
        topic: 'rider-update',
        fromBeginning: true
    });
    
    console.log("Consumer subscribed");
    
    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(`Message received: ${message.value.toString()} from partition ${partition}`);
        }
    });
    
    console.log("Consumer running");
}

init();