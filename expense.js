 document.addEventListener("DOMContentLoaded", initialize);

    // Don't remove anything just complete the functions

    // When the page get load display all users
function initialize() {
    const usersList = JSON.parse(localStorage.getItem('list'))||[];
    for (let i = 0; i < usersList.length; i++)
    {
        display(usersList[i]);
    }

    }

function formsubmit(event){
  event.preventDefault();

  const amount=event.target.amount.value;
  const description=event.target.description.value;
  const category=event.target.category.value;
  const detail={
    amount,
    description,
    category
  };
  console.log(detail);
  const list=JSON.parse(localStorage.getItem("list"))||[];
  console.log(list);
  
  list.push(detail);
  let c=0;
  display(detail);
  const editId=sessionStorage.getItem("editId");
  console.log(editId);
  if(editId)
  {
    updateD(editId,detail);
  }else {
    c=1;
    console.log(c);
    add( detail)
  }


}
function updateD(editId,detail)
{
  const list=JSON.parse(localStorage.getItem("list"));
  for(let i=0;i<list.length;i++)
  {
    if(list[i].id==editId)
    {
      list[i].amount=detail.amount;
      list[i].description=detail.description;
      list[i].category=detail.category;
      break;
    }
  }
  const li = document.getElementById(editId)
 li.firstChild.textContent = Object.values('details').join(" ");
 sessionStorage.removeItem('editId');
  //localStorage.setItem("list",JSON.stringify(list));
}
function add(detail)
{
  console.log(detail);
  const list=JSON.parse(localStorage.getItem("list"))||[];
  //const ul=document.querySelector("ul");
  const li=document.createElement("li");
  li.textContent=detail.amount+"-"+detail.description+"-"+detail.category;
  const id=Date.now();
  detail.id=id;
  //ul.appendChild(li);
  list.push(detail);
  localStorage.setItem("list",JSON.stringify(list));
}
function display(data)
{
  const ul=document.querySelector("ul");
  const li=document.createElement("li");
  ul.appendChild(li);
  
  li.textContent=data.amount+"-"+data.description+"-"+data.category;
  const dbtn=document.createElement("button");
  dbtn.textContent="Delete Expense";
  //li.appendChild(dbtn);
  dbtn.addEventListener("click",()=>del(data.id,li));
  li.appendChild(dbtn);

  const ebtn=document.createElement("button");
  ebtn.textContent="Edit Expense";
  //li.appendChild(ebtn);
  ebtn.addEventListener("click",()=>edit(data));
  li.appendChild(ebtn);


  //const amount=do
}
function del(id,li){
  const list=JSON.parse(localStorage.getItem("list"))||[];
  const ulist=[];
  for(let i=0;i<list.length;i++)
  {
    if(list[i].id!=id)
    {
      ulist.push(list[i]);

    }
  }
  localStorage.setItem("list",JSON.stringify(ulist));
  li.remove();


 }
function edit(data)
{
    const amount = document.querySelector('#amount')
    const description = document.querySelector('#description')
    const category = document.querySelector('#category') 
    amount.value = data.amount;
    description.value = data.description;
    category.value = data.category;
    sessionStorage.setItem("editId",data.id)   
 //sessionStorage.setItem("editId",id);

}
// module.exports=formsubmit;
