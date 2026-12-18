function validEmail(str) {
  //your JS code here.
	//const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	const regex1 = /^[\w.]+@[\w]+\.[a-zA-Z]{2,3}(\.[a-zA-Z]{2,3})?$/
	if(regex1.test(str)){
		return true;
	}
	else{
		return false
	}
}

// Do not change the code below.
// const str = prompt("Enter an email address.");
// alert(validEmail(str));
