function sumArray(nums) {
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  console.log(sum);
  return sum;
}

sumArray([121121, 121213233, 111111]);


function findMax(nums) {
  let max = -9999999;
  for (let i = 0; i < nums.length; i++) {
    if (max < nums[i]) {
      max = nums[i];
    }
  }
  console.log(max);
  return max;
}


findMax([12111111, 6565757675757, 44]);


const result = {
  "products": [
    { "id": 1, "name": "Laptop", "category": "Electronics", "price": 1000 },
    { "id": 2, "name": "Book", "category": "Education", "price": 20 },
    { "id": 3, "name": "Phone", "category": "Electronics", "price": 500 },
    { "id": 4, "name": "Pen", "category": "Office", "price": 2 }
  ]
};

function groupByCategory(data) {
  const grouped = {};
  for (const product of data.products) {
    if (!grouped[product.category]) {
      grouped[product.category] = [];
    }
    grouped[product.category].push({
      productName: product.name,
      price: product.price
    });
  }
  return grouped;
}

console.log(groupByCategory(result));