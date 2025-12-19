// Developer Code 

// function checkPayment(amount) {

//   if (!amount) {
//     return {
//       success: false,
//       message: "Invalid amount"
//     };
//   }

//   if (amount > 100) {
//     return {
//       success: true,
//       message: "Payment accepted"
//     };
//   }

//   return {
//     success: false,
//     message: "Payment rejected"
//   };
// }

// module.exports = checkPayment;



// Fixed Code:
function checkPayment(amount) {
 
  // Validate type and value
  if (typeof amount !== "number" || isNaN(amount) || amount <= 0) {
	return {
  	success: false,
  	message: "Invalid amount"
	};
  }
 
  // Business rule: minimum accepted amount
  if (amount >= 100) {
	return {
  	success: true,
  	message: "Payment accepted"
	};
  }
 
  // Amount below minimum
  return {
	success: false,
	message: "Payment rejected"
  };
}
 
module.exports = checkPayment;




