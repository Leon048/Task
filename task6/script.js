const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const calendarList = document.getElementById('calendarList');
const modal = document.getElementById('meetingModal');
const closeBtn = document.querySelector('.close-btn');

let currentTaskToMeet = "";

// 1. Thêm Task mới
addTaskBtn.addEventListener('click', () => {
    const title = document.getElementById('taskTitle').value;
    const date = document.getElementById('taskDate').value;

    if (!title || !date) return alert("Vui lòng nhập đủ thông tin!");

    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.innerHTML = `
        <span>${title} — ${date}</span>
        <div>
            <button class="btn-done">Done</button>
            <button class="btn-meet">Create Meeting</button>
        </div>
    `;

    // Nút Hoàn thành
    taskItem.querySelector('.btn-done').addEventListener('click', () => {
        taskItem.classList.add('completed');
        const entry = document.createElement('div');
        entry.className = 'cal-item completed-entry';
        entry.innerHTML = `✅ Completed Task: ${title} (Due: ${date})`;
        calendarList.appendChild(entry);
        taskItem.querySelector('.btn-done').remove(); // Xóa nút done sau khi bấm
    });

    // Nút Mở Modal Meeting
    taskItem.querySelector('.btn-meet').addEventListener('click', () => {
        currentTaskToMeet = title;
        document.getElementById('meetTitle').value = title;
        modal.style.display = 'block';
    });

    taskList.appendChild(taskItem);
});

document.getElementById('saveMeetingBtn').addEventListener('click', () => {
    const mDate = document.getElementById('meetDate').value;
    const mTime = document.getElementById('meetTime').value;

    if (!mDate || !mTime) return alert("Vui lòng chọn ngày và giờ!");

    // Tạo đối tượng thời gian từ dữ liệu nhập vào
    const selectedDateTime = new Date(`${mDate}T${mTime}`);
    const now = new Date();

    // KIỂM TRA: Nếu thời gian chọn nhỏ hơn thời gian hiện tại
    if (selectedDateTime < now) {
        alert("Không thể đặt lịch ở thời điểm quá khứ! Vui lòng chọn lại.");
        return; // Dừng lại, không cho lưu
    }

    // Nếu hợp lệ thì tiếp tục lưu...
    const entry = document.createElement('div');
    entry.className = 'cal-item meeting-entry';
    entry.innerHTML = `📌 Meeting: ${currentTaskToMeet} on ${mDate} at ${mTime}`;
    calendarList.appendChild(entry);

    modal.style.display = 'none';
});

// Đóng Modal
closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (event) => { if (event.target == modal) modal.style.display = 'none'; };


// Hàm này giúp khóa các ngày trước ngày hôm nay
function disablePastDates() {
    const today = new Date().toISOString().split('T')[0];
    // Gán cho ô nhập ngày của Task
    document.getElementById('taskDate').setAttribute('min', today);
    // Gán cho ô nhập ngày của Meeting
    document.getElementById('meetDate').setAttribute('min', today);
}

// Gọi hàm ngay khi trang web tải xong
disablePastDates();