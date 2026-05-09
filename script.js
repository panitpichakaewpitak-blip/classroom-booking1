// script.js

const classroom = document.getElementById("classroom");

const popupOverlay = document.getElementById("popupOverlay");

const closePopup = document.getElementById("closePopup");

const selectedSeatNumber = document.getElementById("selectedSeatNumber");

const bookingForm = document.getElementById("bookingForm");

const studentName = document.getElementById("studentName");

let currentDesk = null;

/* จัดรูปแบบโต๊ะตามภาพ */

const deskLayout = [
  [30,29],
  [20,19],
  [10,9],
  [2,1],

  [32,31],
  [22,21],
  [12,11],
  [4,3],

  [34,33],
  [24,23],
  [14,13],
  [6,5],

  [36,35],
  [26,25],
  [16,15],
  [8,7],

  [],
  [28,27],
  [18,17],
  []
];

/* สร้างโต๊ะ */

deskLayout.forEach(group => {

  const deskGroup = document.createElement("div");
  deskGroup.classList.add("desk-group");

  if(group.length === 0){
    deskGroup.style.visibility = "hidden";
  }

  group.forEach(number => {

    const desk = document.createElement("div");

    desk.classList.add("desk");

    desk.dataset.number = number;

    desk.innerHTML = `
      <div class="desk-number">${number}</div>
    `;

    /* กดเลือกโต๊ะ */

    desk.addEventListener("click", () => {

      if(desk.classList.contains("booked")){
        alert("โต๊ะนี้ถูกจองแล้ว");
        return;
      }

      currentDesk = desk;

      selectedSeatNumber.textContent = number;

      popupOverlay.style.display = "flex";

    });

    deskGroup.appendChild(desk);

  });

  classroom.appendChild(deskGroup);

});

/* ปิด popup */

closePopup.addEventListener("click", () => {
  popupOverlay.style.display = "none";
});

popupOverlay.addEventListener("click", (e) => {

  if(e.target === popupOverlay){
    popupOverlay.style.display = "none";
  }

});

/* ฟอร์มจอง */

bookingForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = studentName.value.trim();

  if(name === ""){
    alert("กรุณากรอกชื่อผู้จอง");
    return;
  }

  currentDesk.classList.add("booked");

  currentDesk.innerHTML = `
    <div class="desk-number">
      🪑
    </div>
  `;

  currentDesk.title = `จองโดย : ${name}`;

  popupOverlay.style.display = "none";

  bookingForm.reset();

});
    
     // เพิ่มตัวแปรอ้างอิง Element
const bookedDisplay = document.getElementById('bookedCount');
const remainingDisplay = document.getElementById('remainingCount');
const totalDesks = 36;

// ฟังก์ชันสำหรับอัปเดตตัวเลข Dashboard
function updateDashboard() {
    const currentBooked = document.querySelectorAll('.desk.booked').length;
    const currentRemaining = totalDesks - currentBooked;
    
    // ใส่ Animation ตัวเลขเปลี่ยน (เลือกใช้ฟีเจอร์เบื้องต้น)
    bookedDisplay.innerText = currentBooked;
    remainingDisplay.innerText = currentRemaining;

    // เพิ่ม Effect สั่นเล็กน้อยเวลาตัวเลขเปลี่ยน
    bookedDisplay.parentElement.classList.add('pulse');
    setTimeout(() => bookedDisplay.parentElement.classList.remove('pulse'), 300);
}

// ในส่วนของ confirmBtn.onclick เดิม ให้เพิ่มการเรียกฟังก์ชัน updateDashboard() เข้าไป
confirmBtn.onclick = () => {
    const name = studentNameInput.value.trim();
    if (name === "") {
        alert("กรุณากรอกชื่อด้วยนะวัยรุ่น!");
        return;
    }

    if (currentSelectedDesk) {
        currentSelectedDesk.classList.add('booked');
        currentSelectedDesk.innerHTML = `🪑 ${currentSelectedDesk.innerText}`;
        
        modal.style.display = 'none';
        studentNameInput.value = '';
        
        // --- เรียกใช้ฟังก์ชันอัปเดตที่นี่ ---
        updateDashboard();
    }
};