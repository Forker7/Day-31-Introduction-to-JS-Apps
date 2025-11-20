var choice = prompt(
  "Welcome To The World Of Coding. \n1 Area Of Rectangle. \n2 Area of Square.  \n3 Area of Circle. \n4 Area of Parrelolegram"
);

if (choice === "1") {
  var l = prompt("Enter Your Length");
  var b = prompt("Enter Your Breadth");
  var result = Number(l) * Number(b);
  alert("The area is " + result);
}

if (choice === "2") {
  var l = prompt("Enter Your Length");
  var result = Number(l) * Number(l);
  alert("The area is " + result);
}

if (choice === "3") {
  var r = prompt("Enter Your Radius");
  var p = 3.14;
  var result = Number(p) * Number(r) * Number(r);
  alert("The area is " + result);
}

if (choice === "4") {
  var l = prompt("Enter Your Length");
  var b = prompt("Enter Your Breadth");
  var result = Number(l) * Number(b);
  alert("The area is " + result);
}
