// 1. addTwoNumbers
        function addTwoNumbers(num1, num2) {
            return num1 + num2;
        }
        document.getElementById('test1').textContent = addTwoNumbers(5, 3);

        // 2. subtractNumbers
        function subtractNumbers(num1, num2) {
            return num1 - num2;
        }
        document.getElementById('test2').textContent = subtractNumbers(10, 4);

        // 3. multiplyNumbers
        function multiplyNumbers(num1, num2) {
            return num1 * num2;
        }
        document.getElementById('test3').textContent = multiplyNumbers(7, 6);

        // 4. divideNumbers
        function divideNumbers(num1, num2) {
            return num1 / num2;
        }
        document.getElementById('test4').textContent = divideNumbers(15, 3);

        // 5. getRemainder
        function getRemainder(num1, num2) {
            return num1 % num2;
        }
        document.getElementById('test5').textContent = getRemainder(10, 3);

        // 6. isPositive
        function isPositive(num) {
            return num > 0 ? "Positive" : "Not Positive";
        }
        document.getElementById('test6a').textContent = isPositive(5);
        document.getElementById('test6b').textContent = isPositive(-3);

        // 7. isNegative
        function isNegative(num) {
            return num < 0 ? "Negative" : "Not Negative";
        }
        document.getElementById('test7a').textContent = isNegative(-2);
        document.getElementById('test7b').textContent = isNegative(4);

        // 8. checkEven
        function checkEven(num) {
            return num % 2 === 0 ? "Even" : "Odd";
        }
        document.getElementById('test8a').textContent = checkEven(8);
        document.getElementById('test8b').textContent = checkEven(7);

        // 9. isEqual
        function isEqual(num1, num2) {
            return num1 === num2 ? "Equal" : "Not Equal";
        }
        document.getElementById('test9a').textContent = isEqual(5, 5);
        document.getElementById('test9b').textContent = isEqual(5, 6);

        // 10. compareNumbers
        function compareNumbers(num1, num2) {
            return num1 > num2 ? "Greater" : "Smaller";
        }
        document.getElementById('test10a').textContent = compareNumbers(10, 5);
        document.getElementById('test10b').textContent = compareNumbers(3, 7);

        // 11. getFullName
        function getFullName(firstName, lastName) {
            return `${firstName} ${lastName}`;
        }
        document.getElementById('test11').textContent = getFullName("John", "Doe");

        // 12. getGrade
        function getGrade(score) {
            return score >= 40 ? "Pass" : "Fail";
        }
        document.getElementById('test12a').textContent = getGrade(75);
        document.getElementById('test12b').textContent = getGrade(35);

        // 13. isTeenager
        function isTeenager(age) {
            return age >= 13 && age <= 19 ? "Teenager" : "Not a Teenager";
        }
        document.getElementById('test13a').textContent = isTeenager(15);
        document.getElementById('test13b').textContent = isTeenager(25);

        // 14. greetUser
        function greetUser(name) {
            return `Hello, ${name}!`;
        }
        document.getElementById('test14').textContent = greetUser("Ahmed");

        // 15. isEligibleToVote
        function isEligibleToVote(age) {
            return age >= 18 ? "Eligible" : "Not Eligible";
        }
        document.getElementById('test15a').textContent = isEligibleToVote(20);
        document.getElementById('test15b').textContent = isEligibleToVote(16);

        // 16. findAbsoluteValue
        function findAbsoluteValue(num) {
            return num < 0 ? -num : num;
        }
        document.getElementById('test16a').textContent = findAbsoluteValue(5);
        document.getElementById('test16b').textContent = findAbsoluteValue(-8);

        // 17. checkTemperature
        function checkTemperature(temp) {
            if (temp > 30) return "Hot";
            if (temp < 10) return "Cold";
            return "Normal";
        }
        document.getElementById('test17a').textContent = checkTemperature(35);
        document.getElementById('test17b').textContent = checkTemperature(5);
        document.getElementById('test17c').textContent = checkTemperature(20);

        // 18. getTriangleType
        function getTriangleType(side1, side2, side3) {
            if (side1 === side2 && side2 === side3) return "Equilateral";
            if (side1 === side2 || side1 === side3 || side2 === side3) return "Isosceles";
            return "Scalene";
        }
        document.getElementById('test18a').textContent = getTriangleType(5, 5, 5);
        document.getElementById('test18b').textContent = getTriangleType(5, 5, 3);
        document.getElementById('test18c').textContent = getTriangleType(4, 5, 6);

        // 19. calculateDiscountedPrice
        function calculateDiscountedPrice(price, discount) {
            return price - (price * discount / 100);
        }
        document.getElementById('test19').textContent = calculateDiscountedPrice(100, 20);

        // 20. isPasswordValid
        function isPasswordValid(password) {
            return password.length >= 8 ? "Valid Password" : "Too Short";
        }
        document.getElementById('test20a').textContent = isPasswordValid("password123");
        document.getElementById('test20b').textContent = isPasswordValid("pass");