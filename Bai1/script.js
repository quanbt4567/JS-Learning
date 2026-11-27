//Khởi tạo hàm lấy giờ hiện tại
function getCurrentHour() {
  const now = new Date(); //Khai báo biến now thông qua đối tượng Date để lấy thời gian hiện tại
  // (bao gồm ngày, tháng, năm, giờ, phút, giây)
  const currentHour = now.getHours(); //Khai báo biến currentHour để chỉ lấy giờ hiện tại
  // từ đối tượng now
  return currentHour; //trả về giá trị giờ hiện tại
}
//Khởi tạo hàm lấy lời chào theo giờ
function getGreetingByHour(currentHour) {
  if (currentHour >= 5 && currentHour <= 11) {
    return "Good Morning";
  } // Nếu thời gian từ 5h đến 11h thì trả về lời chào "Good Morning"

  if (currentHour >= 12 && currentHour <= 16) {
    return "Good Afternoon";
  } // Nếu thời gian từ 12h đến 16h thì trả về lời chào "Good Afternoon"

  if (currentHour >= 17 && currentHour <= 20) {
    return "Good Evening";
  } // Nếu thời gian từ 17h đến 20h thì trả về lời chào "Good Evening"

  return "Good Night";
} // Nếu thời gian từ 21h đến 4h thì trả về lời chào "Good Night"
//Khởi tạo hàm lấy tên người dùng
function requestUserName() {
  const rawInput = prompt("Please enter your name:"); //Hiển thị hộp thoại yêu cầu người dùng nhập tên

  if (rawInput === null) {
    return "Guest";
  } // Nếu người dùng nhấn "Cancel" trong hộp thoại prompt, trả về "Guest"

  const trimmedName = rawInput.trim(); // Loại bỏ khoảng trắng ở đầu và cuối chuỗi nhập vào

  if (trimmedName === "") {
    return "Guest";
  } // Nếu chuỗi sau khi loại bỏ khoảng trắng là rỗng, trả về "Guest"

  return trimmedName; // Nếu người dùng nhập tên hợp lệ, trả về tên đã được loại bỏ khoảng trắng
}
//Khởi tạo hàm xây dựng lời chào đầy đủ
function buildFullGreeting(greetingText, userName) {
  const formattedGreeting = `${greetingText}, ${userName}!`; // Kết hợp lời chào và tên người dùng thành một chuỗi đầy đủ
  return formattedGreeting; // Trả về lời chào đầy đủ
}
//Khởi tạo hàm hiển thị lời chào lên trang web
function renderGreetingToPage(messageText) {
  const targetElement = document.getElementById("greetingMessage"); // Lấy phần tử HTML có id là "greetingMessage" để hiển thị lời chào
  targetElement.textContent = messageText; // Gán nội dung của phần tử HTML bằng lời chào đầy đủ
}
//Khởi tạo hàm xử lý sự kiện khi người dùng nhấn nút
function handleGreetingButtonClick() {
  const userName = requestUserName(); // Gọi hàm requestUserName để lấy tên người dùng
  const currentHour = getCurrentHour(); // Gọi hàm getCurrentHour để lấy giờ hiện tại
  const greetingText = getGreetingByHour(currentHour); // Gọi hàm getGreetingByHour để lấy lời chào theo giờ hiện tại
  const fullGreeting = buildFullGreeting(greetingText, userName); // Gọi hàm buildFullGreeting để xây dựng lời chào đầy đủ
  renderGreetingToPage(fullGreeting); // Gọi hàm renderGreetingToPage để hiển thị lời chào lên trang web
}
