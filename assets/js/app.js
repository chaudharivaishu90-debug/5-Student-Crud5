var cl=console.log;

const studentdata=document.getElementById("studentdata");
const form=document.getElementById("form");
const NameId=document.getElementById("NameId");
const Subject=document.getElementById("Subject");
const Marks=document.getElementById("Marks");
const Attendance=document.getElementById("Attendance");
const Grade=document.getElementById("Grade");
const submit=document.getElementById("submit");
const update=document.getElementById("update");






var stdarray=[{id:"1",name:"vaishali",subject:"marathi",Marks:"85", grade:"A",attendance:"Present"},
	{id:"2",name:"Shraddha",subject:"math",Marks:"80", grade:"B",attendance:"Present"},
		{id:"3",name:"Rakhi",subject:"Eng",Marks:"70", grade:"B",attendance:"Present"},

];



function createTR(ele) {
	result=``;
	ele.forEach((ele,i)=> {
		result+=` <tr id="${ele.id}">
                                    <td>${i+1}</td>
                                    <td>${ele.name}</td>
                                    <td>${ele.subject}</td>
                                    <td>${ele.Marks}</td>
                                    <td>${ele.attendance}</td>
                                    <td>${ele.grade}</td>
                                    <td class="d-flex justify-content-around align-items-center">
                                        <i onclick="OnEditTr(this)" class="fa-solid fa-2x  fa-pen-to-square text-primary role-button" style="cursor: pointer;"></i>
                                        <i onclick="Onremove(this)" class="fa-regular fa-2x  fa-trash-can text-danger role-button" style="cursor: pointer;"></i>
                                    </td>
                                </tr>
		`
		studentdata.innerHTML=result;
	});
	
}
createTR(stdarray)

//create
function CreateData(obj){
	let tr=document.createElement("tr");
	tr.id=obj.id;
	tr.innerHTML=`<tr>
                                    <td>${stdarray.length}</td>
                                    <td>${obj.name}</td>
                                    <td>${obj.subject}</td>
                                    <td>${obj.Marks}</td>
                                    <td>${obj.attendance}</td>
                                    <td>${obj.grade}</td>
                                    <td class="d-flex justify-content-around align-items-center">
                                        <i onclick="OnEditTr(this)" class="fa-solid fa-2x  fa-pen-to-square text-primary role-button" style="cursor: pointer;"></i>
                                        <i onclick="Onremove(this)"class="fa-regular fa-2x  fa-trash-can text-danger role-button" style="cursor: pointer;"></i>
                                    </td>
                                </tr>`;
								
								studentdata.append(tr);
				Swal.fire({
			title:" data Added",
			timer:2000,
			icon:"success"
		});


}



//Edit
function OnEditTr(eve){
	let EditID= eve.closest("tr").id;
	let EDobj=stdarray.find(k=>k.id===EditID);
	NameId.value=EDobj.name
	Subject.value=EDobj.subject
	Marks.value=EDobj.Marks
	Grade.value=EDobj.grade
	Attendance.value=EDobj.attendance
	submit.classList.add("d-none");
	update.classList.remove("d-none");
	update.setAttribute("data-Id",EditID);
}



//update
function uphandler(ell){
	let updateId=ell.target.getAttribute("data-Id");
	let index= stdarray.findIndex(t=>t.id===updateId);
	stdarray[index]={
		id:updateId,
		name:NameId.value,
		subject:Subject.value,
		Marks:Marks.value,
		grade:Grade.value,
		attendance:Attendance.value

	}
	let td=document.getElementById(updateId).children;
	td[1].innerHTML=NameId.value,
	td[2].innerHTML=Subject.value,
	td[3].innerHTML=Marks.value,
	td[4].innerHTML=Grade.value,
	td[5].innerHTML=Attendance.value
	submit.classList.remove("d-none");
update.classList.add("d-none");
form.reset();
Swal.fire({
			title:" data updated",
			timer:2000,
			icon:"success"
		});

}

//Delete
function Onremove(e){
	let confirmit=confirm("Are u sure to delete")
	if(confirmit){

		let RemoveId=e.closest("tr").id;
	let index=stdarray.findIndex(t=>t.id===RemoveId);
	stdarray.splice(index,1);
	e.closest("tr").remove();
	let td=[...document.querySelectorAll("#studentdata tr td:first-child")];
		td.forEach((eve,i)=>{
			eve.innerHTML=i+1;

		});
		Swal.fire({
			title:" data Remove",
			timer:2000,
			icon:"success"
		});

	}
	
}



function Onclick(ee){
	ee.preventDefault();
	let obj={
		id:crypto.randomUUID(),
		name:NameId.value,
		subject:Subject.value,
		Marks:Marks.value,
		grade:Grade.value,
		attendance:Attendance.value
	}
	stdarray.push(obj);
	CreateData(obj);
	form.reset();
}

form.addEventListener("submit",Onclick);
update.addEventListener("click",uphandler);