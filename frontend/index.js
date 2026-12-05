let img = document.getElementById("user-img");
let username = document.getElementById("name");
let userGender = document.getElementById("gender");
let toggle = document.getElementById("toggle");
let random = document.getElementById("random");
const url = 'https://randomuser.me/api/';

const users = [
  {
   "name": "John Doe",
    "img": "https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg",
    "gender": "Male",
  },
  {
    "name": "Jane Doe",
    "img": "https://img.magnific.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-46979.jpg?semt=ais_hybrid&w=740&q=80",
    "gender": "Female",
  },
];

let curid = 0;

const toggleUser = () => {
  curid = curid == 0 ? 1 : 0;
  img.src = users[curid].img;
  username.innerText = users[curid].name;
  userGender.innerText = users[curid].gender;
};

toggle.addEventListener("click", toggleUser);

const randomUser = async () => {
    try{
        const res = await fetch(url);
        const data = await res.json();
        const ru = data.results[0];

        img.src = ru.picture.large;
        username.innerText = ru.name.first + ru.name.last;
        userGender.innerText = ru.gender;
    }catch(err){
        throw(err);
    }
}
    

random.addEventListener("click", randomUser);