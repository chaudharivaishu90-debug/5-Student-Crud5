var cl=console.log;
const form=document.getElementById("form");
const Empdata=document.getElementById("Empdata");
const Name=document.getElementById("Name");
const Department=document.getElementById("Department");
const Designation=document.getElementById("Designation");
const Salary=document.getElementById("Salary");
const submitid=document.getElementById("submitid");
const updateid=document.getElementById("updateid");



let Emparry= [{id:"100",name:"Gaurav",Department:"finance",Designation:"Account Manager",salary:"60000"},
	{id:"101",name:"Giridhar",Department:"IT",Designation:"Frontend Devloper",salary:"70000"}

];

function show(params) {
	result=``;
	params.forEach((element,i)=> {
		result+=`<tr id="${element.id}">
                                    <td>${i+1}</td>
                                    <td>${element.name}</td>
                                    <td>${element.Department}</td>
                                    <td>${element.Designation}</td>
                                    <td>${element.salary}</td>
                            
                                    <td class="d-flex justify-content-around align-items-center">
                                        <i onclick="onedthandler(this)" class="fa-solid fa-2x fa-pen-to-square text-primary role-button" style="cursor: pointer;"></i>
                                        <i onclick="onDelete(this)" class="fa-regular fa-2x  fa-trash-can text-danger role-button" style="cursor: pointer;"></i>
                                    </td>
                                </tr>
		`
		Empdata.innerHTML=result;
		
	});
	
}
show(Emparry);


//craete
function createTRR(ee){
	let tr=document.createElement("tr");
	tr.id=ee.id
	tr.innerHTML=`<td>${Emparry.length}</td>
                                    <td>${ee.name}</td>
                                    <td>${ee.Department}</td>
                                    <td>${ee.Designation}</td>
                                    <td>${ee.salary}</td>
                            
                                    <td class="d-flex justify-content-around align-items-center">
                                        <i onclick="onedthandler(this)"class="fa-solid fa-2x fa-pen-to-square text-primary role-button" style="cursor: pointer;"></i>
                                        <i onclick="onDelete(this)"class="fa-regular fa-2x  fa-trash-can text-danger role-button" style="cursor: pointer;"></i>
                                    </td>
	`
	Empdata.append(tr);
	Swal.fire({
    title:"info Created successfully",
    text:"update done",
    icon:"success",
    timer:2000,
  });

}



//edit
function onedthandler(ev){

	let editId=ev.closest("tr").id;
	let edobj=Emparry.find(t=>t.id===editId);
	Name.value=edobj.name;
	Department.value=edobj.Department;
	Designation.value=edobj.Designation;
	Salary.value=edobj.salary;
	submitid.classList.add("d-none");
	updateid.classList.remove("d-none");
	updateid.setAttribute("data-Id",editId);
	
}
//update
function uphandler(e){
	let updateID=e.target.getAttribute("data-Id");
	let index=Emparry.findIndex(e=>e.id===updateID);
	Emparry[index]={
		id:updateID,
		name:Name.value,
		Department:Department.value,
		Designation:Designation.value,
		salary:Salary.value


	}
	let td=[...document.getElementById(updateID).children]
	td[1].innerHTML=Name.value,
	td[2].innerHTML=Department.value,
	td[3].innerHTML=Designation.value,
	td[4].innerHTML=Salary.value

	submitid.classList.remove("d-none");
	updateid.classList.add("d-none");
	form.reset();
	
Swal.fire({
    title:"info updated  successfully",
    text:"update done",
    icon:"success",
    timer:2000,
  });



}





//delete
function onDelete(del){
	let RemoveId= del.closest("tr").id;
	let getconfirm=confirm("are u sure to delete");
	if(getconfirm){
let index= Emparry.findIndex(t=>t.id===RemoveId);
	Emparry.slice(index,1);
	del.closest("tr").remove();
	let td= [...document.querySelectorAll("#Empdata tr td:first-child" )];
	td.forEach((element,i)=> {
		element.innerHTML=i+1;
		
	});
	}
	Swal.fire({
					title:"Deleted successfully",
					timer:2000,
					icon:"success"
				})
}






function onclickHandler(ele){
	ele.preventDefault();
	let obj={
		id:crypto.randomUUID(),
		name:Name.value,
		Department:Department.value,
		Designation:Designation.value,
		salary:Salary.value

	}
	Emparry.push(obj);
	createTRR(obj);
	form.reset();

}


form.addEventListener("submit",onclickHandler);
updateid.addEventListener("click",uphandler);

