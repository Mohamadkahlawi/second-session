//task one

// const bookedSlots = ["a1", "b3"];

// function bookSlot(slot) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (bookedSlots.includes(slot)) {
//         reject(`Slot "${slot}" is already booked.`);
//       } else {
//         bookedSlots.push(slot);
//         resolve(`Slot "${slot}" booked successfully.`);
//       }
//     }, 2000);
//   });
// }

// async function reserveSlot(slot) {
//   try {
//     const result = await bookSlot(slot);
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }

// reserveSlot("a1");
// reserveSlot("c2");

//task two

// function pingServer() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const isOnline = Math.random() > 0.5;

//       if (isOnline) {
//         resolve("Server is online.");
//       } else {
//         reject("Server is offline.");
//       }
//     }, 1000);
//   });
// }

// async function checkServer() {
//   const maxAttempts = 5;

//   for (let i = 1; i <= maxAttempts; i++) {
//     try {
//       console.log(`Attempt ${i}...`);

//       const result = await pingServer();
//       console.log(result);
//       console.log("Connected successfully!");
//       return;
//     } catch (error) {
//       console.log(error);

//       if (i === maxAttempts) {
//         console.log("Failed after 5 attempts.");
//       }
//     }
//   }
// }

// checkServer();