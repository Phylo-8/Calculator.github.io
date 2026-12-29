var display = document.getElementById("display");
var history = document.getElementById("history");

var expression;
var error;

function add(value)
{
    if(display.value == "Error")
    {
        display.value = "";
    }

    display.value = display.value + value;
}

function clearData()
{
    display.value = "";
    history.innerHTML = "READY TO CALCULATE";
}

function del()
{
    if(display.value == "Error")
    {
        display.value = "";
    }
    else
    {
        display.value = display.value.slice(0, -1);
    }
}

