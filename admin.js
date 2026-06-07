import { kafka } from "./client.js";
 
async function init() {
    const admin =kafka.admin();
    console.log("admin connecting")
    await admin.connect();
    console.log("Admin connection succesful")
    
    console.log("Creating topic")
    await admin.createTopics({
        topics:[{
            topic:'rider-update',
            numPartitions:2,

        }]
    })
    console.log("Topic created");

    await admin.disconnect();
    console.log("Disconnect admin");
}

init();
