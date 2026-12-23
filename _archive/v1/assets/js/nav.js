var x = document.getElementById('myDIV');
var y = document.getElementById('myDIV2');


function myFunction() {
    var x = document.getElementById('myDIV');
    if (x.style.display === 'none') {
        x.style.display = 'block';
		y.style.display = 'none';

    } else {
        x.style.display = 'none';
    }
}

function myFunction1() {
    var y = document.getElementById('myDIV2');
    if (y.style.display === 'none') {
        y.style.display = 'block';
		x.style.display = 'none';
    } else {
        y.style.display = 'none';
    }
}