let color = ["Red", "Green", "White", "Black"];

let result1 = color.join(" , ");
document.getElementById("p1").innerHTML = result1;

let result2= color.join(" + "); 
document.getElementById("p2").innerHTML=result2;

let result3 = color.slice(0 , 3);
document.getElementById("p3").innerHTML=result3;


let result4 = color.at(0);
document.getElementById("p4").innerHTML = result4

let result5 = color.slice(1 , 3);
document.getElementById("p5").innerHTML=result5;

let result6 =color.at(2);
document.getElementById("p7")

color.push("Orange");
document.getElementById("p6").innerHTML = color.join(",");

let arr = [10,20,30,40];
let sum1 =0;
document.getElementById("loop").innerHTML ="Array : -"+ arr;
for(let i = 0 ; i < arr.length ; i++){
    sum1+=arr[i];
}
document.getElementById("for2").innerHTML ="Sum of array  = " +sum1;



function maxMin(arr) {
    let max = arr[0];

    for(let  i = 0 ; i <arr.length ; i++){
        if(arr[i]>max){
            max = arr[i];
        }
    }

    document.write("Max value : -  "+max+"</br>");
}

let arr1 = [10,20,30,40];
maxMin(arr1);

//Remove nagative value 

let value =[-23, -20, -17, -12, -5, 0, 1, 5, 12, 19, 20];

let pValue = value.filter(value => value > 0 );

document.getElementById("numberList").innerHTML ="All Number List  = "+value;
document.getElementById("positivevalue").innerHTML ="Positive Value :- "+pValue;


let array1 = [2, 5, 6, 3, 8, 9];
document.getElementById("bsquare").innerHTML="Before Square all Value = "+array1;
let withsquare = array1.map(num => num * num);
document.getElementById("asquare").innerHTML="After Squre all Value :- "+ withsquare;


let array2 =[23,20,17, 12,5, 0, 1, 5, 12, 19, 20];
document.getElementById("bsort").innerHTML =  "Before Sort value  = "+array2;

let withsort = array2.sort((a, b) => a - b);
document.getElementById("asort").innerHTML ="After sort all value List : - "+withsort;

let char = ['Python','Javascript','Go','Java','PHP', 'Ruby']
document.getElementById("character").innerHTML="Words  = "+char;

let filterchar = char.filter(word => word.length<8);
document.getElementById("filtercharacter").innerHTML = "Length into 8character : -"+filterchar;


document.getElementById("simplearr").innerHTML ="Array = "+arr;
let reversearr = arr.reverse();
document.getElementById("reverse").innerHTML = "After Reverse = "+reversearr;

let findvalue = 50;
if(arr.includes(findvalue)){
    document.getElementById("findvalue").innerHTML= findvalue+" is Found in the array..";
}
else{
     document.getElementById("findvalue").innerHTML= findvalue+" is not Found in the array..";
}

let name = "Harshil";
document.getElementById("name").innerHTML ="Name  =   "+name;
let lengthName = name.length;
document.getElementById("lengthchar").innerHTML = "Total character in  ' "+name+" '  =  "+lengthName; 

let text ="I often take a walk with my dog in the evening. His dog follows him everywhere. I don't feed my dog in the morning";
document.getElementById("text1").innerHTML="    "+text;


let text2 = text.replace("dog","cat");
document.getElementById("text2").innerHTML="    "+text2;
