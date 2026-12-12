const repeatString = function(string, num) {
    if(num < 0){
        return `ERROR`;
    }
    else{
        let newString = "";
        for(let count = 1; count <= num; count++){
            newString+=string;
        }
        return newString;
    }
    
};

// Do not edit below this line
module.exports = repeatString;
