// חלק א

function square(n){ 
    return n*n
}
// א2
function greetname(name, greeting = "שלום"){ 
    return greeting+ " " +name

}

//א3
const calculate = (a, b, operation) => operation(a, b);
calculate(6, 3, (x, y) => x * y);  
calculate(6, 3, (x, y) => x + y); 

