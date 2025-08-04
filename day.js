const afterNdays=function (day,number){
    var days=["monday","Tuesday","Wednesday","thursday","friday","Saturday"];
    index=days.indexOf(day);
    const newIndex=(index+number)%7;
    return days[newIndex];
}
console.log(afterNdays("MondAy",101));
