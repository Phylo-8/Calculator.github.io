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

function calculate()
{
    expression = display.value;
    error = false;

    if(expression == "")
    {
        return;
    }

    while(expression.indexOf(")") != -1 && error == false)
    {
        var closePos = expression.indexOf(")");
        var openPos = expression.lastIndexOf("(", closePos);

        if(openPos == -1)
        {
            error = true;
        }
        else
        {
            var inner = expression.slice(openPos + 1, closePos);

            var i = 0;
            var total = 0;
            var termValue = 0;
            var pendingOp = "+";

            while(i < inner.length && error == false)
            {
                var sign = 1;

                if(inner.charAt(i) == "-")
                {
                    sign = -1;
                    i++;
                }
                else if(inner.charAt(i) == "+")
                {
                    i++;
                }

                var num = 0;
                var decimal = false;
                var place = 0.1;
                var found = false;

                while(i < inner.length)
                {
                    var digit = "0123456789".indexOf(inner.charAt(i));

                    if(digit != -1)
                    {
                        found = true;

                        if(decimal == false)
                        {
                            num = num * 10 + digit;
                        }
                        else
                        {
                            num = num + digit * place;
                            place = place / 10;
                        }

                        i++;
                    }
                    else if(inner.charAt(i) == "." && decimal == false)
                    {
                        decimal = true;
                        i++;
                    }
                    else
                    {
                        break;
                    }
                }

                if(found == false)
                {
                    error = true;
                }
                else
                {
                    if(inner.charAt(i) == "%")
                    {
                        num = num / 100;
                        i++;
                    }

                    num = num * sign;

                    if(pendingOp == "+")
                    {
                        total = total + termValue;
                        termValue = num;
                    }
                    else if(pendingOp == "-")
                    {
                        total = total + termValue;
                        termValue = -num;
                    }
                    else if(pendingOp == "*")
                    {
                        termValue = termValue * num;
                    }
                    else if(pendingOp == "/")
                    {
                        if(num == 0)
                        {
                            error = true;
                        }
                        else
                        {
                            termValue = termValue / num;
                        }
                    }

                    if(i < inner.length && error == false)
                    {
                        var op = inner.charAt(i);

                        if(op == "+" || op == "-" || op == "*" || op == "/")
                        {
                            pendingOp = op;
                            i++;

                            if(i == inner.length)
                            {
                                error = true;
                            }
                        }
                        else
                        {
                            error = true;
                        }
                    }
                }
            }

            var innerResult = total + termValue;

            if(error == false)
            {
                expression = expression.slice(0, openPos) +
                             innerResult +
                             expression.slice(closePos + 1);
            }
        }
    }

    if(expression.indexOf("(") != -1)
    {
        error = true;
    }

    var i = 0;
    var total = 0;
    var termValue = 0;
    var pendingOp = "+";

    while(i < expression.length && error == false)
    {
        var sign = 1;

        if(expression.charAt(i) == "-")
        {
            sign = -1;
            i++;
        }
        else if(expression.charAt(i) == "+")
        {
            i++;
        }

        var num = 0;
        var decimal = false;
        var place = 0.1;
        var found = false;

        while(i < expression.length)
        {
            var digit = "0123456789".indexOf(expression.charAt(i));

            if(digit != -1)
            {
                found = true;

                if(decimal == false)
                {
                    num = num * 10 + digit;
                }
                else
                {
                    num = num + digit * place;
                    place = place / 10;
                }

                i++;
            }
            else if(expression.charAt(i) == "." && decimal == false)
            {
                decimal = true;
                i++;
            }
            else
            {
                break;
            }
        }

        if(found == false)
        {
            error = true;
        }
        else
        {

            if(expression.charAt(i) == "%")
            {
                num = num / 100;
                i++;
            }

            num = num * sign;

            if(pendingOp == "+")
            {
                total = total + termValue;
                termValue = num;
            }
            else if(pendingOp == "-")
            {
                total = total + termValue;
                termValue = -num;
            }
            else if(pendingOp == "*")
            {
                termValue = termValue * num;
            }
            else if(pendingOp == "/")
            {
                if(num == 0)
                {
                    error = true;
                }
                else
                {
                    termValue = termValue / num;
                }
            }

            if(i < expression.length && error == false)
            {
                var op = expression.charAt(i);

                if(op == "+" || op == "-" || op == "*" || op == "/")
                {
                    pendingOp = op;
                    i++;

                    if(i == expression.length)
                    {
                        error = true;
                    }
                }
                else
                {
                    error = true;
                }
            }
        }
    }
    var result = total + termValue;

    if(error == true)
    {
        history.innerHTML = expression;
        display.value = "Error";
    }
    else
    {
        history.innerHTML = expression + " =";
        display.value = result;
    }
}