// Khai báo các mảng danh sách món ăn theo từng buổi ở đầu file
const morningMeals = [
    "Bánh mì ốp la",
    "Phở bò",
    "Xôi mặn",
    "Bún chả cá",
]; // Mảng chứa danh sách các món ăn buổi sáng

const lunchMeals = [
    "Cơm tấm sườn bì chả",
    "Cơm gà xối mỡ",
    "Bún riêu cua",
    "Hủ tiếu Nam Vang",
]; // Mảng chứa danh sách các món ăn buổi trưa

const afternoonMeals = [
    "Bánh tráng trộn",
    "Gỏi cuốn",
    "Bánh flan",
    "Trái cây tô",
]; // Mảng chứa danh sách các món ăn buổi chiều

const eveningMeals = [
    "Cơm chiên dương châu",
    "Mì xào bò",
    "Lẩu mini",
    "Bún thịt nướng",
]; // Mảng chứa danh sách các món ăn buổi tối

//Khởi tạo hàm lấy giờ hiện tại
function getCurrentHour() {
    const now = new Date(); /*Khai báo biến now thông qua đối tượng Date để lấy thời gian
  hiện tại (bao gồm ngày, tháng, năm, giờ, phút, giây)*/
    const currentHour = now.getHours(); /*Khai báo biến currentHour để chỉ lấy giờ
  hiện tại từ đối tượng now*/
    return currentHour; //trả về giá trị giờ hiện tại
}
//Khởi tạo hàm lấy câu hỏi theo giờ
function getMealQuestionByHour(currentHour) {
    if (currentHour >= 6 && currentHour <= 11) {
        return "Buổi sáng ăn gì?";
    } // Nếu thời gian từ 6h đến 11h thì trả về câu hỏi "Buổi sáng ăn gì?"

    if (currentHour >= 12 && currentHour <= 13) {
        return "Buổi trưa ăn gì?";
    } // Nếu thời gian từ 12h đến 13h thì trả về câu hỏi "Buổi trưa ăn gì?"

    if (currentHour >= 14 && currentHour <= 17) {
        return "Buổi chiều ăn gì?";
    } // Nếu thời gian từ 14h đến 17h thì trả về câu hỏi "Buổi chiều ăn gì?"

    return "Buổi tối ăn gì?";
} // Nếu thời gian từ 18h đến 5h thì trả về câu hỏi "Buổi tối ăn gì?"
//Khởi tạo hàm lấy danh sách món ăn theo giờ
function getMealListByHour(currentHour) {
    if (currentHour >= 6 && currentHour <= 11) {
        return morningMeals;
    } // Nếu thời gian từ 6h đến 11h thì trả về mảng món ăn buổi sáng

    if (currentHour >= 12 && currentHour <= 13) {
        return lunchMeals;
    } // Nếu thời gian từ 12h đến 13h thì trả về mảng món ăn buổi trưa

    if (currentHour >= 14 && currentHour <= 17) {
        return afternoonMeals;
    } // Nếu thời gian từ 14h đến 17h thì trả về mảng món ăn buổi chiều

    return eveningMeals;
} // Nếu thời gian từ 18h đến 5h thì trả về mảng món ăn buổi tối
//Khởi tạo hàm tạo chỉ số ngẫu nhiên cho mảng
function generateRandomIndex(arrayLength) {
    const randomValue = Math.random(); /*Khai báo biến randomValue để lấy một số
  thập phân ngẫu nhiên trong khoảng từ 0 đến dưới 1*/
    const randomIndex = Math.floor(randomValue * arrayLength); /*Nhân số ngẫu nhiên với
  độ dài mảng rồi làm tròn xuống thành số nguyên để lấy vị trí hợp lệ*/
    return randomIndex; //trả về chỉ số ngẫu nhiên vừa tạo
}
//Khởi tạo hàm chọn ngẫu nhiên một món ăn và tránh lặp lại món cũ
function selectRandomMeal(mealList, previousMeal) {
    if (mealList.length === 0) {
        return "Chưa có món ăn";
    } // Nếu danh sách món ăn bị rỗng, trả về thông báo "Chưa có món ăn"

    if (mealList.length === 1) {
        return mealList[0];
    } // Nếu danh sách chỉ có 1 món duy nhất, trả về ngay món đầu tiên

    let pickedMeal = mealList[generateRandomIndex(mealList.length)]; /*Gọi hàm generateRandomIndex
  để lấy vị trí ngẫu nhiên và chọn món ăn tương ứng trong mảng*/

    while (pickedMeal === previousMeal) {
        pickedMeal = mealList[generateRandomIndex(mealList.length)];
    } /*Nếu món vừa chọn trùng với món đang hiển thị thì chọn lại ngẫu nhiên
  cho đến khi ra món khác*/

    return pickedMeal; //trả về tên món ăn đã chọn
}
//Khởi tạo hàm hiển thị câu hỏi và món ăn lên trang web
function updateMealDom(questionText, mealName) {
    const questionElement = document.getElementById("mealQuestion"); /*Lấy phần tử HTML
  có id là "mealQuestion" để hiển thị câu hỏi theo giờ*/
    const mealElement = document.getElementById("suggestedMeal"); /*Lấy phần tử HTML
  có id là "suggestedMeal" để hiển thị tên món ăn gợi ý*/

    questionElement.textContent = questionText; /*Gán nội dung của phần tử câu hỏi
  bằng câu hỏi theo khung giờ*/
    mealElement.textContent = mealName; /*Gán nội dung của phần tử món ăn
  bằng tên món ăn vừa chọn*/
}
//Khởi tạo hàm xử lý sự kiện gợi ý món ăn
function handleSuggestMealClick() {
    const currentHour = getCurrentHour(); // Gọi hàm getCurrentHour để lấy giờ hiện tại
    const questionText = getMealQuestionByHour(currentHour); /*Gọi hàm getMealQuestionByHour
  để lấy câu hỏi theo giờ hiện tại*/
    const mealList = getMealListByHour(currentHour); /*Gọi hàm getMealListByHour
  để lấy danh sách món ăn theo giờ hiện tại*/
    const mealElement = document.getElementById("suggestedMeal"); /*Lấy phần tử HTML
  có id là "suggestedMeal" để đọc món ăn đang hiển thị*/
    const previousMeal = mealElement.textContent; /*Lưu lại tên món ăn đang hiển thị
  trước đó để tránh chọn trùng*/
    const selectedMeal = selectRandomMeal(mealList, previousMeal); /*Gọi hàm selectRandomMeal
  để chọn ngẫu nhiên một món ăn mới*/

    updateMealDom(questionText, selectedMeal); /*Gọi hàm updateMealDom để hiển thị
  câu hỏi và món ăn mới lên trang web*/
}

window.addEventListener("DOMContentLoaded", handleSuggestMealClick); /*Tự động gọi hàm
handleSuggestMealClick ngay khi trang web vừa tải xong*/