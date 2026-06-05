document.getElementById('userForm').addEventListener('submit',function(e){
e.preventDefault();

nameError.textContent='';
emailError.textContent='';
mobileError.textContent='';
addressError.textContent='';

let name=document.getElementById('name').value.trim();
let email=document.getElementById('email').value.trim();
let mobile=document.getElementById('mobile').value.trim();
let address=document.getElementById('address').value.trim();

let valid=true;

if(name===''){nameError.textContent='Name is required';valid=false;}

if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
emailError.textContent='Valid email required';valid=false;
}

if(!/^[6-9]\d{9}$/.test(mobile)){
mobileError.textContent='Valid 10 digit mobile required';valid=false;
}

if(address.length<5){
addressError.textContent='Address must be at least 5 characters';valid=false;
}

if(valid){
const result=document.getElementById('result');
result.style.display='block';
result.innerHTML=`
<h3>Submitted Data</h3>
<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>Mobile:</strong> ${mobile}</p>
<p><strong>Address:</strong> ${address}</p>`;
this.reset();
}
});