function validation(){
    var name = document.getElementById("name").value;
    var valid_name_regex = /^[A-Za-z]+$/;

    var age = document.getElementById("age").value;
    var valid_age_regex = /^[0-9]+$/;

    var number = document.getElementById("number").value;
    var valid_number_regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

    var city = document.getElementById("city").value;

    if(!(name.match(valid_name_regex)) || (age.match(valid_age_regex)) || (city == "")) || (number.match(valid_number_regex)){
        if(!(name.match(valid_name_regex))){
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red";
        }else{
            document.getElementById("name-error").style.visibility = "hidden";
            document.getElementById("name").style.borderColor = "black";
        }
        if(!(name.match(valid_age_regex))){
            document.getElementById("age-error").style.visibility = "visible";
            document.getElementById("age").style.borderColor = "red";
        }else{
            document.getElementById("age-error").style.visibility = "hidden";
            document.getElementById("age").style.borderColor = "black";
        }
        if(!(name.match(valid_number_regex))){
            document.getElementById("number-error").style.visibility = "visible";
            document.getElementById("number").style.borderColor = "red";
        }else{
            document.getElementById("number-error").style.visibility = "hidden";
            document.getElementById("number").style.borderColor = "black";
        }
        if(city == ""){
            document.getElementById("city-error").style.visibility = "visible";
            document.getElementById("city").style.borderColor = "red";
        }else{
            document.getElementById("city-error").style.visibility = "hidden";
            document.getElementById("city").style.borderColor = "black";
        }

return false
    }else{
        document.getElementById("name-error").style.visibility = "hidden";
        document.getElementById("name").style.borderColor = "black";
        document.getElementById("age-error").style.visibility = "hidden";
        document.getElementById("age").style.borderColor = "black";
        document.getElementById("number-error").style.visibility = "hidden";
        document.getElementById("number").style.borderColor = "black";
        document.getElementById("city-error").style.visibility = "hidden";
        document.getElementById("city").style.borderColor = "black"; 
        return true;
    }
}