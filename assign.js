document.getElementById("message").textContent = "Welcome!";

function displayInput() {
            // Get the value from the input field
            const inputValue = document.getElementById("nameInput").value;
            
            // Display it inside the div with id="result"
            document.getElementById("result").textContent = inputValue;
        }


document.querySelector('button').addEventListener('click', function() {
    document.getElementById('container').style.backgroundColor = 'lightblue';


    document.getElementById('mainTitle').style.color = 'red';


    const num = document.getElementById('num1').value;
document.getElementById('output').textContent = num;


document.querySelector('.submit-btn').addEventListener('click', function() {
    console.log('Button Clicked');
});


const first = Number(document.getElementById('first').value);
const second = Number(document.getElementById('second').value);
document.getElementById('sum').textContent = first + second;


document.querySelector('.description').textContent = 'Updated successfully';


const box = document.getElementById('box');
box.style.width = '200px';
box.style.backgroundColor = 'green';



const email = document.getElementById('email').value;
console.log(email);


document.querySelector('p').style.fontSize = '24px';


document.querySelector('button').addEventListener('click', function() {
    const name = document.getElementById('fullName').value;
    document.getElementById('greeting').textContent = `Hello, ${name}`;
});


document.getElementById('profilePic').src = 'new-image-url.jpg';


const highlights = document.querySelectorAll('.highlight');
highlights.forEach(el => el.style.color = 'orange');


const isChecked = document.getElementById('agree').checked;
document.querySelector('p').textContent = isChecked ? 'Agreed' : 'Not Agreed';


const selectedValue = document.getElementById('options').value;
document.getElementById('selectedValue').textContent = selectedValue;


document.querySelector('button').addEventListener('click', function() {
    document.getElementById('dateTime').textContent = new Date().toString();
});



document.getElementById('togglePara').style.display = 'none';



const age = Number(document.getElementById('age').value);
document.querySelector('span').textContent = age >= 18 ? 'Eligible' : 'Not Eligible';



document.querySelector('button').addEventListener('click', function() {
    document.getElementById('searchBox').value = '';
});