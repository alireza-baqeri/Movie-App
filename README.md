This is a very cool and interactive Movie app where you can search for different movies, check the information about the movie including year of production length imdb ratings and many more.
you can manage your favorite movies rate them and update your custom list!
wonderful.


#!/bin/bash

echo "Enter First number: "
read first

echo "Enter Second number: "
read second

echo "Enter Operation: (+, -, x, /) "
read operation

if [ "$operation" = "+" ]; then
    result=$((first + second))
    echo "Result: $result"

elif [ "$operation" = "-" ]; then
    result=$((first - second))
    echo "Result: $result"

elif [ "$operation" = "x" ]; then
    result=$((first * second))
    echo "Result: $result"

elif [ "$operation" = "/" ]; then
    if [ "$second" -eq 0 ]; then
        echo "Error: Division by zero is not allowed."
    else
        result=$((first / second))
        echo "Result: $result"
    fi

else
    echo "Invalid operation."
fi
