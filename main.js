const UI_DELAY = 350;

function removeVietnameseAccent(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

function delay(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function loadingHTML(message) {
  return `
    <div class="loading-box">
      <div class="spinner"></div>
      <p>${message}</p>
    </div>
  `;
}

const originalData = [
  { id: 1, name: "Nguyễn Văn An", age: 20, city: "Hà Nội" },
  { id: 2, name: "Trần Thị Bình", age: 22, city: "Đà Nẵng" },
  { id: 3, name: "Lê Minh Châu", age: 19, city: "TP.HCM" },
  { id: 4, name: "Phạm Quốc Dũng", age: 25, city: "Cần Thơ" },
  { id: 5, name: "Hoàng Gia Huy", age: 21, city: "Hải Phòng" },
  { id: 6, name: "Đặng Thanh Kha", age: 23, city: "Huế" },
  { id: 7, name: "Bùi Ngọc Lan", age: 18, city: "Quảng Ninh" },
  { id: 8, name: "Võ Đức Minh", age: 27, city: "Bình Dương" },
  { id: 9, name: "Đỗ Hải Nam", age: 24, city: "Nha Trang" },
  { id: 10, name: "Ngô Kim Oanh", age: 26, city: "Đồng Nai" }
];

let data = [...originalData];

const accentInput = document.getElementById("accentInput");
const accentOutput = document.getElementById("accentOutput");
const userOutput = document.getElementById("userOutput");
const formMessage = document.getElementById("formMessage");

const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const cityInput = document.getElementById("cityInput");
const searchInput = document.getElementById("searchInput");

async function handleRemoveAccent() {
  const input = accentInput.value.trim();

  if (input === "") {
    accentOutput.innerHTML = `
      <div class="empty-state">
        Vui lòng nhập văn bản cần chuyển đổi.
      </div>
    `;
    return;
  }

  accentOutput.innerHTML = loadingHTML("Đang chuyển đổi văn bản...");
  await delay(UI_DELAY);

  accentOutput.innerHTML = `
    <div class="result-block">
      <div class="result-title">Kết quả chuyển đổi</div>
      <div class="result-text">${escapeHTML(removeVietnameseAccent(input))}</div>
    </div>
  `;
}

function renderTable(list, title = "Danh sách dữ liệu", description = "") {
  if (!list || list.length === 0) {
    userOutput.innerHTML = `
      <div class="empty-state">
        Không có dữ liệu phù hợp.
      </div>
    `;
    return;
  }

  let html = `
    <div class="result-header">
      <div>
        <h3>${escapeHTML(title)}</h3>
        ${description ? `<p>${escapeHTML(description)}</p>` : ""}
      </div>

      <span class="result-count">${list.length} kết quả</span>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ và tên</th>
            <th>Tuổi</th>
            <th>Địa chỉ / Thành phố</th>
          </tr>
        </thead>

        <tbody>
  `;

  list.forEach(function(user) {
    html += `
      <tr>
        <td>${escapeHTML(user.id)}</td>
        <td>
          <strong>${escapeHTML(user.name)}</strong>
        </td>
        <td>${escapeHTML(user.age)}</td>
        <td>${escapeHTML(user.city)}</td>
      </tr>
    `;
  });

  html += `
        </tbody>
      </table>
    </div>
  `;

  userOutput.innerHTML = html;
}

function renderEmpty(message) {
  userOutput.innerHTML = `
    <div class="empty-state">
      ${escapeHTML(message)}
    </div>
  `;
}

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `message ${type}`;
}

function clearMessage() {
  formMessage.textContent = "";
  formMessage.className = "message";
}

function setInputError(input, hasError) {
  if (hasError) {
    input.classList.add("is-invalid");
  } else {
    input.classList.remove("is-invalid");
  }
}

function clearInputErrors() {
  setInputError(nameInput, false);
  setInputError(ageInput, false);
  setInputError(cityInput, false);
}

async function runUserAction(message, callback) {
  userOutput.innerHTML = loadingHTML(message);
  await delay(UI_DELAY);
  callback();
}

function showAllUsers() {
  renderTable(
    data,
    "Danh sách người dùng",
    "Hiển thị toàn bộ dữ liệu hiện có trong mảng."
  );
}

function showOldestUser() {
  const oldestUser = data.reduce(function(max, user) {
    return user.age > max.age ? user : max;
  }, data[0]);

  renderTable(
    [oldestUser],
    "Người có tuổi lớn nhất",
    `Người lớn tuổi nhất hiện tại là ${oldestUser.name}, ${oldestUser.age} tuổi.`
  );
}

function showUserById4() {
  const user = data.find(function(item) {
    return item.id === 4;
  });

  renderTable(
    user ? [user] : [],
    "Người có ID = 4",
    "Kết quả tìm kiếm theo mã ID."
  );
}

function showUsersFrom3To7() {
  const result = data.slice(2, 7);

  renderTable(
    result,
    "Người thứ 3 đến người thứ 7",
    "Lấy dữ liệu từ vị trí thứ 3 đến vị trí thứ 7 trong danh sách."
  );
}

function sortUsersByAge() {
  const sortedData = [...data].sort(function(a, b) {
    return a.age - b.age;
  });

  renderTable(
    sortedData,
    "Danh sách sau khi sắp xếp",
    "Dữ liệu được sắp xếp theo tuổi tăng dần."
  );
}

let searchTimer = null;

function searchUsersByName() {
  clearTimeout(searchTimer);

  const keyword = searchInput.value.trim();

  if (keyword === "") {
    renderEmpty("Nhập tên để tìm kiếm.");
    return;
  }

  userOutput.innerHTML = loadingHTML("Đang tìm kiếm...");

  searchTimer = setTimeout(function() {
    const normalizedKeyword = removeVietnameseAccent(keyword).toLowerCase();

    const result = data.filter(function(user) {
      const normalizedName = removeVietnameseAccent(user.name).toLowerCase();
      return normalizedName.includes(normalizedKeyword);
    });

    renderTable(
      result,
      "Kết quả tìm kiếm",
      `Từ khóa: ${keyword}`
    );
  }, UI_DELAY);
}

async function addUser(event) {
  event.preventDefault();

  clearMessage();
  clearInputErrors();

  const name = nameInput.value.trim();
  const ageValue = ageInput.value.trim();
  const city = cityInput.value.trim();

  let hasError = false;

  if (name === "") {
    setInputError(nameInput, true);
    hasError = true;
  }

  if (ageValue === "") {
    setInputError(ageInput, true);
    hasError = true;
  }

  if (city === "") {
    setInputError(cityInput, true);
    hasError = true;
  }

  if (hasError) {
    showMessage("Tên, tuổi và địa chỉ là bắt buộc.", "error");
    return;
  }

  if (name.length < 8) {
    setInputError(nameInput, true);
    showMessage("Tên phải chứa ít nhất 8 ký tự.", "error");
    return;
  }

  const nameRegex = /^[\p{L}\s]+$/u;

  if (!nameRegex.test(name)) {
    setInputError(nameInput, true);
    showMessage("Tên không được chứa số hoặc ký tự đặc biệt.", "error");
    return;
  }

  const age = Number(ageValue);

  if (!Number.isInteger(age) || age <= 0) {
    setInputError(ageInput, true);
    showMessage("Tuổi phải là số nguyên dương.", "error");
    return;
  }

  userOutput.innerHTML = loadingHTML("Đang thêm người dùng...");
  await delay(UI_DELAY);

  const newUser = {
    id: getNextId(),
    name: name,
    age: age,
    city: city
  };

  data.push(newUser);

  showMessage("Thêm người dùng thành công.", "success");

  nameInput.value = "";
  ageInput.value = "";
  cityInput.value = "";

  renderTable(
    data,
    "Danh sách sau khi thêm",
    `Đã thêm người dùng mới: ${newUser.name}.`
  );
}

function getNextId() {
  return data.reduce(function(maxId, user) {
    return user.id > maxId ? user.id : maxId;
  }, 0) + 1;
}

function showFirstNames() {
  const firstNames = originalData.map(function(user) {
    const words = user.name.trim().split(/\s+/);
    return words[words.length - 1];
  });

  userOutput.innerHTML = `
    <div class="result-header">
      <div>
        <h3>Danh sách phần tên</h3>
        <p>Tách phần tên từ họ tên đầy đủ ban đầu.</p>
      </div>

      <span class="result-count">${firstNames.length} tên</span>
    </div>

    <div class="name-list">
      ${firstNames.map(function(name) {
        return `<span class="name-chip">${escapeHTML(name)}</span>`;
      }).join("")}
    </div>
  `;
}

document
  .getElementById("convertAccentBtn")
  .addEventListener("click", handleRemoveAccent);

searchInput.addEventListener("input", searchUsersByName);

document
  .getElementById("addUserForm")
  .addEventListener("submit", addUser);

document.querySelectorAll("[data-action]").forEach(function(button) {
  button.addEventListener("click", async function() {
    const action = button.dataset.action;

    switch (action) {
      case "showAll":
        await runUserAction("Đang tải danh sách...", showAllUsers);
        break;

      case "showOldest":
        await runUserAction("Đang tìm người có tuổi lớn nhất...", showOldestUser);
        break;

      case "showId4":
        await runUserAction("Đang tìm người có ID = 4...", showUserById4);
        break;

      case "showFrom3To7":
        await runUserAction("Đang lấy dữ liệu từ người thứ 3 đến thứ 7...", showUsersFrom3To7);
        break;

      case "sortAge":
        await runUserAction("Đang sắp xếp theo tuổi...", sortUsersByAge);
        break;

      case "showFirstNames":
        await runUserAction("Đang tách phần tên...", showFirstNames);
        break;

      default:
        await runUserAction("Đang tải dữ liệu...", showAllUsers);
    }
  });
});

showAllUsers();