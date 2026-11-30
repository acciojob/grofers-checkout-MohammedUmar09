const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

let table = document.querySelector("table");

const getSum = () => {
//Add your code here
	let sum=0;
  let itemsPrice  = document.querySelectorAll(".price");
	itemsPrice.forEach((itemPrice)=>{
		sum += Number(itemPrice.innerHTML);
	});
	//remove previus row
	document.getElementById("total-row")?.remove();
	
	//create lastRow-total value
	let newRow = document.createElement("tr");
	newRow.id = "total-row";
	let td = document.createElement("td");
	td.innerHTML = sum;
	newRow.appendChild(td);
	table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);

