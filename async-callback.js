const takeOrder = (customer, callback) => {
    console.log(`take order from ${customer}`);
    callback(customer);
};


const processOrder = (customer,callback) => {
    console.log(`Processing order for ${customer}`);

    setTimeout(() => {
        console.log(`cooking Completed.`);
        console.log(`order processed for ${customer}`);
        callback();
    }, 3000);
};

const completeOrder = (customer) => {
    console.log(`Completed Order for ${customer}`);
};

takeOrder('Customer 1',(customer) => {
    processOrder(customer, ()=>{
        completeOrder(customer);
    });
});

takeOrder('Customer 2',(customer) => {
    processOrder(customer, ()=>{
        completeOrder(customer);
    });
});

console.log('😒😒😒');
